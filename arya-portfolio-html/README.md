# Arya Bagus Adipranata — Portfolio

Portofolio statis bertema cream editorial dengan aksen oranye & ungu, dibangun memakai HTML5, CSS3, dan JavaScript vanilla.

## Menjalankan
- Cara paling mudah: buka `index.html` di browser.
- Disarankan memakai ekstensi **Live Server** di VS Code, lalu klik kanan `index.html` → **Open with Live Server**.

## Struktur
- `index.html` — struktur dan konten website
- `style.css` — desain, animasi, dan responsive layout
- `script.js` — ikon, tahun footer, navigasi mobile, filter proyek, animasi reveal, count-up angka, scrollspy, dan efek interaktif
- `assets/profile.png` — foto/ilustrasi potret latar transparan di hero
- `assets/CV-Arya-Bagus-Adipranata.pdf` — CV PDF

## Catatan
- Font (Anton, Plus Jakarta Sans), logo teknologi (Devicon), dan ikon (Lucide) diambil melalui CDN, jadi koneksi internet diperlukan untuk memuat aset tersebut.
- Bagian **Selected Projects** (panel ungu + mockup layar & ponsel) serta marquee **Tech Stack** dibuat murni dengan HTML/CSS.
- **Ganti foto:** timpa `assets/profile.png` dengan foto potongan latar transparan milikmu (rasio disarankan 3:4, misal 840×1120 px). Tidak perlu mengubah kode.
- **Menambahkan gambar & link nanti:** semua slot sudah disiapkan dalam bentuk komentar di `index.html`. Taruh file gambar di folder `assets/`, lalu hapus tanda komentar `<!-- -->` pada baris yang sesuai:
  - **Selected Projects** (panel ungu): `assets/project-kelurahan-betet.png`, `assets/project-jelajah-in.png`, `assets/project-warung-bu-eni.png` → aktifkan `<img class="app-screen-img">` (gambar akan menutupi mockup CSS).
  - **Proyek Pilihan** (kartu proyek): `assets/project-*.png` → aktifkan `<img class="project-img">`, dan isi URL pada `<div class="project-links">` untuk repository/demo.
  - **Pelatihan & sertifikasi**: `assets/cert-01.png` … `assets/cert-08.png` → aktifkan `<img class="cert-thumb">`. Tanpa gambar, tata letak baris tetap rapi.
- Animasi (hero masuk, marquee berjalan, floating phones, tilt kartu, count-up, dll.) otomatis nonaktif bila pengguna mengaktifkan `prefers-reduced-motion`.

Konten profil, pendidikan, IPK, pengalaman, sertifikasi, skill, dan proyek disusun berdasarkan CV. Tautan demo/repository tiap proyek belum ditambahkan karena tidak tercantum pada CV.
