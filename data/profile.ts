// 'export const' membuat objek profileData bisa di-import dan dipakai di file halaman lain.
export const profileData = {
  // Properti tipe string (teks) untuk identitas utama
  name: "Hello, I'm Echaa..",
  role: "SOC Analyst • Data & AI Security Enthusiast",
  location: "Karawang, Jawa Barat",
  summary:
    "Information Systems student at Universitas Terbuka transitioning into Security Operations (SOC), backed by 7+ years of experience in high-volume data verification and operational integrity. Certified in Cybersecurity (Cisco), AI Engineer (IBM SkillsBuild) and Next-Gen AI Engineer (GoTo), I combine sharp analytical discipline with Python, NLP, and PII data masking to detect anomalies and secure intelligent systems.",

  // Nested Object (objek di dalam objek) untuk mengelompokkan tautan kontak & media sosial
  links: {
    email: "reza.rahmawati@outlook.com",
    linkedin: "https://linkedin.com/in/reza-rahmawati-echaaa",
    github: "https://github.com/dezssertsoul",
  },

  // Objek khusus untuk latar belakang pendidikan formal dan non-formal
  education: {
    institution: "Universitas Terbuka - Jakarta",
    degree: "Bachelor of Information System",
    period: "Jan 2024 - Dec 2027 (Expected)",
    gpa: "3.24/4.00",

    // Array of Strings (daftar teks) untuk menyimpan mata kuliah relevan.
    // Bentuk array memudahkan kita melakukan looping (.map) di tampilan nanti.
    relevantCoursework: [
      "Database Design",
      "Data Analysis",
      "System Architecture",
      "Management Information Systems",
      "Programming Logic",
    ],

    // Array of Objects (daftar objek) karena setiap program MSIB punya lebih dari satu detail
    // (nama program, peran, jumlah SKS, dan poin teknis unggulan).
    independentStudy: [
      {
        program: "Asah 2026 led by Dicoding supported by GoTo",
        role: "Next-Gen AI Engineer",
        credits: "16 SKS",
        highlight:
          "NLP Intent Classification & local data masking untuk melindungi PII",
      },
      {
        program: "Pijak in collaboration with IBM SkillsBuild",
        role: "AI Engineer",
        credits: "8 SKS",
        highlight:
          "Analytical Framework Designer & matriks manajemen risiko",
      },
    ],
  },
};
