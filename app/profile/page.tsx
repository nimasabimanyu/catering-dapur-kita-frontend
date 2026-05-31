'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthGuard from '@/components/AuthGuard';
import { api } from '@/lib/api';
import { getUser, saveAuth, getToken } from '@/lib/auth';
import { useToast } from '@/components/Toast';

export default function ProfilePage() {
  const toast = useToast();
  const [user, setUser] = useState<any>(null);
  const [form, setForm] = useState({ fullName: '', phone: '', address: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const u = getUser();
    if (u) {
      setUser(u);
      setForm({ fullName: u.fullName || '', phone: u.phone || '', address: u.address || '' });
    }
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated: any = await api.patch(`/users/${user.id}`, form);
      const token = getToken();
      if (token) saveAuth(token, updated);
      setUser(updated);
      toast.success('Profil berhasil diupdate');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AuthGuard>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1>Profil Saya</h1>
          <p>Update informasi profil kamu</p>
        </div>
        <div className="page-content">
          {user && (
            <form onSubmit={handleSave} className="card" style={{ maxWidth: 600, margin: '0 auto' }}>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" value={user.email} disabled />
              </div>
              <div className="form-group">
                <label className="form-label">Nama Lengkap</label>
                <input className="form-input" value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">No. Telepon</label>
                <input className="form-input" value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Alamat</label>
                <textarea className="form-input" rows={3} value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
                {saving ? <><span className="spinner"></span> Menyimpan...</> : 'Simpan Perubahan'}
              </button>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </AuthGuard>
  );
}
