'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { api } from '@/lib/api';
import { formatRupiah } from '@/lib/helpers';

const WA_NUMBER = '6281234567890'; // ⚠️ Ganti dengan nomor WA asli
const WA_MESSAGE = encodeURIComponent('Halo Dapur Kita! Saya tertarik dengan layanan catering kalian. Boleh info lebih lanjut?');
const waLink = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

interface Pkg {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  isActive: boolean;
  imageUrl?: string;
  category?: { name: string };
}

function StatCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      setCount(current);
    }, 25);
    return () => clearInterval(timer);
  }, [target]);
  return (
    <>
      {count.toLocaleString('id-ID')}
      {suffix && <span className="stat-suffix">{suffix}</span>}
    </>
  );
}

export default function HomePage() {
  const [packages, setPackages] = useState<Pkg[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get<Pkg[]>('/packages')
      .then((data) => {
        const popular = (data || []).filter((p) => p.isActive).slice(0, 4);
        setPackages(popular);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        <section className="hero">
          <div className="hero-content">
            <h1>THE BEST EVENTS START HERE</h1>
            <p>Layanan catering online yang menyajikan hidangan lezat, higienis, dan tepat waktu dengan proses pemesanan yang mudah dan terpercaya.</p>
            <div className="hero-buttons">
              <Link href="/menu" className="btn btn-primary btn-lg">ORDER NOW!</Link>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg">📱 CONTACT US</a>
            </div>
          </div>
        </section>
      </div>

      <div className="marquee">
        <div className="marquee-inner">
          <span>● DAPUR KITA CATERING</span><span>● HALAL & HIGIENIS</span><span>● LAYANAN TERPERCAYA</span><span>● PENGIRIMAN TEPAT WAKTU</span>
          <span>● DAPUR KITA CATERING</span><span>● HALAL & HIGIENIS</span><span>● LAYANAN TERPERCAYA</span><span>● PENGIRIMAN TEPAT WAKTU</span>
        </div>
      </div>

      <div className="container">
        {/* STATS */}
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-number"><StatCounter target={1250} />+</div>
            <div className="stat-label">Pesanan Selesai</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-number"><StatCounter target={98} suffix="%" /></div>
            <div className="stat-label">Pelanggan Puas</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🍱</div>
            <div className="stat-number"><StatCounter target={50} />+</div>
            <div className="stat-label">Menu Tersedia</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-number"><StatCounter target={8} /></div>
            <div className="stat-label">Tahun Pengalaman</div>
          </div>
        </div>

        {/* TENTANG / FITUR */}
        <section className="section" id="tentang">
          <h2 className="section-title">Keunggulan Catering</h2>
          <p className="section-subtitle">Kenapa banyak pelanggan memilih Dapur Kita untuk acara mereka</p>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-number">01</div>
              <h3>100% Halal dan Higienis</h3>
              <p>Diolah di dapur bersih dengan standar sanitasi tinggi, semua bahan dari sumber terpercaya.</p>
            </div>
            <div className="feature-card">
              <div className="feature-number">02</div>
              <h3>Bahan Segar Pilihan</h3>
              <p>Kami menggunakan bahan baku segar setiap hari, tanpa bahan pengawet yang berbahaya.</p>
            </div>
            <div className="feature-card">
              <div className="feature-number">03</div>
              <h3>Pengiriman Tepat Waktu</h3>
              <p>Makanan tiba sesuai jadwal acara kamu, tidak pernah terlambat untuk momen istimewa.</p>
            </div>
          </div>
        </section>

        {/* PAKET POPULER */}
        <section className="section">
          <h2 className="section-title">Pilihan Paket Terpopuler</h2>
          <p className="section-subtitle">Paket favorit yang paling sering dipesan pelanggan kami</p>

          {loading ? (
            <div className="loading"><span className="spinner"></span>Memuat paket...</div>
          ) : error ? (
            <div className="empty-state">
              <div className="empty-state-icon">⚠️</div>
              <h3>Gagal memuat paket</h3>
              <p>Pastikan backend berjalan. Error: {error}</p>
            </div>
          ) : packages.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🍱</div>
              <h3>Belum ada paket tersedia</h3>
            </div>
          ) : (
            <div className="packages-grid">
              {packages.map((p) => (
                <div key={p.id} className="package-card">
                  <div className="package-image" style={p.imageUrl ? { backgroundImage: `url('${p.imageUrl}')` } : {}}></div>
                  <div className="package-body">
                    <div className="package-category">{p.category?.name || ''}</div>
                    <h3 className="package-title">{p.name}</h3>
                    <p className="package-desc">{p.description}</p>
                    <div className="package-meta">
                      <div className="package-price">{formatRupiah(p.price)}</div>
                      <div className="package-stock">Stok: {p.stock}</div>
                    </div>
                    <div className="package-actions">
                      <Link href={`/menu/${p.id}`} className="btn btn-primary btn-sm btn-block">Lihat Detail</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/menu" className="btn btn-primary">LIHAT SEMUA MENU</Link>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="section" id="portfolio">
          <h2 className="section-title">Portfolio Acara Kami</h2>
          <p className="section-subtitle">Beberapa acara yang telah kami layani dengan bangga</p>
          <div className="portfolio-grid">
            {[
              ['https://images.unsplash.com/photo-1555244162-803834f70033?w=400&h=400&fit=crop', 'Catering Pernikahan 500 Tamu'],
              ['https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=400&fit=crop', 'Acara Kantor PT Maju Jaya'],
              ['https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=400&fit=crop', 'Ulang Tahun ke-50'],
              ['https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=400&fit=crop', 'Tumpeng Syukuran'],
              ['https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=400&fit=crop', 'Buffet Gala Dinner'],
              ['https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=400&fit=crop', 'Arisan Keluarga Besar'],
              ['https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=400&h=400&fit=crop', 'Lunch Box Meeting'],
              ['https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop', 'Private Dinner Party'],
            ].map(([src, label]) => (
              <div key={label} className="portfolio-item">
                <img src={src} alt={label} />
                <div className="portfolio-overlay"><span>{label}</span></div>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIAL */}
        <section className="section">
          <h2 className="section-title">Apa Kata Mereka</h2>
          <p className="section-subtitle">Pengalaman pelanggan kami menggunakan layanan Dapur Kita</p>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-avatar">B</div>
              <p className="testimonial-text">"Makanan sangat enak dan tepat waktu. Bumbu meresap dan porsi cukup. Pelayanannya juga sangat ramah."</p>
              <div className="testimonial-name">Budi Santoso</div>
              <div className="testimonial-event">Acara Syukuran Kantor</div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-avatar">R</div>
              <p className="testimonial-text">"Rasa nya juara! Tumpeng dan nasi boxnya menarik dipandang. Tamu acara saya pada minta nambah loh!"</p>
              <div className="testimonial-name">Roni Wijaya</div>
              <div className="testimonial-event">Ulang Tahun Anak</div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-avatar">E</div>
              <p className="testimonial-text">"Admin nya gercep, paketnya sesuai ekspektasi, harga juga oke banget. Recommended buat acara apapun."</p>
              <div className="testimonial-name">Eka Agustina</div>
              <div className="testimonial-event">Arisan</div>
            </div>
          </div>
        </section>

        {/* LOKASI */}
        <section className="section" id="lokasi">
          <h2 className="section-title">Lokasi Kami</h2>
          <p className="section-subtitle">Kunjungi dapur kami atau hubungi untuk konsultasi acara</p>
          <div className="map-wrap">
            <iframe
              src="https://www.google.com/maps?q=Malang,Jawa+Timur&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      </div>

      <Footer />

      <a href={waLink} target="_blank" rel="noopener noreferrer" className="wa-float" title="Chat WhatsApp">💬</a>
    </>
  );

  
}
