// Memanggil modul koneksi database utama
const SQL = require("../sql");

const ALLOWED_METHODS = ["tunai", "transfer", "qris"];

/**
 * Modul Pembayaran (Data Access Object)
 * Menangani pencatatan metode pembayaran dan verifikasi status pembayaran transaksi.
 */
const Pembayaran = {
    AllowedMethods: ALLOWED_METHODS,

    /**
     * Mendapatkan daftar semua data pembayaran
     * @returns { Promise<Array<{
     * id_pembayaran: number,
     * id_transaksi: number,
     * metode_pembayaran: 'tunai' | 'transfer' | 'qris',
     * status_pembayaran: 'menunggu' | 'lunas',
     * tanggal_pembayaran: string | null
     * }>> }
     */
    Get: async function() {
        const results = await SQL.Query(`
            SELECT *
            FROM Pembayaran
            ORDER BY id_pembayaran DESC
        `);
        return results.data || [];
    },

    /**
     * Mendapatkan data pembayaran berdasarkan id transaksi
     * @param { number } id_transaksi
     * @returns { Promise<{
     * id_pembayaran: number,
     * id_transaksi: number,
     * metode_pembayaran: 'tunai' | 'transfer' | 'qris',
     * status_pembayaran: 'menunggu' | 'lunas',
     * tanggal_pembayaran: string | null
     * }> }
     */
    GetByTransaksi: async function(id_transaksi) {
        const results = await SQL.Query(`
            SELECT *
            FROM Pembayaran
            WHERE id_transaksi = ?
            LIMIT 1
        `, [id_transaksi]);

        return results.data?.at(0) || null;
    },

    /**
     * Mencatat metode pembayaran awal untuk transaksi baru
     * @param { number } id_transaksi
     * @param { 'tunai' | 'transfer' | 'qris' } metode_pembayaran
     * @returns { Promise<boolean> }
     */
    Add: async function(id_transaksi, metode_pembayaran = "tunai") {
        const method = ALLOWED_METHODS.includes(metode_pembayaran) ? metode_pembayaran : "tunai";
        const result = await SQL.Query(`
            INSERT INTO Pembayaran (id_transaksi, metode_pembayaran, status_pembayaran)
            VALUES (?, ?, 'menunggu')
            ON DUPLICATE KEY UPDATE
                metode_pembayaran = VALUES(metode_pembayaran)
        `, [id_transaksi, method]);

        return result.success;
    },

    /**
     * Memverifikasi pembayaran transaksi sehingga berstatus lunas
     * @param { number } id_transaksi
     * @param { 'tunai' | 'transfer' | 'qris' | null } metode_pembayaran
     * @returns { Promise<boolean> }
     */
    Verify: async function(id_transaksi, metode_pembayaran = null) {
        const method = metode_pembayaran && ALLOWED_METHODS.includes(metode_pembayaran)
            ? metode_pembayaran
            : null;

        const existing = await Pembayaran.GetByTransaksi(id_transaksi);

        if (!existing) {
            const insertResult = await SQL.Query(`
                INSERT INTO Pembayaran (id_transaksi, metode_pembayaran, status_pembayaran, tanggal_pembayaran)
                VALUES (?, ?, 'lunas', CURRENT_TIMESTAMP)
            `, [id_transaksi, method || "tunai"]);

            return insertResult.success;
        }

        const result = await SQL.Query(`
            UPDATE Pembayaran
            SET
                metode_pembayaran = COALESCE(?, metode_pembayaran),
                status_pembayaran = 'lunas',
                tanggal_pembayaran = COALESCE(tanggal_pembayaran, CURRENT_TIMESTAMP)
            WHERE id_transaksi = ?
        `, [method, id_transaksi]);

        return result.success;
    }
};

module.exports = Pembayaran;
