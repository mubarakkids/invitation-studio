# Invitation Studio, versi pertama

## Aplikasi (tanpa langganan)
PocketBase (pocketbase.io), Caddy (caddyserver.com), DuckDNS (duckdns.org), Notepad++ atau VSCodium untuk mengedit, Inkscape untuk ilustrasi.
Tidak perlu Node.js, GitHub, atau layanan cloud.

## Susunan folder
C:\InvitationStudio\
- pocketbase.exe
- Caddyfile
- pb_migrations\1_init.js
- pb_public\index.html, admin.html, style.css

## Jalankan lokal
1. Buka PowerShell di folder itu.
2. Jalankan `jalankan.bat`, lalu masukkan email dan password admin baru.
3. .\pocketbase.exe serve
4. Buka http://127.0.0.1:8090/admin.html
5. Isi formulir, centang Terbitkan, Simpan, lalu Pratinjau.

## Publikasi
1. Buat subdomain di DuckDNS, arahkan ke IP publik Anda, pasang pembaru IP-nya.
2. Cek CGNAT: bila IP WAN di router berbeda dengan IP di situs cek IP, minta IP publik ke ISP.
3. Di router, teruskan port 80 dan 443 ke laptop. Izinkan Caddy di Firewall.
4. Ganti "namaanda.duckdns.org" di Caddyfile dan admin.html.
5. Jalankan: .\caddy.exe run --config Caddyfile  (PocketBase tetap berjalan)
6. Uji tautan dari HP memakai data seluler.

Tambahkan ?to=Nama%20Tamu di akhir tautan untuk menyapa tamu.

## Cadangan
Hentikan PocketBase, salin folder pb_data ke hard disk lain.

## Backend online gratis dengan Oracle Cloud

Rekomendasi: gunakan VM **Ampere A1** (`Always Free`) Ubuntu di Oracle Cloud dan jalankan PocketBase melalui Docker.

1. Buat akun Oracle Cloud dan tambahkan metode verifikasi sesuai permintaan Oracle.
2. Buat VM Ubuntu dengan bentuk **VM.Standard.A1.Flex**.
3. Pilih RAM dan OCPU dalam batas Always Free.
4. Pilih Ubuntu 22.04/24.04 Minimal atau Ubuntu Server.
5. Buat SSH key saat pembuatan VM. Simpan private key sebagai rahasia.
6. Setelah VM dibuat, buka port `80` dan `443` pada Oracle Security List dan firewall Ubuntu.
7. Tetapkan subdomain/backend domain ke alamat IP publik VM.
8. Salin folder proyek ke VM, ubah `deploy/.env.example` menjadi `.env`, lalu isi nama domain.
9. Jalankan `deploy/install-on-ubuntu.sh`.
10. Pastikan data `pb_data` disalin ke VM sebelum menyalakan PocketBase.

Oracle dapat menolak pembuatan VM atau akun, jadi persetujuan tidak dapat dijamin. Jangan kirim private key, password, atau credential Oracle kepada saya.
