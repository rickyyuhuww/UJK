import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api/datasiswa";

function DaftarSiswa() {
  const [siswa, setSiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    kode: null,
    name: "",
    alamat: "",
    tgl_lahir: "",
    jurusan_siswa: "",
  });
  const [edit, setedit] = useState(false);

  const getPostsSiswa = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setSiswa(response.data);
      setError("");
    } catch (err) {
      setError("Gagal mengambil data. Pastikan backend di http://localhost:3000 sudah berjalan.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPostsSiswa();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({ kode: null, name: "", alamat: "", tgl_lahir: "", jurusan_siswa: "" });
    setedit(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      if (edit) {
        await axios.put(`${API_URL}/${formData.kode}`, formData);
        setSuccess("Data siswa berhasil diperbarui!");
      } else {
        await axios.post(API_URL, formData);
        setSuccess("Data siswa berhasil ditambahkan!");
      }
      resetForm();
      getPostsSiswa();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      const msg = err.response?.data?.message || "Gagal menyimpan data siswa.";
      setError(msg);
    }
  };

  const handleEditClick = (item) => {
    setedit(true);
    setError("");
    setFormData({
      kode: item.kode,
      name: item.name || "",
      alamat: item.alamat || "",
      tgl_lahir: item.tgl_lahir ? item.tgl_lahir.split("T")[0] : "",
      jurusan_siswa: item.jurusan_siswa || "",
    });
  };

  const handleDelete = async (kode, name, alamat, tgl_lahir, jurusan_siswa) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus "${name}"?`)) {
      setError("");
      try {
        await axios.delete(`${API_URL}/${kode}`);
        setSuccess("Data siswa berhasil dihapus!");
        getPostsSiswa();
        setTimeout(() => setSuccess(""), 3000);
      } catch (err) {
        const msg = err.response?.data?.message || "Gagal menghapus data.";
        setError(msg);
      }
    }
  };


  return (
    <div className="container py-4">
      {error && (
        <div className="alert alert-danger alert-dismissible fade show shadow-sm" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError("")}></button>
        </div>
      )}

      {success && (
        <div className="alert alert-success alert-dismissible fade show shadow-sm" role="alert">
          {success}
          <button type="button" className="btn-close" onClick={() => setSuccess("")}></button>
        </div>
      )}

      <div className="row g-4">
        <div className="col-lg-4 col-md-5">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h5 className="fw-bold text-primary mb-3">
                {edit ? "Edit Data Siswa" : "Tambah Siswa Baru"}
              </h5>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Nama Lengkap</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    placeholder="Masukkan nama"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Alamat</label>
                  <textarea
                    className="form-control"
                    name="alamat"
                    rows="3"
                    placeholder="Masukkan alamat"
                    value={formData.alamat}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Tanggal Lahir</label>
                  <input
                    type="text"
                    className="form-control"
                    name="tgl_lahir"
                    value={formData.tgl_lahir}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Jurusan</label>
                  <input
                    type="text"
                    className="form-control"
                    name="jurusan_siswa"
                    placeholder="Contoh: RPL / TKJ"
                    value={formData.jurusan_siswa}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="d-grid gap-2">
                  <button type="submit" className={`btn ${edit ? "btn-warning" : "btn-primary"}`}>
                    {edit ? "Update Data" : "Simpan Data"}
                  </button>
                  {edit && (
                    <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>
                      Batal Edit
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8 col-md-7">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h5 className="fw-bold text-primary mb-3">Daftar Siswa</h5>

              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-2 text-muted mb-0">Memuat data siswa...</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Kode</th>
                        <th>Nama</th>
                        <th>Alamat</th>
                        <th>Tgl Lahir</th>
                        <th>Jurusan</th>
                        <th className="text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {siswa.length > 0 ? (
                        siswa.map((item, index) => (
                          <tr key={item.id || index}>
                            <td className="fw-semibold text-secondary">{item.kode}</td>
                            <td className="fw-bold">{item.name}</td>
                            <td>{item.alamat || "-"}</td>
                            <td>{item.tgl_lahir || "-"}</td>
                            <td>
                              <span className="badge bg-info text-dark">
                                {item.jurusan_siswa || "-"}
                              </span>
                            </td>
                            <td className="text-center">
                              <div className="btn-group btn-group-sm">
                                <button
                                  onClick={() => handleEditClick(item)}
                                  className="btn btn-outline-warning"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDelete(item.kode, item.name)}
                                  className="btn btn-outline-danger"
                                >
                                  Hapus
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="text-center py-4 text-muted">
                            Belum ada data siswa.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DaftarSiswa;