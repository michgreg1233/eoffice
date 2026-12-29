import { useEffect, useState } from 'react';

// Menu sesuai konsep HP (05A): Beranda, Kotak Tugas, Pengajuan Saya, Notifikasi, Akun.
export const MENU = ['Beranda', 'Kotak Tugas', 'Pengajuan Saya', 'Notifikasi', 'Akun'];

export default function App() {
  const [tab, setTab] = useState(MENU[0]);
  const [status, setStatus] = useState('Memeriksa API…');

  useEffect(() => {
    fetch('/api/v1/health')
      .then((res) => res.json())
      .then((data) => setStatus(data.status === 'ok' ? 'API aktif' : 'API bermasalah'))
      .catch(() => setStatus('API tidak terhubung'));
  }, []);

  return (
    <div className="app">
      <header className="topbar">
        <span className="brand">E-Office CBD</span>
        <span className="badge" aria-label="Mode simulasi">SIMULASI</span>
      </header>

      <main className="content">
        <h1>{tab}</h1>
        <p className="status" role="status">{status}</p>
      </main>

      <nav className="bottom-nav" aria-label="Navigasi utama">
        {MENU.map((item) => (
          <button
            key={item}
            type="button"
            className={item === tab ? 'nav-item active' : 'nav-item'}
            aria-current={item === tab ? 'page' : undefined}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
      </nav>
    </div>
  );
}
