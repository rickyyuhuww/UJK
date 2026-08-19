const pool = require('../config/db');

module.exports = {
    //Read Data Siswa
  getAll: async (req, res, next) => {
    try {
      const [rows] = await pool.execute(
        `SELECT * FROM db_datasiswa.users;`);
      res.json(rows);
    } catch (err) { next(err); }
  },

  //Create Data Siswa
  create: async (req, res, next) => {
    try {
      const { name, alamat, tgl_lahir, jurusan_siswa } = req.body;
      const userId = req.user ? req.user.kode : null; // siapa yang membuat (opsional)

      const [result] = await pool.execute(
        'INSERT INTO users (name, alamat, tgl_lahir, jurusan_siswa) VALUES (?, ?, ?, ?)',
        [name, alamat, tgl_lahir, jurusan_siswa || null, userId]
      );
      res.status(201).json({ kode: result.insertId, name, alamat: alamat, tgl_lahir: tgl_lahir, jurusan_siswa: jurusan_siswa  || null });
    } catch (err) { next(err); }
  },

  // Update Data Siswa
  update: async (req, res, next) => {
    try {
      const id = parseInt(req.params.kode, 10);
      const { name, alamat, tgl_lahir, jurusan_siswa } = req.body;

      const fields = [];
      const values = [];
      if (name !== undefined) { fields.push('name = ?'); values.push(name); }
      if (alamat !== undefined) { fields.push('alamat = ?'); values.push(alamat); }
      if (jurusan_siswa !== undefined) { fields.push('jurusan_siswa = ?'); values.push(jurusan_siswa); }
      if (tgl_lahir !== undefined) { fields.push('tgl_lahir = ?'); values.push(tgl_lahir); }


      if (fields.length === 0) return res.status(400).json({ message: 'Nothing to update' });

      values.push(id);
      const sql = `UPDATE users SET ${fields.join(', ')} WHERE kode = ?`;
      const [result] = await pool.execute(sql, values);

      if (result.affectedRows === 0) return res.status(404).json({ message: 'data siswa tidak ditemukan' });
      res.json({ message: 'data siswa diperbarui' });
    } catch (err) { next(err); }
  },

  // Hapus data siswa
  remove: async (req, res, next) => {
    try {
      const id = parseInt(req.params.kode, 10);
      const [result] = await pool.execute('DELETE FROM users WHERE kode = ?', [id]);
      if (result.affectedRows === 0) return res.status(404).json({ message: 'data siswa tidak ditemukan' });
      res.json({ message: 'data siswa dihapus' });
    } catch (err) { next(err); }
  }
};


