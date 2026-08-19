-- create db + tables (sesuaikan nama db jika perlu)
CREATE DATABASE IF NOT EXISTS db_dataSiswa;
USE db_dataSiswa;

-- users
CREATE TABLE IF NOT EXISTS users (
  kode INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  alamat VARCHAR(255) NOT NULL UNIQUE,
  tgl_lahir VARCHAR(255),
  jurusan_siswa varchar(255)
);
