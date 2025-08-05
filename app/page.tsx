'use client';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import styles from './CompanyProfile.module.css';

export default function CompanyProfile() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <img src="/logo-exel.png" alt="ExEL Group Logo" className={styles.logo} />
        <h1 className={styles.title}>
          Jasa <span className={styles.highlight}>Website</span> Profesional
        </h1>
        <button className={styles.button}>
          Free Discuss with Consultant
        </button>
      </section>

      <section className={styles.sectionBlue}>
        <h2 className={styles.sectionHeading}>Kenapa dan Siapa ExEL Group?</h2>
        <img
          src="/programmer-illustration.png"
          alt="Programmer"
          className={styles.programmerFull}
        />
        <div className={styles.sectionText}>
          <p>
            ExEL Group adalah konsultan dan pengembang website yang lahir dari kolaborasi para programmer profesional
            dengan pengalaman lebih dari 5 tahun di industri teknologi. Kami berdiri sejak tahun 2025 dengan satu misi:
            membantu UMKM, instansi, hingga perusahaan besar untuk <strong>memiliki website berkualitas premium</strong> tanpa harus
            membayar mahal seperti ke software house besar.
          </p>
          <ul>
            <li>✅ Desain profesional yang bisa disesuaikan</li>
            <li>✅ Proses cepat dan komunikasi transparan</li>
            <li>✅ Harga terjangkau mulai ratusan ribu</li>
            <li>✅ Programmer handal & berpengalaman</li>
          </ul>
        </div>
      </section>

      <section className={styles.sectionDark}>
        <h2 className={styles.headingCenter}>Melayani Pembuatan</h2>
        <div className={styles.cardGrid}>
          {[
            { src: "/web-school.png", title: "WEB SEKOLAH/KAMPUS", desc: "Memberikan informasi lengkap & mudah diakses." },
            { src: "/web-umkm.png", title: "WEB UMKM", desc: "Meningkatkan kepercayaan dan profesionalisme bisnis lokal." },
            { src: "/web-ecommerce.png", title: "WEB E-COMMERCE", desc: "Lengkap dengan fitur keranjang & checkout." },
            { src: "/web-company.png", title: "COMPANY PROFILE", desc: "Citra perusahaan modern & terpercaya." }
          ].map((item, idx) => (
            <div key={idx} className={styles.card} data-aos="fade-up">
              <img src={item.src} alt={item.title} className={styles.imageSmall} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.sectionBlue}>
        <h2 className={styles.heading}>Form Pemesanan Website</h2>
        <form className={styles.form} data-aos="fade-up">
          <input type="text" placeholder="Nama Anda" required />
          <input type="email" placeholder="Email Aktif" required />
          <input type="text" placeholder="Jenis Website (UMKM, Sekolah, dll)" required />
          <textarea placeholder="Catatan Tambahan"></textarea>
          <button type="submit">Kirim Permintaan</button>
        </form>
      </section>

      <section className={styles.sectionDark}>
        <h2 className={styles.headingCenter}>Testimoni Klien</h2>
        <div className={styles.testimoniGrid}>
          {[
            { nama: "Andi - UMKM", pesan: "ExEL sangat membantu saya punya website jualan!" },
            { nama: "Bu Sari - Kepala Sekolah", pesan: "Timnya ramah & proses cepat. Siswa senang akses info sekolah." },
            { nama: "PT Maju Jaya", pesan: "Profesional dan tepat waktu. Hasil desain sangat memuaskan." }
          ].map((item, idx) => (
            <div key={idx} className={styles.testimoniCard} data-aos="fade-up">
              <p>"{item.pesan}"</p>
              <h4>- {item.nama}</h4>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.sectionBlue}>
        <h2 className={styles.heading}>ExEL Group</h2>
        <div className={styles.grid}>
          <div>
            <h3>Diskusi Harga</h3>
            <p>Kami fleksibel menyesuaikan kebutuhan & budget Anda. Mulai dari ratusan ribu!</p>
          </div>
          <img src="/consultation.png" alt="Consultation" className={styles.imageMedium} />
        </div>
      </section>
<section className={styles.sectionDark}>
  <div className={styles.contactContainer}>
    <div>
      <h2 className={styles.heading}>Lokasi</h2>
      <p>Kantor: Ruko Villa Pamulang, Tangerang Selatan</p>
      <p>Instagram: @exelgroupwebsite</p>
      <p>Phone Number:</p>
      <ul>
        <li><a href="https://wa.me/6281310933732" target="_blank" rel="noopener noreferrer">Admin 1: +62 813 10937332</a></li>
        <li><a href="https://wa.me/6282721922236" target="_blank" rel="noopener noreferrer">Admin 2: 0827 2192 2236</a></li>
      </ul>
    </div>

 
  </div>
</section>

      <footer className={styles.footer}>
        <img src="/logo-exel.png" alt="ExEL Group Logo" className={styles.logoSmall} />
        <p>© 2025 ExEL Group - All Rights Reserved</p>
      </footer>
    </main>
  );
}
