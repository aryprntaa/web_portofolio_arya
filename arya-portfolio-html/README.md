# Arya Bagus Adipranata — Portfolio

Portofolio statis bertema cream editorial dengan aksen oranye & ungu, dibangun memakai HTML5, CSS3, dan JavaScript vanilla.

## Menjalankan
- Cara paling mudah: buka `index.html` di browser.
- Disarankan memakai ekstensi **Live Server** di VS Code, lalu klik kanan `index.html` → **Open with Live Server**.

## Struktur
- `index.html` — struktur dan konten website
- `style.css` — desain, animasi, dan responsive layout
- `script.js` — ikon, tahun footer, navigasi mobile, filter proyek, animasi reveal, count-up angka, scrollspy, lightbox sertifikat, dan efek interaktif
- `assets/profile.png` — foto/ilustrasi potret latar transparan di hero
- `assets/CV-Arya-Bagus-Adipranata.pdf` — CV PDF
- `assets/logo-unesa.png`, `assets/logo-man1-kediri.png` — logo kampus/sekolah di kartu Pendidikan
- `assets/favicon.svg`, `assets/favicon-32.png`, `assets/favicon.ico`, `assets/apple-touch-icon.png`, `assets/icon-512.png` — favicon & ikon berbagi ("A." oranye-hitam)

## Catatan
- Font (Anton, Plus Jakarta Sans), logo teknologi (Devicon), dan ikon (Lucide) diambil melalui CDN, jadi koneksi internet diperlukan untuk memuat aset tersebut.
- Bagian **Selected Projects** (panel ungu + mockup laptop & ponsel) serta marquee **Tech Stack** dibuat murni dengan HTML/CSS.
- **Ganti foto:** timpa `assets/profile.png` dengan foto potongan latar transparan milikmu (rasio disarankan 3:4, misal 840×1120 px). Tidak perlu mengubah kode.
- **Gambar & link proyek:** screenshot proyek sudah terpasang di `assets/` dengan nama `project-kelurahan-betet.png`, `project-warung-bu-eni.png`, `project-jelajah-in.png`, `project-deteksi-cacat.png`, `project-klasifikasi-akademik.png`, dan `project-portofolio.png`. Link repository GitHub sudah ditambahkan pada tiap kartu Proyek Pilihan.
  - **Selected Projects** (panel ungu): 3 screenshot ditampilkan dalam mockup **laptop landscape** (`16:10`) memakai `<img class="app-screen-img">` dengan gambar `assets/project-*.png`.
  - **Proyek Pilihan** (kartu proyek): memakai `<img class="project-img">` di dalam `<a class="project-visual-link">` — gambar bisa diklik untuk langsung membuka repository GitHub proyek terkait.
  - **Pelatihan & sertifikasi**: tiap baris adalah tombol (`button.cert-row[data-cert]`). Saat diklik, gambar sertifikat tampil di lightbox. Cukup simpan gambar dengan nama `assets/cert-01.png` … `assets/cert-10.png` (sesuai nomor baris) — tidak perlu mengubah kode. Jika gambar belum ada, lightbox menampilkan pesan bahwa gambar belum tersedia.
- **Also Me:** baris chip di bawah kartu keahlian otomatis memakai 5 kolom sejajar (selebar grid kartu di atasnya) pada desktop, dan wrap rapi di layar kecil. Tiap chip bisa diklik (toggle aktif) dengan efek hover/animasi ringan.
- **Responsif:** layout sudah dioptimalkan untuk mobile (≤440px, ≤640px, ≤760px), tablet (≤920px, ≤1040px), dan desktop. Di mobile, 3 laptop Selected Projects tersusun vertikal dan kartu proyek menjadi 1 kolom.
- Animasi (hero masuk, marquee berjalan, floating phones, tilt kartu, count-up, dll.) otomatis nonaktif bila pengguna mengaktifkan `prefers-reduced-motion`.

Konten profil, pendidikan, IPK, pengalaman, sertifikasi, skill, dan proyek disusun berdasarkan CV. Tautan repository tiap proyek sudah ditambahkan sesuai URL GitHub yang diberikan.
