import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Menu Utama</h4>
            <ul>
              <li><Link href="/">Beranda</Link></li>
              <li><Link href="/#tentang">Keunggulan</Link></li>
              <li><Link href="/menu">Paket Menu</Link></li>
              <li><Link href="/#portfolio">Portfolio</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Dapur Kita</h4>
            <ul>
              <li>Layanan catering modern untuk segala acara: arisan, ulang tahun, pernikahan, hingga acara perusahaan.</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Alamat</h4>
            <ul>
              <li>Jl. Soekarno Hatta No. 1</li>
              <li>Malang, Jawa Timur</li>
              <li>Telp: +62 812-3456-7890</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Kontak</h4>
            <ul>
              <li>0812-3456-7890</li>
              <li>info@dapurkita.com</li>
              <li>@dapurkita.id</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">© 2026 Dapur Kita. Hak Cipta Dilindungi.</div>
      </div>
    </footer>
  );
}
