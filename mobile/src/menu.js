// Menu HP sesuai konsep 05A: Beranda, Kotak Tugas, Pengajuan Saya, Notifikasi, Akun.
export const MENU = ['Beranda', 'Kotak Tugas', 'Pengajuan Saya', 'Notifikasi', 'Akun'];

// Mengubah respons /api/v1/health menjadi teks status untuk layar.
export function statusDariHealth(data) {
  return data && data.status === 'ok' ? 'API aktif' : 'API bermasalah';
}
