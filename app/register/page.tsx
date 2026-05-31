'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { saveAuth, isLoggedIn } from '@/lib/auth';
import { useToast } from '@/components/Toast';

export default function RegisterPage() {
  const router = useRouter();
  const toast  = useToast();

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email:    '',
    password: '',
    phone:    '',
    address:  '',
  });

  useEffect(() => {
    if (isLoggedIn()) router.replace('/');
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // ✅ DIPERBAIKI: /auth/register → /auth/signup
      const data: any = await api.post('/auth/signup', form);
      saveAuth(data.access_token, data.user);
      toast.success('Registrasi berhasil! Selamat datang 🎉');
      setTimeout(() => router.push('/'), 1500);
    } catch (err: any) {
      toast.error(err.message || 'Registrasi gagal, coba lagi');
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Link href="/" className="auth-back">← Kembali ke beranda</Link>

      <div className="auth-shell">
        <div className="auth-visual register-bg">
          <div className="auth-visual-content">
            <div className="auth-tag">JOIN US</div>
            <h1>SIGN UP</h1>
            <p>Daftarkan akun sekarang dan mulai pesan paket catering favoritmu.</p>
          </div>
        </div>

        <div className="auth-form-side">
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Isi form di bawah untuk membuat akun baru</p>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Nama Lengkap *</label>
              <input className="form-input" type="text" name="fullName"
                placeholder="Nama lengkap kamu"
                value={form.fullName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input className="form-input" type="email" name="email"
                placeholder="email@contoh.com"
                value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Password *</label>
              <input className="form-input" type="password" name="password"
                placeholder="Minimal 6 karakter"
                value={form.password} onChange={handleChange}
                required minLength={6} />
            </div>
            <div className="form-group">
              <label className="form-label">No. Telepon</label>
              <input className="form-input" type="tel" name="phone"
                placeholder="08xxxxxxxxxx"
                value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Alamat</label>
              <input className="form-input" type="text" name="address"
                placeholder="Alamat lengkap"
                value={form.address} onChange={handleChange} />
            </div>

            <button type="submit" className="btn btn-primary btn-block"
              disabled={loading}>
              {loading
                ? <><span className="spinner"></span> Mendaftarkan...</>
                : 'DAFTAR SEKARANG'}
            </button>
          </form>

          <div className="auth-footer">
            Sudah punya akun? <Link href="/login">Login di sini</Link>
          </div>
        </div>
      </div>
    </div>
  );
}