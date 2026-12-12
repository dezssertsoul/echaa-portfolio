// "use client" wajib ditulis di baris pertama jika halaman menggunakan interaksi browser
// seperti useState (menyimpan data sementara) dan useEffect (efek otomatis/animasi).
"use client";

import { useState, useEffect } from "react";
// Mengimpor data teks profil, pengalaman, proyek, dan sertifikasi dari folder data/
import { profileData } from "../data/profile";
import { experienceData, skillsAndCerts } from "../data/experience";
import { projectsData } from "../data/projectsData";

export default function Home() {
  // =========================================================================
  // BAGIAN 0: LOGIKA & STATE (OTAK DI BALIK LAYAR SEBELUM TAMPILAN DIRENDER)
  // =========================================================================

  // 0A. State untuk menyimpan tab kategori skill yang sedang aktif diklik ("All", dll.)
  const [selectedFilter, setSelectedFilter] = useState("All");

  // 0B. State & logika untuk efek mesin tik berulang (infinite typewriter) di Hero Section
  const fullCommand = '> whoami --status="ready_for_soc"';
  const [typedCommand, setTypedCommand] = useState("");

  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const handleTyping = () => {
      if (!isDeleting) {
        // Fase mengetik huruf satu per satu dari kiri ke kanan
        setTypedCommand(fullCommand.slice(0, index));
        if (index < fullCommand.length) {
          index++;
          timeoutId = setTimeout(handleTyping, 65); // Kecepatan ketik (65ms per huruf)
        } else {
          // Jeda 2 detik setelah selesai mengetik sebelum mulai menghapus
          isDeleting = true;
          timeoutId = setTimeout(handleTyping, 2000);
        }
      } else {
        // Fase menghapus huruf satu per satu dari kanan ke kiri
        setTypedCommand(fullCommand.slice(0, index));
        if (index > 0) {
          index--;
          timeoutId = setTimeout(handleTyping, 30); // Kecepatan hapus lebih cepat (30ms)
        } else {
          // Jeda 0.5 detik sebelum mulai mengetik ulang dari awal
          isDeleting = false;
          timeoutId = setTimeout(handleTyping, 500);
        }
      }
    };

    timeoutId = setTimeout(handleTyping, 100);
    // Cleanup: membersihkan timer saat halaman ditutup agar tidak membebani memori browser
    return () => clearTimeout(timeoutId);
  }, []);

  // 0C. State & pelacak koordinat kursor (X, Y) untuk efek cahaya blur di seluruh halaman
  const [mousePos, setMousePos] = useState({ x: 300, y: 200 });

  useEffect(() => {
    const handleWindowMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleWindowMouseMove);
    return () => window.removeEventListener("mousemove", handleWindowMouseMove);
  }, []);

  // 0D. Fungsi navigasi halus (smooth scroll) saat tombol menu di Navbar/Hero diklik
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // 0E. Daftar skill teknis yang dikelompokkan ke dalam 3 pilar utama SOC & AI Security
  const categorizedSkills = [
    // Pilar 1: Security & Governance
    { name: "PII Data Masking & Privacy", category: "Security & Governance" },
    { name: "Risk Management Matrices", category: "Security & Governance" },
    { name: "Data Integrity & Verification", category: "Security & Governance" },
    { name: "SOP Compliance & ND6 System", category: "Security & Governance" },

    // Pilar 2: AI & Automation
    { name: "Python", category: "AI & Automation" },
    { name: "NLP & Intent Classification", category: "AI & Automation" },
    { name: "REST API (FastAPI / Flask)", category: "AI & Automation" },
    { name: "Scikit-Learn & TensorFlow", category: "AI & Automation" },

    // Pilar 3: Data & Dev Tools
    { name: "Advanced Excel (Pivot, XLOOKUP)", category: "Data & Dev Tools" },
    { name: "RStudio", category: "Data & Dev Tools" },
    { name: "Git & GitHub", category: "Data & Dev Tools" },
    { name: "Streamlit & OpenAPI / Swagger", category: "Data & Dev Tools" },
  ];

  // Menyaring skill berdasarkan tombol kategori yang sedang dipilih user
  const filteredSkills =
    selectedFilter === "All"
      ? categorizedSkills
      : categorizedSkills.filter((item) => item.category === selectedFilter);

  // 0F. Variabel class Tailwind yang dipakai berulang agar kode JSX lebih bersih (DRY principle)
  const bounceCardClass =
    "transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:scale-[1.01] hover:border-cyan-400/60 hover:shadow-[0_10px_28px_-5px_rgba(34,211,238,0.25)]";

  const bounceBadgeClass =
    "transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:scale-105 cursor-default";

  // =========================================================================
  // MULAI TAMPILAN VISUAL WEBSITE (DARI ATAS KE BAWAH)
  // =========================================================================
  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-100 font-sans">
      
      {/* ------------------------------------------------------------------- */}
      {/* LAPISAN VISUAL 0: EFEK BACKGROUND & CAHAYA KURSOR (FIXED DI LAYAR)  */}
      {/* ------------------------------------------------------------------- */}
      {/* Cahaya blur mengikuti kursor. 'pointer-events-none' wajib ada agar klik tetap tembus ke tombol */}
      <div
        className="pointer-events-none fixed inset-0 z-40"
        style={{
          background: `radial-gradient(550px circle at ${mousePos.x}px ${mousePos.y}px, rgba(34, 211, 238, 0.18), rgba(232, 121, 249, 0.10) 40%, transparent 75%)`,
        }}
      />

      {/* Latar belakang antariksa cyberpunk + lengkungan planet bumi di bagian bawah */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-cyber-grid opacity-95" />
        <div className="absolute -top-20 -left-20 w-[450px] h-[450px] bg-cyan-500/25 rounded-full blur-3xl animate-radar-glow" />
        <div
          className="absolute top-1/3 -right-24 w-[450px] h-[450px] bg-fuchsia-500/25 rounded-full blur-3xl animate-radar-glow"
          style={{ animationDelay: "4s" }}
        />

        {/* Lengkungan Planet Bumi dari Orbit Luar Angkasa */}
        <div className="absolute -bottom-[540px] sm:-bottom-[620px] left-1/2 -translate-x-1/2 w-[900px] sm:w-[1250px] h-[900px] sm:h-[1250px]">
          <div className="absolute -inset-10 rounded-full border border-dashed border-cyan-400/25 animate-orbit-slow" />
          <div className="absolute -inset-20 rounded-full border border-fuchsia-400/15" />

          <div
            className="w-full h-full rounded-full border-t-2 border-cyan-300/80 shadow-[0_-25px_90px_rgba(34,211,238,0.45),0_-5px_30px_rgba(232,121,249,0.35),inset_0_30px_80px_rgba(34,211,238,0.35)]"
            style={{
              background:
                "radial-gradient(circle at 50% 12%, #0e7490 0%, #1e1b4b 35%, #090d16 68%, #020617 100%)",
            }}
          >
            <div
              className="w-full h-full rounded-full opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(34,211,238,0.6) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* BLOK 1 (PALING ATAS): FIXED TOP NAVBAR (MENU NAVIGASI MELAYANG)     */}
      {/* ------------------------------------------------------------------- */}
      {/* 'fixed top-0 z-50' membuat navbar selalu menempel di atas saat halaman di-scroll */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 px-6 py-3.5">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-between items-center gap-4">
          {/* Logo / Identitas Kiri */}
          <button
            onClick={() => scrollToSection("top")}
            className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 font-mono font-bold text-sm hover:opacity-80 transition cursor-pointer"
          >
            &gt; E c h a a
          </button>

          {/* Menu Navigasi Kanan */}
          <div className="flex flex-wrap gap-2 sm:gap-4 text-xs font-mono">
            <button
              onClick={() => scrollToSection("experience")}
              className="px-2.5 py-1 text-slate-300 hover:text-cyan-400 transition cursor-pointer"
            >
              ./experience
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="px-2.5 py-1 text-slate-300 hover:text-fuchsia-400 transition cursor-pointer"
            >
              ./projects
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="px-2.5 py-1 text-slate-300 hover:text-cyan-400 transition cursor-pointer"
            >
              ./skills
            </button>
            <button
              onClick={() => scrollToSection("education")}
              className="px-2.5 py-1 text-slate-300 hover:text-fuchsia-400 transition cursor-pointer"
            >
              ./education
            </button>
          </div>
        </div>
      </nav>

      {/* =================================================================== */}
      {/* WADAH UTAMA KONTEN (DIBATASI LEBAR MAKSIMAL max-w-4xl AGAR RAPI)     */}
      {/* =================================================================== */}
      <div id="top" className="relative z-10 max-w-4xl mx-auto px-6 pt-24 pb-12 space-y-16">
        
        {/* ----------------------------------------------------------------- */}
        {/* BLOK 2: HERO SECTION (PROFIL UTAMA, LOKASI, ABOUT ME & KONTAK)    */}
        {/* ----------------------------------------------------------------- */}
        <section
          className={`relative overflow-hidden border border-cyan-500/30 bg-slate-900/75 backdrop-blur-sm p-8 sm:p-10 rounded-xl shadow-lg ${bounceCardClass}`}
        >
          <div className="relative z-10">
            {/* 2A. Baris Terminal Status dengan Animasi Typewriter */}
            <div className="flex items-center gap-2.5 text-cyan-400 font-mono text-sm mb-3 min-h-[24px]">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-fuchsia-500"></span>
              </span>
              <span>
                {typedCommand}
                <span className="inline-block w-2 h-4 ml-1 align-middle bg-fuchsia-400 animate-cursor-blink" />
              </span>
            </div>

            {/* 2B. Nama Utama dengan Animasi Melayang & Kilau Berjalan (dari globals.css) */}
            <h1 className="text-4xl sm:text-5xl font-bold mb-2">
              <span className="animate-space-float drop-shadow-[0_0_18px_rgba(34,211,238,0.25)] cursor-default">
                {profileData.name}
              </span>
            </h1>

            {/* 2C. Role Branding (Terpisah dari Lokasi) */}
            <p className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 text-lg font-bold mb-1.5">
              {profileData.role}
            </p>

            {/* 2D. Lokasi dengan Ikon Pin */}
            <p className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-5">
              <svg
                className="w-3.5 h-3.5 text-fuchsia-400 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>{profileData.location}</span>
            </p>

            {/* 2E. Ringkasan "About Me" */}
            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              {profileData.summary}
            </p>

            {/* 2F. Tombol Navigasi Cepat ke Bagian Bawah Halaman */}
            <div className="mb-6">
              <p className="text-xs font-mono text-slate-400 mb-3">
                &gt; Explore Portfolio Sections:
              </p>
              <div className="flex flex-wrap gap-3 text-sm">
                {[
                  { id: "experience", label: "Experience ↓" },
                  { id: "projects", label: "Projects ↓" },
                  { id: "skills", label: "Skills & Certs ↓" },
                  { id: "education", label: "Education ↓" },
                ].map((nav) => (
                  <button
                    key={nav.id}
                    onClick={() => scrollToSection(nav.id)}
                    className="btn-cyber-hover px-4 py-2 rounded font-medium cursor-pointer"
                  >
                    {nav.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2G. Baris Ikon Kontak (Email, LinkedIn, GitHub) */}
            <div className="border-t border-slate-800 pt-5 flex items-center gap-3.5 text-xs text-slate-400">
              <span className="font-mono">Connect:</span>

              <a
                href={`mailto:${profileData.links.email}`}
                title={`Email: ${profileData.links.email}`}
                aria-label="Email"
                className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/80 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/15 hover:shadow-[0_0_15px_rgba(34,211,238,0.35)] hover:-translate-y-1 transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>

              <a
                href={profileData.links.linkedin}
                target="_blank"
                rel="noreferrer"
                title="LinkedIn Profile"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/80 text-fuchsia-400 hover:border-fuchsia-400 hover:bg-fuchsia-500/15 hover:shadow-[0_0_15px_rgba(232,121,249,0.35)] hover:-translate-y-1 transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href={profileData.links.github}
                target="_blank"
                rel="noreferrer"
                title="GitHub Profile"
                aria-label="GitHub"
                className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/80 text-slate-200 hover:border-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/15 hover:shadow-[0_0_15px_rgba(34,211,238,0.35)] hover:-translate-y-1 transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------------- */}
        {/* BLOK 3: EXPERIENCE (PENGALAMAN KERJA, MAGANG/MSIB & ORGANISASI)    */}
        {/* ----------------------------------------------------------------- */}
        <section id="experience" className="scroll-mt-24 border border-slate-800 bg-slate-900/60 backdrop-blur-sm p-8 rounded-xl">
          <h2 className="text-xl font-bold text-cyan-400 mb-6">
            # Work &amp; Organizational Experience
          </h2>

          {/* .map() melakukan perulangan untuk menampilkan semua item dari experienceData */}
          <div className="space-y-6">
            {experienceData.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className={`bg-slate-950/75 border border-slate-800 p-6 rounded-lg ${bounceCardClass}`}
              >
                {/* Baris Judul Jabatan & Periode Waktu */}
                <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                  <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                  <span className="text-xs font-mono text-fuchsia-400">{exp.period}</span>
                </div>

                {/* Baris Nama Perusahaan + Pembatas + Badge Tipe Pekerjaan (Remote / Kota) */}
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400 mb-4">
                  <span className="font-medium text-slate-300">{exp.company}</span>
                  <span className="text-slate-600">|</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono bg-slate-900/90 border border-slate-700/80 text-cyan-300 px-2.5 py-0.5 rounded-md">
                    {/* Logika kondisional: jika 'Remote' pakai ikon globe, jika kota pakai ikon pin */}
                    {exp.type.toLowerCase().includes("remote") ? (
                      <svg className="w-3.5 h-3.5 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    ) : (
                      <svg className="w-3.5 h-3.5 text-fuchsia-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                    <span>{exp.type}</span>
                  </span>
                </div>

                {/* Deskripsi Pekerjaan (Paragraf bersih tanpa bullet point) */}
                <div className="space-y-2 text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                  {exp.highlights?.map((point, index) => (
                    <p key={index}>{point}</p>
                  ))}
                </div>

                {/* Badge Skill yang Digunakan pada Pengalaman Tersebut */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 px-2.5 py-0.5 rounded ${bounceBadgeClass}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ----------------------------------------------------------------- */}
        {/* BLOK 4: TECHNICAL PROJECTS (2 KOLOM: DESKRIPSI KIRI & VISUAL KANAN) */}
        {/* ----------------------------------------------------------------- */}
        <section id="projects" className="scroll-mt-24 border border-slate-800 bg-slate-900/60 backdrop-blur-sm p-8 rounded-xl">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-fuchsia-400 mb-2">
              # Technical Projects
            </h2>
          </div>

          <div className="space-y-8">
            {projectsData.map((project) => (
              // 'grid-cols-1 lg:grid-cols-2' membuat 1 kolom di HP, dan 2 kolom sejajar di layar laptop
              <div
                key={project.id}
                className={`bg-slate-950/80 border border-slate-800 p-6 sm:p-7 rounded-xl grid grid-cols-1 lg:grid-cols-2 gap-6 items-center ${bounceCardClass}`}
              >
                {/* 4A. KOLOM KIRI: DESKRIPSI & POIN TEKNIS PROYEK */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono text-cyan-400 font-semibold">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5 text-xs text-slate-400">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-fuchsia-400 mt-0.5">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`text-[11px] font-mono bg-slate-900 text-fuchsia-300 border border-fuchsia-500/30 px-2.5 py-0.5 rounded ${bounceBadgeClass}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 4B. KOLOM KANAN: JENDELA TERMINAL SIMULASI OUTPUT PROYEK */}
                <div className="bg-slate-900 border border-slate-700/80 rounded-lg overflow-hidden shadow-inner">
                  {/* Header Jendela ala macOS Terminal */}
                  <div className="bg-slate-800/90 px-3.5 py-2 border-b border-slate-700 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400/80"></span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 truncate max-w-[220px]">
                      {project.visualTitle}
                    </span>
                  </div>

                  {/* Isi Visual Output sesuai masing-masing visualType */}
                  <div className="p-4 font-mono text-xs space-y-3 min-h-[210px] flex flex-col justify-center bg-slate-950/90">
                    {/* Visual Proyek 1: Kos Babalebay (Intent Classification & Local PII Masking) */}
                    {project.visualType === "masking" && (
                      <>
                        <div className="p-2.5 rounded bg-slate-900 border border-slate-700/80 text-slate-300">
                          <p className="text-[10px] uppercase text-cyan-400 mb-1">1. Owner Query (Intent Classifier):</p>
                          <p>&quot;Apakah kamar 04 atas nama Budi sudah lunas bulan ini?&quot;</p>
                          <p className="mt-1 text-fuchsia-300 font-semibold">
                            Intent: check_payment_status (macro-F1: 0.86)
                          </p>
                        </div>
                        <div className="text-center text-cyan-400 text-[11px]">↓ Smart Draft Local PII Masking ↓</div>
                        <div className="p-2.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                          <p className="text-[10px] uppercase text-cyan-400 mb-1">2. Sanitized Payload to GenAI API:</p>
                          <p>&quot;Halo [NAMA_PENGHUNI], pengingat tagihan sewa [KAMAR] sebesar [NOMINAL] jatuh tempo hari ini.&quot;</p>
                        </div>
                      </>
                    )}

                    {/* Visual Proyek 2: FURAP-AI (CNN Image Recognition & Content-Based Filtering) */}
                    {project.visualType === "risk" && (
                      <div className="space-y-2.5">
                        <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                          <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1">
                            <span>CNN IMAGE RECOGNITION (UPLOAD / CAMERA)</span>
                            <span className="text-cyan-400">H5 Model</span>
                          </div>
                          <p className="text-white font-semibold">
                            Detected: <span className="text-fuchsia-300">Kawah Putih, Bandung</span> (94.2%)
                          </p>
                        </div>

                        <div className="p-2.5 rounded bg-cyan-500/10 border border-cyan-500/30 space-y-1.5">
                          <p className="text-[10px] uppercase text-cyan-400">
                            Content-Based Filtering (TF-IDF + Cosine + KNN):
                          </p>
                          <div className="flex justify-between text-slate-200">
                            <span>• Ranca Upas (Nature • Budget Match)</span>
                            <span className="text-fuchsia-300">Sim: 0.91</span>
                          </div>
                          <div className="flex justify-between text-slate-200">
                            <span>• Situ Patenggang (Lake • +12 km)</span>
                            <span className="text-fuchsia-300">Sim: 0.87</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Visual Proyek 3: Recyclable Packaging Sorting (Computer Vision) */}
                    {project.visualType === "vision" && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-slate-300">
                          <span>Input Frame: <span className="text-white">bottle_pet_019.jpg</span></span>
                          <span className="text-cyan-400">224x224px</span>
                        </div>
                        <div className="space-y-2">
                          <div>
                            <div className="flex justify-between text-[11px] mb-1">
                              <span className="text-cyan-300">PET Plastic (Recyclable)</span>
                              <span className="text-fuchsia-400">96.8%</span>
                            </div>
                            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                              <div className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 h-full w-[96.8%]"></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-[11px] mb-1">
                              <span className="text-slate-400">Cardboard / Paper</span>
                              <span className="text-slate-400">2.4%</span>
                            </div>
                            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                              <div className="bg-slate-600 h-full w-[4%]"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Visual Proyek 4: Generative AI Image Generator */}
                    {project.visualType === "genai" && (
                      <div className="space-y-2.5">
                        <div className="bg-slate-900 border border-slate-800 p-2.5 rounded">
                          <span className="text-[10px] text-slate-400 block mb-1">PIPELINE: SD-v1.5 + INPAINTING (FP16)</span>
                          <span className="text-fuchsia-300">&quot;2D digital art astronaut on lunar surface, Earth in sky&quot;</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                          <div className="bg-slate-900 p-2 rounded border border-slate-800">
                            <span className="text-slate-400 block">Scheduler</span>
                            <span className="text-white font-bold">Euler A</span>
                          </div>
                          <div className="bg-slate-900 p-2 rounded border border-slate-800">
                            <span className="text-slate-400 block">Precision</span>
                            <span className="text-white font-bold">CUDA FP16</span>
                          </div>
                          <div className="bg-slate-900 p-2 rounded border border-slate-800">
                            <span className="text-slate-400 block">VRAM</span>
                            <span className="text-cyan-400 font-bold">FLUSHED</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ----------------------------------------------------------------- */}
        {/* BLOK 5: SKILLS & CERTIFICATIONS (2 KOLOM SEJAJAR)                 */}
        {/* ----------------------------------------------------------------- */}
        <section id="skills" className="scroll-mt-24 grid md:grid-cols-2 gap-6">
          {/* 5A. KOLOM KIRI: SERTIFIKASI */}
          <div className="border border-slate-800 bg-slate-900/60 backdrop-blur-sm p-6 rounded-xl">
            <h2 className="text-lg font-bold text-cyan-400 mb-4">
              # Certifications
            </h2>
            <div className="space-y-3">
              {skillsAndCerts.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className={`bg-slate-950/75 border border-slate-800 p-3.5 rounded-lg ${bounceCardClass}`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-sm font-bold text-white">{cert.title}</h3>
                    <span className="text-[11px] font-mono bg-fuchsia-500/15 text-fuchsia-300 px-2 py-0.5 rounded shrink-0">
                      {cert.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5B. KOLOM KANAN: TECHNICAL ARSENAL DENGAN FILTER INTERAKTIF */}
          <div className="border border-slate-800 bg-slate-900/60 backdrop-blur-sm p-6 rounded-xl">
            <h2 className="text-lg font-bold text-fuchsia-400 mb-3">
              # Technical Arsenal
            </h2>

            {/* Tombol Filter Kategori Skill */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {["All", "Security & Governance", "AI & Automation", "Data & Dev Tools"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedFilter(cat)}
                  className={`text-[11px] font-mono px-2.5 py-1 rounded transition-all duration-200 active:scale-90 cursor-pointer ${
                    selectedFilter === cat
                      ? "bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(34,211,238,0.4)]"
                      : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Daftar Badge Skill yang Sudah Difilter */}
            <div className="flex flex-wrap gap-2">
              {filteredSkills.map((skill) => (
                <span
                  key={skill.name}
                  className={`text-xs font-mono bg-slate-950/85 text-slate-200 border border-slate-700 hover:border-cyan-400 hover:text-cyan-300 px-3 py-1.5 rounded-md ${bounceBadgeClass}`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------------- */}
        {/* BLOK 6 (PALING BAWAH): EDUCATION & ACADEMIC RECOGNITION            */}
        {/* ----------------------------------------------------------------- */}
        <section id="education" className="scroll-mt-24 border border-slate-800 bg-slate-900/60 backdrop-blur-sm p-8 rounded-xl">
          <h2 className="text-xl font-bold text-cyan-400 mb-6">
            # Education &amp; Academic Recognition
          </h2>

          {/* 6A. Informasi Universitas Terbuka & Mata Kuliah Relevan */}
          <div className="mb-6">
            <div className="flex flex-wrap justify-between items-baseline gap-2">
              <h3 className="text-lg font-bold text-white">
                {profileData.education.institution}
              </h3>
              <span className="text-xs font-mono text-fuchsia-300 bg-fuchsia-500/15 px-3 py-1 rounded-full">
                GPA: {profileData.education.gpa}
              </span>
            </div>
            <p className="text-slate-300 text-sm mt-1">
              {profileData.education.degree} ({profileData.education.period})
            </p>
            <div className="mt-4">
              <p className="text-xs text-slate-400 mb-2">Relevant Coursework:</p>
              <div className="flex flex-wrap gap-2">
                {profileData.education.relevantCoursework.map((course) => (
                  <span
                    key={course}
                    className={`text-xs font-mono bg-slate-800 text-slate-200 px-3 py-1 rounded border border-slate-700 hover:border-fuchsia-400/50 ${bounceBadgeClass}`}
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 6B. Rekognisi Studi Independen Bersertifikat (MSIB) */}
          <div className="border-t border-slate-800 pt-6 space-y-4">
            <p className="text-xs text-slate-400">
              National Certified Independent Study (MSIB):
            </p>
            {profileData.education.independentStudy.map((item) => (
              <div
                key={item.program}
                className={`bg-slate-950/75 border border-slate-800 p-4 rounded-lg ${bounceCardClass}`}
              >
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-white text-sm">{item.program}</h4>
                  <span className="text-xs font-mono text-cyan-400 font-semibold">
                    {item.credits}
                  </span>
                </div>
                <p className="text-xs text-fuchsia-300 mb-1">{item.role}</p>
                <p className="text-xs text-slate-400">{item.highlight}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}