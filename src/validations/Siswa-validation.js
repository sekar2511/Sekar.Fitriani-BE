export const validationSiswa = (body) => {
    const { name_siswa, alamat_siswa, tanggal_siswa, jurusan_siswa } = body;

if (!name_siswa) {
    return 'Nama wajib diisi';
}
if (!alamat_siswa) {
    return 'alamat wajib diisi';
}

if (!tanggal_siswa) {
    return 'tanggal lahir wajib diisi';
}
if (!jurusan_siswa ) {
    return 'jurusan wajib diisi';
}

return null;
};