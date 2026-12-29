import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import App, { MENU } from './App.jsx';

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ json: () => Promise.resolve({ status: 'ok' }) })),
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('menampilkan lima menu navigasi HP dan tanda SIMULASI', async () => {
    render(<App />);

    for (const item of MENU) {
      expect(screen.getByRole('button', { name: item })).toBeTruthy();
    }
    expect(screen.getByLabelText('Mode simulasi').textContent).toBe('SIMULASI');
    expect(await screen.findByText('API aktif')).toBeTruthy();
  });

  it('menandai menu yang dipilih dengan aria-current', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Kotak Tugas' }));

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Kotak Tugas');
    expect(screen.getByRole('button', { name: 'Kotak Tugas' }).getAttribute('aria-current')).toBe('page');
  });

  it('menampilkan pesan jika API tidak terhubung', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('gagal'))));

    render(<App />);

    expect(await screen.findByText('API tidak terhubung')).toBeTruthy();
  });
});
