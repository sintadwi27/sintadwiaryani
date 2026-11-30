/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  User,
  Mail,
  FileText,
  Check,
  Copy,
  ExternalLink,
  ChevronRight,
  Download,
  Code2,
  Database,
  LineChart,
  Briefcase,
  Sparkles,
  Menu,
  X,
  Sun,
  Moon,
  Layers,
  Compass,
  BookOpen,
  Send,
  Building2,
  ShieldCheck,
  Eye,
  CheckCircle2,
  PhoneCall,
  Laptop,
  FlaskConical,
  Microscope,
  Droplets,
  ImagePlus,
  Trash2,
  GraduationCap,
  Camera,
  Award
} from 'lucide-react';

interface PracticePhoto {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string | null;
}

interface CertificatePhoto {
  id: string;
  title: string;
  imageUrl: string;
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'semua' | 'teknis' | 'nonteknis'>('semua');
  const [photoModalOpen, setPhotoModalOpen] = useState<boolean>(false);
  const [previewPracticePhoto, setPreviewPracticePhoto] = useState<PracticePhoto | null>(null);
  const [previewCertificate, setPreviewCertificate] = useState<CertificatePhoto | null>(null);
  const [contactSuccess, setContactSuccess] = useState<boolean>(false);

  const defaultPracticePhotos: PracticePhoto[] = [
    {
      id: 'praktek-1',
      title: 'Analisis Bakteri Koloni dalam Air',
      subtitle: 'Pengujian mikrobiologi & penghitungan koloni sampel air',
      imageUrl: null
    },
    {
      id: 'praktek-2',
      title: 'Standarisasi Larutan',
      subtitle: 'Praktikum titrasi & penentuan konsentrasi larutan baku',
      imageUrl: null
    },
    {
      id: 'praktek-3',
      title: 'Distilasi Etanol',
      subtitle: 'Pemisahan & pemurnian etanol dengan metode distilasi',
      imageUrl: null
    },
    {
      id: 'praktek-4',
      title: 'Dokumentasi Praktek Lainnya',
      subtitle: 'Kegiatan praktikum laboratorium & analisis data',
      imageUrl: null
    }
  ];

  const [practicePhotos, setPracticePhotos] = useState<PracticePhoto[]>(() => {
    try {
      const saved = localStorage.getItem('sinta_practice_photos_v1');
      if (saved) {
        const parsed = JSON.parse(saved) as PracticePhoto[];
        return defaultPracticePhotos.map((def) => {
          const match = parsed.find((item) => item.id === def.id);
          return match ? { ...def, imageUrl: match.imageUrl } : def;
        });
      }
    } catch {
      // ignore storage errors
    }
    return defaultPracticePhotos;
  });

  const [certificates, setCertificates] = useState<CertificatePhoto[]>(() => {
    try {
      const saved = localStorage.getItem('sinta_certificates_v1');
      if (saved) {
        return JSON.parse(saved) as CertificatePhoto[];
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const photoPath = '/assets/aistudio/pas_foto_latar_biru_40a84452.jpeg';

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const savePracticePhotos = (updated: PracticePhoto[]) => {
    setPracticePhotos(updated);
    try {
      localStorage.setItem('sinta_practice_photos_v1', JSON.stringify(updated));
    } catch {
      // ignore quota errors
    }
  };

  const handlePracticePhotoUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (result) {
        const updated = practicePhotos.map((item) =>
          item.id === id ? { ...item, imageUrl: result } : item
        );
        savePracticePhotos(updated);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemovePracticePhoto = (id: string) => {
    const updated = practicePhotos.map((item) =>
      item.id === id ? { ...item, imageUrl: null } : item
    );
    savePracticePhotos(updated);
  };

  const saveCertificates = (updated: CertificatePhoto[]) => {
    setCertificates(updated);
    try {
      localStorage.setItem('sinta_certificates_v1', JSON.stringify(updated));
    } catch {
      // ignore quota errors
    }
  };

  const handleCertificateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    Promise.all(
      files.map(
        (file, idx) =>
          new Promise<CertificatePhoto | null>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => {
              const result = typeof reader.result === 'string' ? reader.result : null;
              if (!result) {
                resolve(null);
                return;
              }
              const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim();
              resolve({
                id: `cert-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
                title: cleanName || `Sertifikat ${certificates.length + idx + 1}`,
                imageUrl: result
              });
            };
            reader.onerror = () => resolve(null);
            reader.readAsDataURL(file);
          })
      )
    ).then((loaded) => {
      const valid = loaded.filter((item): item is CertificatePhoto => item !== null);
      if (valid.length > 0) {
        saveCertificates([...certificates, ...valid]);
      }
    });

    e.target.value = '';
  };

  const handleReplaceCertificate = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (result) {
        const updated = certificates.map((item) =>
          item.id === id ? { ...item, imageUrl: result } : item
        );
        saveCertificates(updated);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleCertificateTitleChange = (id: string, title: string) => {
    const updated = certificates.map((item) =>
      item.id === id ? { ...item, title } : item
    );
    saveCertificates(updated);
  };

  const handleRemoveCertificate = (id: string) => {
    const updated = certificates.filter((item) => item.id !== id);
    saveCertificates(updated);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('sintaryn27@gmail.com').then(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    }).catch(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Pesan Portofolio dari ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\nPengirim: ${formData.name}\nEmail: ${formData.email}`);
    window.location.href = `mailto:sintaryn27@gmail.com?subject=${subject}&body=${body}`;
    setContactSuccess(true);
    setTimeout(() => setContactSuccess(false), 5000);
  };

  const technicalSkills = [
    { name: 'Dasar-Dasar Pemrograman', desc: 'Logika algoritma & struktur data dasar', icon: Code2, level: 85 },
    { name: 'Pengolahan Data Spreadsheet', desc: 'Pivot Table, VLOOKUP/XLOOKUP, formula kompleks', icon: LineChart, level: 90 },
    { name: 'Basis Data Relasional', desc: 'Konsep SQL, normalisasi data (1NF-3NF), ERD', icon: Database, level: 85 },
    { name: 'Analisis & Perancangan Sistem', desc: 'Pemodelan alur kerja, DFD, diagram UML', icon: Layers, level: 88 },
    { name: 'Pemahaman Proses Bisnis', desc: 'Analisis alur operasional & efisiensi kerja', icon: Briefcase, level: 86 }
  ];

  const softSkills = [
    { name: 'Berpikir Kritis & Analitis', desc: 'Mampu membedah akar permasalahan secara terstruktur', icon: Sparkles },
    { name: 'Pemecahan Masalah (Problem Solving)', desc: 'Solutif dan fokus pada kemudahan implementasi', icon: ShieldCheck },
    { name: 'Komunikasi yang Efektif', desc: 'Mampu menjembatani kebutuhan teknis dan pengguna non-teknis', icon: Mail },
    { name: 'Kerja Sama dalam Tim', desc: 'Kolaboratif, terbuka terhadap umpan balik dan masukan', icon: User },
    { name: 'Manajemen Waktu', desc: 'Terbiasa menetapkan prioritas dan menyelesaikan tugas tepat tempo', icon: Compass },
    { name: 'Kemampuan Belajar Mandiri', desc: 'Cepat beradaptasi terhadap perangkat lunak dan teknologi baru', icon: BookOpen }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-[#121915] text-[#E8EFEA]' : 'bg-[#FAFCFA] text-[#26382E]'}`}>
      
      {/* Main Navigation */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors ${darkMode ? 'bg-[#121915]/90 border-[#26382E]' : 'bg-[#FAFCFA]/90 border-[#E2EBE5]'}`}>
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight">
            <span className="w-8 h-8 rounded-lg bg-[#4F745F] text-white flex items-center justify-center font-bold text-sm shadow-sm">
              SD
            </span>
            <span>Sinta Dwi Aryani</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <a href="#profil" className="hover:text-[#4F745F] transition-colors">Profil</a>
            <a href="#minat" className="hover:text-[#4F745F] transition-colors">Fokus Minat</a>
            <a href="#pendidikan" className="hover:text-[#4F745F] transition-colors">Pendidikan</a>
            <a href="#skill" className="hover:text-[#4F745F] transition-colors">Keterampilan</a>
            <a href="#proyek" className="hover:text-[#4F745F] transition-colors">Project</a>
            <a href="#pengalaman" className="hover:text-[#4F745F] transition-colors">Pengalaman</a>
            <a href="#sertifikat" className="hover:text-[#4F745F] transition-colors">Sertifikat</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Ganti Tema"
              className={`p-2 rounded-xl border transition-colors ${darkMode ? 'border-[#33463B] bg-[#1B2520] text-amber-300' : 'border-[#D1DED5] bg-white text-zinc-700 hover:bg-zinc-100'}`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="#kontak"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-[#4F745F] hover:bg-[#3F5E4C] text-white shadow-sm transition-all transform active:scale-95"
            >
              <Mail className="w-4 h-4" /> Hubungi Saya
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-[#D1DED5] dark:border-[#33463B]"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className={`lg:hidden px-5 py-4 border-b space-y-3 text-sm font-medium ${darkMode ? 'bg-[#18221C] border-[#2A3B31]' : 'bg-[#F3F7F4] border-[#DCE6E0]'}`}>
            <a 
              href="#profil" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1 hover:text-[#4F745F]"
            >
              Profil Diri
            </a>
            <a 
              href="#minat" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1 hover:text-[#4F745F]"
            >
              Fokus Minat
            </a>
            <a 
              href="#pendidikan" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1 hover:text-[#4F745F]"
            >
              Pendidikan
            </a>
            <a 
              href="#skill" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1 hover:text-[#4F745F]"
            >
              Matriks Keterampilan
            </a>
            <a 
              href="#proyek" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1 hover:text-[#4F745F]"
            >
              Project
            </a>
            <a 
              href="#pengalaman" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1 hover:text-[#4F745F]"
            >
              Pengalaman
            </a>
            <a 
              href="#sertifikat" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1 hover:text-[#4F745F]"
            >
              Sertifikat
            </a>
            <a 
              href="#kontak" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-center rounded-lg bg-[#4F745F] text-white font-semibold"
            >
              Hubungi Sinta
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* HERO SECTION */}
        <section className="max-w-6xl mx-auto px-5 pt-12 pb-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FDF2F4] dark:bg-[#2A1D21] text-[#C7526D] dark:text-[#E58AA0] border border-[#F5D0D9] dark:border-[#5A3540]">
                <span className="w-2 h-2 rounded-full bg-[#C7526D] animate-ping" />
                Mahasiswa Sistem Informasi · Tech & Business Enthusiast
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
                Halo! Saya Sinta,{' '}
                <span className="text-[#4F745F] dark:text-[#6F9A82] underline decoration-[#C7526D] decoration-4 underline-offset-8">
                  Sistem Informasi
                </span>{' '}
                Enthusiast.
              </h1>

              <p className={`text-base sm:text-lg leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#4A5D52]'}`}>
                Saya <strong>Sinta Dwi Aryani</strong>, mahasiswa Universitas Komputama Cilacap Program Studi Sistem Informasi yang berfokus mempelajari bagaimana teknologi informasi dan pengelolaan data dapat dimanfaatkan untuk menyelesaikan permasalahan operasional, meningkatkan efisiensi pekerjaan, serta mendukung pengambilan keputusan yang tepat dalam dunia bisnis.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3.5 pt-2">
                <a
                  href="#kontak"
                  className="px-6 py-3 rounded-xl font-semibold text-sm bg-[#4F745F] hover:bg-[#3F5E4C] text-white shadow-md shadow-[#4F745F]/20 transition-all transform hover:-translate-y-0.5"
                >
                  Mulai Terhubung
                </a>
                <a
                  href="#proyek"
                  className="px-6 py-3 rounded-xl font-semibold text-sm border-2 border-[#D1DED5] dark:border-[#33463B] hover:border-[#4F745F] dark:hover:border-[#6F9A82] text-current transition-all transform hover:-translate-y-0.5"
                >
                  Lihat Portofolio
                </a>
                <button
                  onClick={() => setPhotoModalOpen(true)}
                  className="px-4 py-3 rounded-xl font-semibold text-sm border border-[#F5D0D9] dark:border-[#5A3540] bg-[#FDF2F4] dark:bg-[#2A1D21] text-[#C7526D] dark:text-[#E58AA0] hover:opacity-90 inline-flex items-center gap-1.5 transition-all"
                >
                  <Eye className="w-4 h-4" /> Pas Foto Asli
                </button>
              </div>

              {/* Key tags */}
              <div className={`pt-4 border-t ${darkMode ? 'border-[#26382E] text-[#869E90]' : 'border-[#E2EBE5] text-[#5D7266]'} flex flex-wrap gap-y-2 gap-x-4 text-xs font-semibold`}>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4F745F]" /> Berpikir Logis & Analitis
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4F745F]" /> Analisis Alur Sistem
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4F745F]" /> Tata Kelola Data
                </span>
              </div>
            </div>

            {/* Right Photo Column */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm">
                
                {/* Decorative Background Elements */}
                <div className="absolute -top-4 -left-4 w-32 h-32 rounded-3xl bg-[#4F745F]/15 blur-2xl pointer-events-none" />
                <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-full bg-[#C7526D]/15 blur-2xl pointer-events-none" />

                {/* Card Container for Photo */}
                <div className={`relative p-3.5 rounded-[2.5rem] border shadow-xl transition-all duration-300 ${darkMode ? 'bg-[#18231D] border-[#2E4136] shadow-black/40' : 'bg-white border-[#D6E3DA] shadow-emerald-950/5'}`}>
                  
                  {/* Photo Frame */}
                  <div className="relative aspect-[3.8/5] rounded-[2rem] overflow-hidden bg-[#0A327A] group cursor-pointer" onClick={() => setPhotoModalOpen(true)}>
                    <img
                      src={photoPath}
                      alt="Pas Foto Latar Biru Sinta Dwi Aryani"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="eager"
                    />

                    {/* Gradient Overlay for Title */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full">
                        <Eye className="w-3.5 h-3.5" /> Klik untuk perbesar pas foto
                      </span>
                    </div>

                    {/* Blue Studio Badge */}
                    <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#17469e]/90 text-white backdrop-blur-md border border-white/20 shadow-sm flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse" />
                      Pas Foto Latar Biru Resmi
                    </div>
                  </div>

                  {/* Caption & Quick Info below photo */}
                  <div className="mt-4 px-2 pb-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-base leading-tight">Sinta Dwi Aryani</h3>
                        <p className={`text-xs mt-0.5 ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                          Sistem Informasi · Universitas Komputama
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#4F745F]/15 text-[#4F745F] dark:text-[#7EB595]">
                        Aktif
                      </span>
                    </div>

                    {/* Action Bar inside card */}
                    <div className="mt-3.5 pt-3 border-t border-[#E2EBE5] dark:border-[#2A3B31] flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1 text-[#C7526D] dark:text-[#E58AA0] font-medium">
                        ● Pas Foto Latar Biru Terpasang
                      </span>
                      <a
                        href={photoPath}
                        download="pas_foto_sinta_dwi_aryani.jpeg"
                        className="inline-flex items-center gap-1 font-semibold text-[#4F745F] dark:text-[#6F9A82] hover:underline"
                        title="Unduh foto asli"
                      >
                        <Download className="w-3.5 h-3.5" /> Unduh Foto
                      </a>
                    </div>
                  </div>
                </div>

                {/* Floating pill badge */}
                <div className={`absolute -bottom-3 -left-3 px-4 py-2 rounded-2xl border shadow-lg flex items-center gap-2.5 ${darkMode ? 'bg-[#1D2B23] border-[#344C3D]' : 'bg-white border-[#D6E3DA]'}`}>
                  <div className="w-7 h-7 rounded-full bg-[#C7526D] text-white flex items-center justify-center font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#C7526D] tracking-wider leading-none">Status Mahasiswa</p>
                    <p className="text-xs font-semibold leading-tight mt-0.5">Sistem Informasi Aktif</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* FOUR PILLARS BAR */}
        <section className={`border-y py-6 ${darkMode ? 'bg-[#16201A] border-[#26382E]' : 'bg-[#F3F7F4] border-[#D1DED5]'}`}>
          <div className="max-w-6xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="flex items-start gap-3">
              <span className="font-extrabold text-[#C7526D] text-lg leading-none">01.</span>
              <div>
                <h4 className="font-bold text-sm leading-snug">Analisis Kebutuhan</h4>
                <p className={`text-xs mt-0.5 ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>Identifikasi & alur sistem</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-extrabold text-[#C7526D] text-lg leading-none">02.</span>
              <div>
                <h4 className="font-bold text-sm leading-snug">Pengelolaan Data</h4>
                <p className={`text-xs mt-0.5 ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>Basis data & spreadsheet</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-extrabold text-[#C7526D] text-lg leading-none">03.</span>
              <div>
                <h4 className="font-bold text-sm leading-snug">Logika Pemrograman</h4>
                <p className={`text-xs mt-0.5 ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>Algoritma solusi digital</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-extrabold text-[#C7526D] text-lg leading-none">04.</span>
              <div>
                <h4 className="font-bold text-sm leading-snug">Teknologi Bisnis</h4>
                <p className={`text-xs mt-0.5 ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>Efisiensi & nilai strategis</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: PROFIL DIRI */}
        <section id="profil" className="max-w-6xl mx-auto px-5 py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C7526D] dark:text-[#E58AA0]">
              01 · Profil Diri
            </p>
          </div>

          <div className="mt-6 space-y-5 leading-relaxed text-base max-w-4xl">
            <p className={darkMode ? 'text-[#A3B5AA]' : 'text-[#4A5D52]'}>
              Saya <strong>Sinta Dwi Aryani</strong> merupakan mahasiswa Universitas Komputama Cilacap Program Studi Sistem Informasi yang memiliki ketertarikan pada perkembangan teknologi informasi, pengelolaan data, dan pengembangan sistem digital.
            </p>
            <p className={darkMode ? 'text-[#A3B5AA]' : 'text-[#4A5D52]'}>
              Saya tertarik mempelajari bagaimana teknologi dapat dimanfaatkan untuk menyelesaikan permasalahan operasional, meningkatkan efisiensi pekerjaan, serta mendukung pengambilan keputusan dalam dunia bisnis. Sebagai mahasiswa, saya terus berupaya mengembangkan kemampuan berpikir logis, analitis, dan sistematis melalui proses pembelajaran serta praktik terarah secara bertahap.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-[#18231D] border-[#2A3B31]' : 'bg-[#FAFCFA] border-[#DCE6E0]'}`}>
                <p className="text-xs font-semibold text-[#4F745F]">Institusi Pendidikan</p>
                <p className="font-bold text-sm mt-1">Universitas Komputama Cilacap</p>
              </div>
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-[#18231D] border-[#2A3B31]' : 'bg-[#FAFCFA] border-[#DCE6E0]'}`}>
                <p className="text-xs font-semibold text-[#4F745F]">Program Studi</p>
                <p className="font-bold text-sm mt-1">Sistem Informasi (Strata 1)</p>
              </div>
            </div>
          </div>

          {/* Empat Kartu Minat & Bidang Pengembangan */}
          <div id="minat" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
              {/* Card A */}
              <div className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${darkMode ? 'bg-[#18231D] border-[#2E3F35] hover:border-[#6F9A82]' : 'bg-white border-[#DCE6E0] hover:border-[#4F745F] shadow-sm'}`}>
                <div>
                  <span className="inline-block w-8 h-8 rounded-lg bg-[#FDF2F4] dark:bg-[#2A1D21] text-[#C7526D] dark:text-[#E58AA0] font-extrabold text-sm text-center leading-8">
                    A
                  </span>
                  <h4 className="font-bold text-lg mt-3">Pengembangan Sistem Informasi</h4>
                  <p className={`text-sm mt-3 leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                    Mempelajari proses analisis kebutuhan, perancangan, dan pengembangan sistem yang dapat membantu pengguna menjalankan aktivitas secara lebih terstruktur.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E2EBE5] dark:border-[#2A3B31] text-xs font-semibold text-[#4F745F]">
                  System Analyst Track
                </div>
              </div>

              {/* Card B */}
              <div className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${darkMode ? 'bg-[#18231D] border-[#2E3F35] hover:border-[#6F9A82]' : 'bg-white border-[#DCE6E0] hover:border-[#4F745F] shadow-sm'}`}>
                <div>
                  <span className="inline-block w-8 h-8 rounded-lg bg-[#FDF2F4] dark:bg-[#2A1D21] text-[#C7526D] dark:text-[#E58AA0] font-extrabold text-sm text-center leading-8">
                    B
                  </span>
                  <h4 className="font-bold text-lg mt-3">Analisis dan Pengelolaan Data</h4>
                  <p className={`text-sm mt-3 leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                    Mempelajari cara mengumpulkan, mengolah, menyimpan, dan menganalisis data agar dapat menghasilkan informasi yang berguna untuk pengambilan keputusan.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E2EBE5] dark:border-[#2A3B31] text-xs font-semibold text-[#4F745F]">
                  Data Analyst Track
                </div>
              </div>

              {/* Card C */}
              <div className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${darkMode ? 'bg-[#18231D] border-[#2E3F35] hover:border-[#6F9A82]' : 'bg-white border-[#DCE6E0] hover:border-[#4F745F] shadow-sm'}`}>
                <div>
                  <span className="inline-block w-8 h-8 rounded-lg bg-[#FDF2F4] dark:bg-[#2A1D21] text-[#C7526D] dark:text-[#E58AA0] font-extrabold text-sm text-center leading-8">
                    C
                  </span>
                  <h4 className="font-bold text-lg mt-3">Pemrograman &amp; Aplikasi</h4>
                  <p className={`text-sm mt-3 leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                    Mempelajari logika pemrograman dan pengembangan aplikasi sebagai sarana untuk menciptakan solusi digital yang stabil dan mudah dipelihara.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E2EBE5] dark:border-[#2A3B31] text-xs font-semibold text-[#4F745F]">
                  Software Engineering
                </div>
              </div>

              {/* Card D */}
              <div className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${darkMode ? 'bg-[#18231D] border-[#2E3F35] hover:border-[#6F9A82]' : 'bg-white border-[#DCE6E0] hover:border-[#4F745F] shadow-sm'}`}>
                <div>
                  <span className="inline-block w-8 h-8 rounded-lg bg-[#FDF2F4] dark:bg-[#2A1D21] text-[#C7526D] dark:text-[#E58AA0] font-extrabold text-sm text-center leading-8">
                    D
                  </span>
                  <h4 className="font-bold text-lg mt-3">Teknologi untuk Bisnis</h4>
                  <p className={`text-sm mt-3 leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                    Mempelajari bagaimana teknologi dapat digunakan untuk meningkatkan efisiensi operasional, mengelola transaksi, dan mendukung perkembangan suatu usaha.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E2EBE5] dark:border-[#2A3B31] text-xs font-semibold text-[#4F745F]">
                  Business IT Strategy
                </div>
              </div>
          </div>
        </section>

        {/* SECTION 2: PENDIDIKAN */}
        <section id="pendidikan" className={`py-16 border-y ${darkMode ? 'bg-[#16201A] border-[#26382E]' : 'bg-[#F3F7F4] border-[#D1DED5]'}`}>
          <div className="max-w-6xl mx-auto px-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C7526D] dark:text-[#E58AA0]">
              02 · Pendidikan
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2">
              Riwayat Pendidikan &amp; Praktikum
            </h2>
            <p className={`mt-3 max-w-3xl text-sm sm:text-base leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#4A5D52]'}`}>
              Perpaduan latar belakang ketelitian pengujian laboratorium di <strong className={darkMode ? 'text-[#E8EFEA]' : 'text-[#26382E]'}>SMK Farmasi Majenang</strong> dan pengembangan solusi digital di <strong className={darkMode ? 'text-[#E8EFEA]' : 'text-[#26382E]'}>Universitas Komputama Cilacap</strong>.
            </p>

            {/* Rangkaian Pendidikan Singkat & Jelas */}
            <div className="grid md:grid-cols-2 gap-5 mt-7">
              <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-[#1D2B23] border-[#344C3D]' : 'bg-white border-[#DCE6E0] shadow-sm'}`}>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-[#FDF2F4] dark:bg-[#2A1D21] text-[#C7526D] dark:text-[#E58AA0]">
                  <FlaskConical className="w-3.5 h-3.5" /> SMK Farmasi Majenang
                </span>
                <h3 className="font-bold text-base mt-3">Jurusan Analisis Pengujian Laboratorium</h3>
                <ul className={`mt-3 space-y-1.5 text-sm ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                  <li className="flex items-start gap-2">
                    <Microscope className="w-4 h-4 text-[#C7526D] shrink-0 mt-0.5" />
                    <span>Menganalisis bakteri koloni dalam air</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FlaskConical className="w-4 h-4 text-[#C7526D] shrink-0 mt-0.5" />
                    <span>Standarisasi larutan &amp; pengujian kimia analitik</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Droplets className="w-4 h-4 text-[#C7526D] shrink-0 mt-0.5" />
                    <span>Distilasi etanol, dll.</span>
                  </li>
                </ul>
              </div>

              <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-[#1D2B23] border-[#344C3D]' : 'bg-white border-[#DCE6E0] shadow-sm'}`}>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-[#4F745F]/15 text-[#4F745F] dark:text-[#7EB595]">
                  <GraduationCap className="w-3.5 h-3.5" /> Universitas Komputama Cilacap
                </span>
                <h3 className="font-bold text-base mt-3">Program Studi Sistem Informasi</h3>
                <ul className={`mt-3 space-y-1.5 text-sm ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                  <li className="flex items-start gap-2">
                    <Laptop className="w-4 h-4 text-[#4F745F] shrink-0 mt-0.5" />
                    <span>Dasar pemrograman &amp; pengelolaan basis data</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Building2 className="w-4 h-4 text-[#4F745F] shrink-0 mt-0.5" />
                    <span>Analisis, perancangan sistem &amp; proses bisnis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <User className="w-4 h-4 text-[#4F745F] shrink-0 mt-0.5" />
                    <span>Solusi teknologi sesuai kebutuhan pengguna</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Kolom Foto Praktek */}
            <div className="mt-10">
              <div className="mb-4">
                <h3 className="text-lg font-bold tracking-tight">
                  Foto Praktek
                </h3>
                <p className={`text-xs mt-0.5 ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                  Klik kolom di bawah untuk menambahkan atau melihat foto dokumentasi praktek.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {practicePhotos.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all ${darkMode ? 'bg-[#1D2B23] border-[#344C3D]' : 'bg-white border-[#DCE6E0] shadow-sm'}`}
                  >
                    <div className="relative aspect-[4/3] bg-[#EAF1EC] dark:bg-[#131C17] group">
                      {item.imageUrl ? (
                        <>
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            onClick={() => setPreviewPracticePhoto(item)}
                            className="w-full h-full object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setPreviewPracticePhoto(item)}
                              title="Perbesar foto"
                              className="p-1.5 rounded-lg bg-black/55 text-white hover:bg-black/75 backdrop-blur-sm transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemovePracticePhoto(item.id)}
                              title="Hapus foto"
                              className="p-1.5 rounded-lg bg-rose-600/85 text-white hover:bg-rose-700 backdrop-blur-sm transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </>
                      ) : (
                        <label className="w-full h-full flex flex-col items-center justify-center p-4 text-center cursor-pointer border-2 border-dashed border-transparent hover:border-[#4F745F]/50 transition-colors">
                          <div className="w-11 h-11 rounded-full bg-[#4F745F]/15 text-[#4F745F] dark:text-[#7EB595] flex items-center justify-center mb-2.5">
                            <Camera className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold text-[#4F745F] dark:text-[#7EB595]">
                            + Tambah Foto Praktek
                          </span>
                          <span className={`text-[11px] mt-1 ${darkMode ? 'text-[#869E90]' : 'text-[#6A8073]'}`}>
                            Klik untuk unggah gambar
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handlePracticePhotoUpload(item.id, e)}
                          />
                        </label>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-sm leading-snug">{item.title}</h4>
                        <p className={`text-xs mt-1 leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                          {item.subtitle}
                        </p>
                      </div>
                      {item.imageUrl && (
                        <label className="mt-3 pt-2.5 border-t border-[#E2EBE5] dark:border-[#2A3B31] inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F745F] dark:text-[#7EB595] hover:underline cursor-pointer">
                          <ImagePlus className="w-3.5 h-3.5" /> Ganti Foto
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handlePracticePhotoUpload(item.id, e)}
                          />
                        </label>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: KETERAMPILAN */}
        <section id="skill" className="max-w-6xl mx-auto px-5 py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C7526D] dark:text-[#E58AA0]">
                03 · Keterampilan
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Matriks Keterampilan
              </h2>
            </div>

              {/* Tabs */}
              <div className="inline-flex p-1 rounded-xl bg-white dark:bg-[#1D2B23] border border-[#D1DED5] dark:border-[#33463B] text-xs font-semibold">
                <button
                  onClick={() => setActiveTab('semua')}
                  className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === 'semua' ? 'bg-[#4F745F] text-white' : 'text-current hover:text-[#4F745F]'}`}
                >
                  Semua
                </button>
                <button
                  onClick={() => setActiveTab('teknis')}
                  className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === 'teknis' ? 'bg-[#4F745F] text-white' : 'text-current hover:text-[#4F745F]'}`}
                >
                  Teknis
                </button>
                <button
                  onClick={() => setActiveTab('nonteknis')}
                  className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === 'nonteknis' ? 'bg-[#C7526D] text-white' : 'text-current hover:text-[#C7526D]'}`}
                >
                  Nonteknis
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-10">
              
              {/* Technical Skills Card */}
              {(activeTab === 'semua' || activeTab === 'teknis') && (
                <div className={`p-8 rounded-2xl border ${darkMode ? 'bg-[#1D2B23] border-[#344C3D]' : 'bg-white border-[#DCE6E0]'}`}>
                  <div className="flex items-center gap-3 pb-5 border-b border-[#E2EBE5] dark:border-[#2E3F35]">
                    <div className="w-10 h-10 rounded-xl bg-[#4F745F]/20 text-[#4F745F] dark:text-[#6F9A82] flex items-center justify-center">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-[#4F745F] dark:text-[#6F9A82]">Keterampilan Teknis</h3>
                      <p className={`text-xs ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>Keahlian instrumen komputasi & analisis</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    {technicalSkills.map((tech, idx) => {
                      const Icon = tech.icon;
                      return (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-bold flex items-center gap-2">
                              <Icon className="w-4 h-4 text-[#4F745F]" /> {tech.name}
                            </span>
                            <span className="text-xs font-semibold text-[#4F745F] dark:text-[#6F9A82]">
                              Kompeten
                            </span>
                          </div>
                          <p className={`text-xs ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                            {tech.desc}
                          </p>
                          <div className="w-full bg-[#EAF1EC] dark:bg-[#15201A] h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-[#4F745F] h-full rounded-full transition-all duration-500" 
                              style={{ width: `${tech.level}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Soft Skills Card */}
              {(activeTab === 'semua' || activeTab === 'nonteknis') && (
                <div className={`p-8 rounded-2xl border ${darkMode ? 'bg-[#1D2B23] border-[#344C3D]' : 'bg-white border-[#DCE6E0]'}`}>
                  <div className="flex items-center gap-3 pb-5 border-b border-[#E2EBE5] dark:border-[#2E3F35]">
                    <div className="w-10 h-10 rounded-xl bg-[#C7526D]/20 text-[#C7526D] dark:text-[#E58AA0] flex items-center justify-center">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-[#C7526D] dark:text-[#E58AA0]">Keterampilan Nonteknis</h3>
                      <p className={`text-xs ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>Kecakapan personal, kolaborasi & komunikasi</p>
                    </div>
                  </div>

                  <div className="mt-6 grid sm:grid-cols-2 gap-4">
                    {softSkills.map((soft, idx) => {
                      const Icon = soft.icon;
                      return (
                        <div 
                          key={idx}
                          className={`p-4 rounded-xl border transition-all ${darkMode ? 'bg-[#16201A] border-[#2A3B31]' : 'bg-[#FAFCFA] border-[#E5EDE8]'}`}
                        >
                          <div className="flex items-center gap-2 font-bold text-sm text-[#C7526D] dark:text-[#E58AA0]">
                            <Icon className="w-4 h-4 shrink-0" />
                            <span>{soft.name}</span>
                          </div>
                          <p className={`text-xs mt-2 leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                            {soft.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

          </div>
        </section>

        {/* SECTION 4: PROJECT */}
        <section id="proyek" className={`py-20 border-y ${darkMode ? 'bg-[#16201A] border-[#26382E]' : 'bg-[#F3F7F4] border-[#D1DED5]'}`}>
          <div className="max-w-6xl mx-auto px-5">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C7526D] dark:text-[#E58AA0]">
                04 · Project
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Analisis Studi Kasus UMKM
              </h2>
              <p className={`text-base max-w-3xl leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                Analisis studi kasus UMKM untuk mengidentifikasi permasalahan operasional, seperti pencatatan penjualan, pengelolaan keuangan, dan pemantauan stok bahan baku, sebagai upaya meningkatkan efisiensi usaha.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-10">
              <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-[#18231D] border-[#2E3F35]' : 'bg-white border-[#DCE6E0] shadow-sm'}`}>
                <div className="flex items-center gap-2.5 font-bold text-base text-[#4F745F] dark:text-[#7EB595]">
                  <div className="w-9 h-9 rounded-xl bg-[#4F745F]/15 flex items-center justify-center">
                    <LineChart className="w-4 h-4" />
                  </div>
                  <span>Pencatatan Penjualan</span>
                </div>
                <p className={`text-sm mt-3 leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                  Menelusuri proses pencatatan transaksi harian agar data penjualan tersusun rapi, akurat, dan mudah dievaluasi.
                </p>
              </div>

              <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-[#18231D] border-[#2E3F35]' : 'bg-white border-[#DCE6E0] shadow-sm'}`}>
                <div className="flex items-center gap-2.5 font-bold text-base text-[#C7526D] dark:text-[#E58AA0]">
                  <div className="w-9 h-9 rounded-xl bg-[#C7526D]/15 flex items-center justify-center">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <span>Pengelolaan Keuangan</span>
                </div>
                <p className={`text-sm mt-3 leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                  Menganalisis alur pemasukan, pengeluaran, dan rekapitulasi keuangan untuk mendukung keputusan bisnis usaha.
                </p>
              </div>

              <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-[#18231D] border-[#2E3F35]' : 'bg-white border-[#DCE6E0] shadow-sm'}`}>
                <div className="flex items-center gap-2.5 font-bold text-base text-[#4F745F] dark:text-[#7EB595]">
                  <div className="w-9 h-9 rounded-xl bg-[#4F745F]/15 flex items-center justify-center">
                    <Layers className="w-4 h-4" />
                  </div>
                  <span>Pemantauan Stok Bahan Baku</span>
                </div>
                <p className={`text-sm mt-3 leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                  Mengidentifikasi kendala ketersediaan bahan baku agar pengendalian persediaan lebih terkontrol dan efisien.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: PENGALAMAN */}
        <section id="pengalaman" className="max-w-6xl mx-auto px-5 py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C7526D] dark:text-[#E58AA0]">
              05 · Pengalaman
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2">
              Pengalaman PKL di Pabrik Gondorukem dan Terpentin
            </h2>
            <p className={`text-base max-w-4xl leading-relaxed mt-4 ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
              Melaksanakan Praktik Kerja Lapangan (PKL) di Pabrik Gondorukem dan Terpentin dengan melakukan pengujian kualitas getah pinus sebagai bahan baku produksi gondorukem, meliputi pengujian warna, titik lunak, dan kadar kotoran gondorukem, serta pengujian kadar air dan bagian yang menguap pada terpentin.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mt-10">
              <div className={`p-7 rounded-2xl border ${darkMode ? 'bg-[#1D2B23] border-[#344C3D]' : 'bg-white border-[#DCE6E0] shadow-sm'}`}>
                <h3 className="font-bold text-lg flex items-center gap-2 text-[#4F745F] dark:text-[#7EB595]">
                  <FlaskConical className="w-5 h-5" /> Pengujian Getah Pinus &amp; Gondorukem
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                  Melakukan pengujian kualitas getah pinus sebagai bahan baku produksi serta pemeriksaan mutu gondorukem, meliputi:
                </p>
                <ul className={`mt-4 space-y-3 text-sm ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#4F745F] mt-0.5 shrink-0" />
                    <span>Pengujian <strong>warna</strong> gondorukem</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#4F745F] mt-0.5 shrink-0" />
                    <span>Pengujian <strong>titik lunak</strong> gondorukem</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#4F745F] mt-0.5 shrink-0" />
                    <span>Pengujian <strong>kadar kotoran</strong> gondorukem</span>
                  </li>
                </ul>
              </div>

              <div className={`p-7 rounded-2xl border ${darkMode ? 'bg-[#251A1E] border-[#552E38]' : 'bg-[#FDF2F4] border-[#F5D0D9]'}`}>
                <h3 className="font-bold text-lg text-[#C7526D] dark:text-[#E58AA0] flex items-center gap-2">
                  <Droplets className="w-5 h-5" /> Pengujian Kualitas Terpentin
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-current opacity-90">
                  Melakukan pemeriksaan parameter mutu laboratorium pada produk terpentin hasil pengolahan, meliputi:
                </p>
                <ul className="mt-4 space-y-3 text-sm text-current opacity-90">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C7526D] dark:text-[#E58AA0] mt-0.5 shrink-0" />
                    <span>Pengujian <strong>kadar air</strong> pada terpentin</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C7526D] dark:text-[#E58AA0] mt-0.5 shrink-0" />
                    <span>Pengujian <strong>bagian yang menguap</strong> pada terpentin</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: SERTIFIKAT */}
        <section id="sertifikat" className={`py-20 border-y ${darkMode ? 'bg-[#16201A] border-[#26382E]' : 'bg-[#F3F7F4] border-[#D1DED5]'}`}>
          <div className="max-w-6xl mx-auto px-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#C7526D] dark:text-[#E58AA0]">
                  06 · Sertifikat
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2">
                  Dokumentasi Sertifikat
                </h2>
                <p className={`text-sm sm:text-base max-w-3xl leading-relaxed mt-3 ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                  Unggah dan tampilkan foto sertifikat PKL, pelatihan, maupun pencapaian akademik di sini.
                </p>
              </div>

              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#4F745F] hover:bg-[#3F5E4C] text-white shadow-sm cursor-pointer transition-all self-start sm:self-auto shrink-0">
                <ImagePlus className="w-4 h-4" /> Tambah Foto Sertifikat
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleCertificateUpload}
                />
              </label>
            </div>

            {certificates.length === 0 ? (
              <label className={`mt-8 rounded-2xl border-2 border-dashed p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${darkMode ? 'bg-[#18231D] border-[#344C3D] hover:border-[#6F9A82]' : 'bg-white border-[#C8D8CE] hover:border-[#4F745F]'}`}>
                <div className="w-14 h-14 rounded-2xl bg-[#4F745F]/15 text-[#4F745F] dark:text-[#7EB595] flex items-center justify-center mb-3">
                  <Award className="w-7 h-7" />
                </div>
                <p className="font-bold text-base">
                  Klik untuk Memasukkan Foto Sertifikat
                </p>
                <p className={`text-xs mt-1.5 max-w-md ${darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}`}>
                  Mendukung format gambar (.jpg, .png, .jpeg). Anda dapat memilih satu atau beberapa foto sertifikat sekaligus.
                </p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleCertificateUpload}
                />
              </label>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all ${darkMode ? 'bg-[#1D2B23] border-[#344C3D]' : 'bg-white border-[#DCE6E0] shadow-sm'}`}
                  >
                    <div className={`relative aspect-[4/3] group ${darkMode ? 'bg-[#121915]' : 'bg-[#F8FAF8]'}`}>
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        onClick={() => setPreviewCertificate(cert)}
                        className="w-full h-full object-contain p-2 cursor-pointer transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPreviewCertificate(cert)}
                          title="Perbesar sertifikat"
                          className="p-1.5 rounded-lg bg-black/55 text-white hover:bg-black/75 backdrop-blur-sm transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveCertificate(cert.id)}
                          title="Hapus sertifikat"
                          className="p-1.5 rounded-lg bg-rose-600/85 text-white hover:bg-rose-700 backdrop-blur-sm transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="p-4 space-y-3 border-t border-[#E2EBE5] dark:border-[#2A3B31]">
                      <input
                        type="text"
                        value={cert.title}
                        onChange={(e) => handleCertificateTitleChange(cert.id, e.target.value)}
                        placeholder="Judul sertifikat"
                        aria-label="Judul sertifikat"
                        className={`w-full px-3 py-1.5 rounded-lg text-sm font-bold border transition-colors ${darkMode ? 'bg-[#141D18] border-[#2E3F35] text-white focus:border-[#6F9A82]' : 'bg-[#FAFCFA] border-[#DCE6E0] text-[#26382E] focus:border-[#4F745F]'}`}
                      />
                      <div className="flex items-center justify-between text-xs">
                        <button
                          type="button"
                          onClick={() => setPreviewCertificate(cert)}
                          className="inline-flex items-center gap-1 font-semibold text-[#C7526D] dark:text-[#E58AA0] hover:underline"
                        >
                          <Eye className="w-3.5 h-3.5" /> Lihat Penuh
                        </button>
                        <label className="inline-flex items-center gap-1 font-semibold text-[#4F745F] dark:text-[#7EB595] hover:underline cursor-pointer">
                          <ImagePlus className="w-3.5 h-3.5" /> Ganti Foto
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleReplaceCertificate(cert.id, e)}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 7: KONTAK */}
        <section id="kontak" className="py-20">
          <div className="max-w-6xl mx-auto px-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C7526D] dark:text-[#E58AA0]">
              Hubungi Saya
            </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3">
            Mari Terhubung dan Berkolaborasi
          </h2>

          <div className="grid lg:grid-cols-12 gap-10 mt-10">
            {/* Left Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <p className={`text-base leading-relaxed ${darkMode ? 'text-[#A3B5AA]' : 'text-[#4A5D52]'}`}>
                Tertarik berdiskusi seputar sistem informasi, pengolahan data, atau ingin mengenal latar belakang saya lebih jauh? Kirim pesan lewat formulir, atau hubungi langsung melalui email resmi.
              </p>

              <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-[#18231D] border-[#2E3F35]' : 'bg-white border-[#DCE6E0] shadow-sm'}`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#4F745F]/20 text-[#4F745F] dark:text-[#6F9A82] flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#5D7266] dark:text-[#A3B5AA] font-semibold">Alamat Email</p>
                    <p className="font-bold text-sm sm:text-base break-all">sintaryn27@gmail.com</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[#E2EBE5] dark:border-[#2A3B31] flex flex-wrap gap-2.5">
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#D1DED5] dark:border-[#33463B] hover:bg-[#4F745F] hover:text-white transition-all"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedEmail ? 'Email Berhasil Tersalin!' : 'Salin Alamat Email'}
                  </button>
                  <a
                    href="mailto:sintaryn27@gmail.com"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#4F745F] text-white hover:bg-[#3F5E4C] transition-all"
                  >
                    <Send className="w-3.5 h-3.5" /> Buka Mail Client
                  </a>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <form onSubmit={handleFormSubmit} className={`p-8 rounded-2xl border space-y-4 ${darkMode ? 'bg-[#18231D] border-[#2E3F35]' : 'bg-white border-[#DCE6E0] shadow-sm'}`}>
                <h3 className="font-bold text-lg">Kirim Pesan Langsung</h3>
                
                {contactSuccess && (
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Pesan Anda disiapkan di aplikasi email default. Terima kasih!
                  </div>
                )}

                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                    Nama Lengkap
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Masukkan nama Anda"
                    className={`w-full px-4 py-2.5 rounded-xl text-sm border transition-colors ${darkMode ? 'bg-[#121915] border-[#2E3F35] text-white focus:border-[#6F9A82]' : 'bg-[#FAFCFA] border-[#D1DED5] text-zinc-900 focus:border-[#4F745F]'}`}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                    Alamat Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nama@perusahaan.com"
                    className={`w-full px-4 py-2.5 rounded-xl text-sm border transition-colors ${darkMode ? 'bg-[#121915] border-[#2E3F35] text-white focus:border-[#6F9A82]' : 'bg-[#FAFCFA] border-[#D1DED5] text-zinc-900 focus:border-[#4F745F]'}`}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                    Pesan Anda
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tuliskan pesan, tawaran kolaborasi, atau pertanyaan Anda..."
                    className={`w-full px-4 py-2.5 rounded-xl text-sm border transition-colors ${darkMode ? 'bg-[#121915] border-[#2E3F35] text-white focus:border-[#6F9A82]' : 'bg-[#FAFCFA] border-[#D1DED5] text-zinc-900 focus:border-[#4F745F]'}`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-semibold text-sm bg-[#4F745F] hover:bg-[#3F5E4C] text-white shadow-md transition-all flex items-center justify-center gap-2 transform active:scale-[0.99]"
                >
                  <Send className="w-4 h-4" /> Kirim Pesan Sekarang
                </button>
              </form>
            </div>
          </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={`border-t py-10 transition-colors ${darkMode ? 'bg-[#101712] border-[#26382E]' : 'bg-white border-[#D1DED5]'}`}>
        <div className="max-w-6xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-[#4F745F] text-white flex items-center justify-center font-bold text-[10px]">
              SD
            </span>
            <span className={darkMode ? 'text-[#A3B5AA]' : 'text-[#5D7266]'}>
              Copyright © 2026 Sinta Dwi Aryani · Program Studi Sistem Informasi
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a href="#top" className="hover:text-[#4F745F] transition-colors">Kembali ke Atas ↑</a>
            <span>•</span>
            <button onClick={handleCopyEmail} className="hover:text-[#4F745F] transition-colors">
              sintaryn27@gmail.com
            </button>
          </div>
        </div>
      </footer>

      {/* MODAL: PHOTO LIGHTBOX */}
      {photoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setPhotoModalOpen(false)}>
          <div 
            className={`max-w-lg w-full rounded-3xl overflow-hidden border p-5 shadow-2xl relative ${darkMode ? 'bg-[#18231D] border-[#2E3F35]' : 'bg-white border-[#DCE6E0]'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <div>
                <h4 className="font-bold text-base">Pas Foto Latar Biru</h4>
                <p className="text-xs text-zinc-500">Sinta Dwi Aryani · Sistem Informasi</p>
              </div>
              <button 
                onClick={() => setPhotoModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl overflow-hidden bg-[#0A327A] flex items-center justify-center aspect-[4/5] border">
              <img
                src={photoPath}
                alt="Pas Foto Latar Biru Sinta Dwi Aryani"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs">
              <span className="text-[#C7526D] font-semibold">● Pas Foto Latar Biru Resmi</span>
              <a
                href={photoPath}
                download="pas_foto_sinta_dwi_aryani.jpeg"
                className="px-3.5 py-1.5 rounded-lg bg-[#4F745F] text-white font-semibold inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" /> Unduh Pas Foto
              </a>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: PRACTICE PHOTO LIGHTBOX */}
      {previewPracticePhoto && previewPracticePhoto.imageUrl && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setPreviewPracticePhoto(null)}>
          <div
            className={`max-w-2xl w-full rounded-3xl overflow-hidden border p-5 shadow-2xl relative ${darkMode ? 'bg-[#18231D] border-[#2E3F35]' : 'bg-white border-[#DCE6E0]'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <div>
                <h4 className="font-bold text-base">{previewPracticePhoto.title}</h4>
                <p className="text-xs text-zinc-500">{previewPracticePhoto.subtitle}</p>
              </div>
              <button
                onClick={() => setPreviewPracticePhoto(null)}
                className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 rounded-2xl overflow-hidden bg-black/10 flex items-center justify-center max-h-[70vh]">
              <img
                src={previewPracticePhoto.imageUrl}
                alt={previewPracticePhoto.title}
                className="w-full h-full object-contain max-h-[70vh]"
              />
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CERTIFICATE LIGHTBOX */}
      {previewCertificate && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setPreviewCertificate(null)}>
          <div
            className={`max-w-3xl w-full rounded-3xl overflow-hidden border p-5 shadow-2xl relative ${darkMode ? 'bg-[#18231D] border-[#2E3F35]' : 'bg-white border-[#DCE6E0]'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#4F745F] dark:text-[#7EB595]" />
                <h4 className="font-bold text-base">{previewCertificate.title}</h4>
              </div>
              <button
                onClick={() => setPreviewCertificate(null)}
                className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 rounded-2xl overflow-hidden bg-black/10 flex items-center justify-center max-h-[75vh]">
              <img
                src={previewCertificate.imageUrl}
                alt={previewCertificate.title}
                className="w-full h-full object-contain max-h-[75vh]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
