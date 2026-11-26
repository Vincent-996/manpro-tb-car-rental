// Memanggil modul koneksi database dan modul-modul logika data
const SQL = require("./sql");
const Variables = require("./modules/variables");
const Authentication = require("./modules/authentication");
const Functions = require("./functions");
const Formatter = require("./formatter");
const FileIO = require("fs");
const User = require("./modules/user");

/**
 * Fungsi utama pengatur rute (Router).
 * Menghubungkan URL yang diketik pengguna dengan logika program di backend.
 * @param { import("express").Application } Server Express instance
 * @returns { void }
 */
function Route(Server) {
    // DEFAULT ROUTE (SISTEM LOGIN & KEAMANAN)
    {
        Server.get("*", async function (req, res, next) {
            // Sistem injeksi data user ke template
            // Ambil ID dan detail pegawai/member dari database untuk ditampilkan di pojok layar (misal: "Halo, Budi")
            const id_pegawai = await Authentication.GetAccountId(req.session.admin);
            const pegawai = await User.GetById(id_pegawai);
            const id_member = await Authentication.GetAccountId(req.session.member);
            const member = await User.GetById(id_member);

            // Masukkan data pegawai ke 'req.variables' agar Template Engine nanti bisa mengganti teks <#? activeuser.pegawai.nama ?#> dengan nama asli
            Object.assign(req.variables, {
                "activeuser.pegawai": JSON.stringify(pegawai),
                "activeuser.pegawai.id_user": pegawai?.id_user || "",
                "activeuser.pegawai.nama_user": pegawai?.nama_user || "",
                "activeuser.pegawai.nomor_ktp": pegawai?.nomor_ktp || "",
                "activeuser.pegawai.nomor_telepon": pegawai?.nomor_telepon || "",
                "activeuser.pegawai.role": pegawai?.role || "",
                "activeuser.pegawai.username": pegawai?.username || "",
                "activeuser.pegawai.id_cabang": pegawai?.id_cabang || "",

                "activeuser.member.id_user": member?.id_user || "",
                "activeuser.member.nama_user": member?.nama_user || "",
                "activeuser.member.nomor_ktp": member?.nomor_ktp || "",
                "activeuser.member.nomor_telepon": member?.nomor_telepon || "",
                "activeuser.member.role": member?.role || "",
                "activeuser.member.username": member?.username || "",
                "activeuser.member.alamat_user": member?.alamat_user || ""
            }
            );

            next();
        })

        Server.post("/api/signup", async function (req, res) {
            const name = req.body.name;
            const username = req.body.username?.trim()?.toLowerCase();
            const password = req.body.password;
            const nomor_telepon = req.body.nomor_telepon;
            const nomor_ktp = req.body.nomor_ktp;
            const alamat_user = req.body.alamat;

            // validasi input
            if (name) {
                const isValid = name.trim().length >= 3;
                if (!isValid)
                    return res.status(400).send("Masukkan nama dengan benar");
            }
            else {
                return res.status(400).send("Nama tidak boleh kosong");
            }

            if (username) {
                const isValid1 = await User.IsUsernameExists(username) == false;
                const isValid2 = /^[a-z0-9_.]+$/.test(username);

                if (!isValid1)
                    return res.status(400).send("Username \"" + username + "\" sudah digunakan");

                if (!isValid2)
                    return res.status(400).send("Username tidak valid.");
            }
            else {
                return res.status(400).send("Username tidak boleh kosong");
            }

            if (nomor_telepon) {
                const isValid = Formatter.PhoneNumber(nomor_telepon, true) != "-";
                if (!isValid)
                    return res.status(400).send("Nomor telepon tidak valid");
            }
            else {
                return res.status(400).send("Nomor telepon tidak boleh kosong");
            }

            if (nomor_ktp) {
                const isValid = /[0-9]/.test(nomor_ktp) && nomor_ktp.trim().length == 16;
                if (!isValid)
                    return res.status(400).send("Nomor KTP harus berupa 16 digit");
            }
            else {
                return res.status(400).send("Nomor KTP tidak boleh kosong");
            }

            const accountId = await User.Add("member", name, nomor_ktp, nomor_telepon, username, password, null, alamat_user);

            if (accountId) {
                // jika berhasil, langsung auto sign-in
                const sessionId = await Authentication.Add(accountId);
                // Simpan ID sesi ke cookie browser pengguna
                req.session.member = sessionId;
                res.send();
            }
            else {
                res.status(500).send();
            }
        });

    }
    // Menjalankan fungsi Map (Static File Server & Template Engine) di bawah
    Map(Server);
};


/**
 * Mesin utama untuk UI
 * Fungsi ini bertugas mengirimkan file HTML, CSS, JS, dan Gambar ke browser pengguna
 */
function Map(Server) {
    // Menangani semua request GET (seperti saat pengguna mengetik URL di browser)
    Server.get("*", async function (req, res) {
        const prettyPath = PrettifyPath(req); // Merapikan URL (menghilangkan .html, dll)
        const path = prettyPath.result;

        // Jika URL jelek (misal ada //), arahkan ulang ke URL yang sudah dirapikan
        if (prettyPath.refresh) {
            res.redirect("/" + prettyPath.result);
            return;
        }

        // Mendeteksi jenis file yang diminta oleh browser
        const rootPath = req.filepath ? "" : "./public/";
        const isHTML = FileIO.existsSync(rootPath + path + ".html") || FileIO.existsSync(rootPath + path + "/index.html");
        const isJS = path.endsWith(".js") && FileIO.existsSync(rootPath + path);
        const isCSS = path.endsWith(".css") && FileIO.existsSync(rootPath + path);
        const isIndex = isHTML ? FileIO.existsSync(rootPath + path + ".html") == false : false;
        const isImage = /(\.png|\.webp|\.jpg|\.bmp|\.jpeg)$/g.test(path);
        const pageType = path.startsWith("admin") || req.isAdmin == true ? "admin" : "public";

        // Kasus 1: Jika yang diminta adalah file HTML (Halaman Web)
        if (isHTML) {
            let data;
            // Baca isi file HTML mentah dari folder public/
            if (isIndex)
                data = FileIO.readFileSync(rootPath + path + "/index.html");
            else
                data = FileIO.readFileSync(rootPath + path + ".html");

            data = data.toString();
            // Inject (Sisipkan) Header dan Footer ke dalam HTML mentah tadi
            data = Functions.Page_Compile(pageType, data, path, req.contentOnly == true);

            // Injeksi variabel dinamis
            // Mengganti teks khusus seperti <#? activeuser.pegawai.nama_pegawai ?#> di HTML
            // dengan data asli dari database yang disiapkan di middleware keamanan tadi
            if (req.variables)
                for (const variable of Object.keys(req.variables))
                    data = data.replace(new RegExp("<#\\?(| )" + variable + "(| )\\?#>", "gi"), req.variables[variable] || "");

            res.send(data); // Kirim HTML yang sudah matang ke browser
        }
        // Kasus 2: Jika yang diminta adalah file Javascript atau CSS
        else if (isJS || isCSS) {
            // Beritahu browser tipe datanya agar tidak salah render
            if (isJS)
                res.header("Content-Type", "text/javascript; charset=utf-8");
            else if (isCSS)
                res.header("Content-Type", "text/css");

            let data = FileIO.readFileSync(rootPath + path).toString();
            res.send(data); // Kirim file mentah
        }
        // Kasus 3: Jika yang diminta adalah Gambar atau File lainnya
        else {
            if (FileIO.existsSync(rootPath + path)) {
                res.sendFile(rootPath + path, { root: "./" }); // Kirim gambar aslinya
            }
            else {
                // Penanganan Error 404 (Not Found)
                if (isImage)
                    res.status(404).sendFile("./src/blank.png", { root: "./" }); // Gambar transparan
                else
                    res.status(404).sendFile("./public/404.shtml", { root: "./" }); // Halaman Error 404 UI
            }
        }
    });

    // Menangani request POST yang ditujukan langsung ke halaman statis (mirip seperti GET di atas)
    Server.post("*", async function (req, res, next) {
        let path = PrettifyPath(req).result;

        const rootPath = req.filepath ? "" : "./public/";
        const isHTML = FileIO.existsSync(rootPath + path + ".html") || FileIO.existsSync(rootPath + path + "/index.html");
        const isIndex = isHTML ? FileIO.existsSync(rootPath + path + ".html") == false : false;
        const pageType = path.startsWith("admin") || req.isAdmin == true ? "admin" : "public";

        if (isHTML) {
            let data;
            if (isIndex)
                data = FileIO.readFileSync(rootPath + path + "/index.html");
            else
                data = FileIO.readFileSync(rootPath + path + ".html");

            data = data.toString();
            data = Functions.Page_Compile(pageType, data, path, true);

            if (req.variables)
                for (const variable of Object.keys(req.variables))
                    data = data.replace(new RegExp("<#\\?(| )" + variable + "(| )\\?#>", "gi"), req.variables[variable] || "");

            res.send(data);
        }
        else {
            if (FileIO.existsSync(rootPath + path)) {
                res.sendFile(rootPath + path, { root: "./" });
            }
            else {
                res.status(404).send();
            }
        }
    });
}

/**
 * Fungsi bantuan untuk merapikan URL (SEO & Clean URL)
 * Contoh: mengubah 'website.com/admin/settings.html' menjadi 'website.com/admin/settings'
 * @param { string } path
 * @returns { {
 * refresh: boolean,
 * result: string
 * }} 
 */
function PrettifyPath(req) {
    if (req.filepath)
        return {
            refresh: false,
            result: req.filepath
        };

    let path = req.path;
    let refresh = false;

    // Bersihkan karakter slash ganda (//) di awal URL
    if (path.startsWith("//"))
        refresh = true;

    while (path.startsWith("/"))
        path = path.substring(1); // Buang slash pertama

    // Bersihkan slash ganda di tengah URL
    if (path.includes("//")) {
        refresh = true;
        path = path.replaceAll("//", "/");
    }

    // Buang slash di akhir URL (trailing slash)
    if (path.endsWith("/")) {
        refresh = true;
        path = path.substring(0, path.length - 1);
    }

    // Sembunyikan ekstensi file asli dari pengguna (Clean URL)
    if (path.endsWith(".html")) {
        refresh = true;
        path = path.substring(0, path.length - 5);
    }
    if (path.endsWith(".shtml")) {
        refresh = true;
        path = path.substring(0, path.length - 6);
    }

    return {
        refresh: refresh, // Jika true, server akan menyuruh browser mereload ulang ke URL baru
        result: path // URL hasil perapian yang akan dipakai server mencari file
    }
}

module.exports = Route;


