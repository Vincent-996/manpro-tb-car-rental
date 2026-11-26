// Membuat akun admin pertama (panel /admin) saat database masih kosong.
// Jalankan sekali: npm run seed
require("dotenv").config();

const SQL = require("./index");
const Authentication = require("../modules/authentication");

async function Main()
{
    const username = (process.env.SEED_ADMIN_USERNAME || "root").toLowerCase().trim();
    const password = process.env.SEED_ADMIN_PASSWORD || "admin123";

    await SQL.Initialize();

    const existing = await SQL.Query("SELECT id_user FROM User WHERE username = ?", [username]);
    if (existing.data?.length)
    {
        console.log(`Akun "${username}" sudah ada, dilewati.`);
        process.exit(0);
    }

    const hash = await Authentication.GetPasswordHash(password, null);
    const result = await SQL.Query(`
        INSERT INTO User (role, nama_user, nomor_ktp, nomor_telepon, username, password)
        VALUES ('pegawai', ?, ?, ?, ?, ?)`,
    ["Administrator", "0000000000000000", "0000000000", username, hash]);

    console.log(result.success
        ? `Akun admin dibuat: ${username} / ${password}`
        : "Gagal membuat akun admin.");

    process.exit(result.success ? 0 : 1);
}

Main();
