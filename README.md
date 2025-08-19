# Mitra Cendekia - Platform Pembelajaran Premium

Platform pembelajaran premium dengan sistem autentikasi dan pembayaran untuk mengakses konten video dan dokumen berkualitas tinggi.

## Fitur Utama

- 🔐 **Sistem Autentikasi**: Login/Register dengan NextAuth.js
- 📚 **Dashboard Konten**: Tampilan konten dengan filter dan pencarian
- �‍💼 **Aedmin Panel**: CRUD operations untuk mengelola konten (khusus admin)
- 💳 **Sistem Pembayaran**: Integrasi payment gateway untuk akses konten premium
- 🎥 **Multi-format Content**: Support video, PDF, dan dokumen
- ✨ **Animasi Smooth**: Menggunakan Framer Motion untuk UX yang menarik
- 📱 **Responsive Design**: Optimized untuk desktop dan mobile

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Authentication**: NextAuth.js
- **Database**: PostgreSQL dengan Prisma ORM
- **Icons**: Lucide React

## Instalasi & Setup

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd mitracendekia
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Database**
   
   **Saat ini menggunakan SQLite untuk development.** Untuk migrasi ke PostgreSQL, lihat panduan lengkap di [SETUP_POSTGRESQL.md](./SETUP_POSTGRESQL.md)
   
   Untuk quick start dengan SQLite (current):
   ```bash
   # Database sudah dikonfigurasi dengan SQLite
   # Tidak perlu setup tambahan
   ```

4. **Setup environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit file `.env` dan sesuaikan DATABASE_URL dengan konfigurasi PostgreSQL Anda.

5. **Setup database schema**
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```

6. **Jalankan development server**
   ```bash
   npm run dev
   ```

   Buka [http://localhost:3000](http://localhost:3000) di browser.

## 👨‍💼 **Akun Admin Default:**

- **Email**: admin@mitracendekia.com
- **Password**: admin123

Login dengan akun ini untuk mengakses admin panel di `/admin`

## Struktur Database

### Users
- `id`: Unique identifier
- `email`: Email pengguna (unique)
- `name`: Nama lengkap
- `password`: Password terenkripsi
- `role`: Role pengguna (USER, ADMIN)
- `createdAt`, `updatedAt`: Timestamps

### Content
- `id`: Unique identifier
- `title`: Judul konten
- `description`: Deskripsi konten
- `type`: Tipe konten (VIDEO, PDF, DOCUMENT)
- `price`: Harga dalam IDR
- `fileUrl`, `videoUrl`: URL akses konten
- `thumbnail`: URL thumbnail
- `createdAt`, `updatedAt`: Timestamps

### Purchase
- `id`: Unique identifier
- `userId`: Reference ke User
- `contentId`: Reference ke Content
- `amount`: Jumlah pembayaran
- `status`: Status pembayaran (PENDING, COMPLETED, FAILED)
- `paymentUrl`: URL payment gateway
- `createdAt`, `updatedAt`: Timestamps

## API Endpoints

### Authentication
- `POST /api/auth/register` - Registrasi user baru
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

### Content
- `GET /api/content` - Ambil semua konten dengan status pembelian

### Admin
- `GET /api/admin/content` - Ambil semua konten (admin only)
- `POST /api/admin/content` - Buat konten baru (admin only)
- `GET /api/admin/content/[id]` - Ambil detail konten (admin only)
- `PUT /api/admin/content/[id]` - Update konten (admin only)
- `DELETE /api/admin/content/[id]` - Hapus konten (admin only)
- `POST /api/admin/create-admin` - Buat akun admin baru

### Payment
- `POST /api/payment/create` - Buat transaksi pembayaran
- `POST /api/payment/callback` - Callback dari payment gateway
- `GET /api/payment/callback` - Handle redirect dari payment gateway

## Cara Penggunaan

1. **Registrasi/Login**
   - Kunjungi halaman utama
   - Klik "Daftar" untuk membuat akun baru
   - Atau "Masuk" jika sudah punya akun

2. **Browse Konten**
   - Setelah login, Anda akan diarahkan ke dashboard
   - Gunakan fitur search dan filter untuk mencari konten
   - Lihat preview dan harga setiap konten

3. **Pembelian Konten**
   - Klik tombol "Beli" pada konten yang diinginkan
   - Anda akan diarahkan ke payment gateway
   - Setelah pembayaran berhasil, konten dapat diakses

4. **Akses Konten**
   - Konten yang sudah dibeli akan memiliki tombol "Akses"
   - Klik untuk membuka video atau download file

5. **Admin Panel** (khusus admin)
   - Login dengan akun admin
   - Akses admin panel di `/admin`
   - Tambah, edit, atau hapus konten
   - Lihat statistik penjualan

## Kustomisasi Payment Gateway

Saat ini menggunakan mock payment URL. Untuk integrasi dengan payment gateway sesungguhnya:

1. Edit file `src/app/api/payment/create/route.ts`
2. Ganti logic pembuatan `paymentUrl` dengan API payment provider
3. Sesuaikan callback handling di `src/app/api/payment/callback/route.ts`

## Development

### Menambah Konten Baru
```bash
# Jalankan Prisma Studio untuk manage data
npx prisma studio
```

### Database Operations
```bash
# Generate Prisma client
npm run db:generate

# Push schema changes (development)
npm run db:push

# Create and apply migrations (production)
npm run db:migrate

# Open Prisma Studio
npm run db:studio

# Reset database
npm run db:reset
```

### Build untuk Production
```bash
npm run build
npm start
```

## Kontribusi

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

## Support

Jika ada pertanyaan atau butuh bantuan, silakan buat issue di repository ini.
## M
igrasi ke Supabase

Ketika sudah siap untuk migrasi ke Supabase:

1. **Buat project Supabase**
   - Kunjungi [supabase.com](https://supabase.com)
   - Buat project baru
   - Catat connection string dari Settings > Database

2. **Update environment variables**
   ```bash
   # Update DATABASE_URL di .env dengan connection string Supabase
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
   ```

3. **Jalankan migrasi**
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

4. **Deploy aplikasi**
   - Deploy ke Vercel, Netlify, atau platform lainnya
   - Set environment variables di platform deployment
   - Aplikasi siap production dengan Supabase!

## Keuntungan PostgreSQL vs SQLite

- ✅ **Scalability**: Lebih baik untuk aplikasi production
- ✅ **Concurrent Access**: Support multiple connections
- ✅ **Advanced Features**: JSON support, full-text search, etc.
- ✅ **Cloud Ready**: Mudah deploy ke Supabase, Railway, PlanetScale
- ✅ **Data Types**: Lebih banyak tipe data yang didukung
- ✅ **Performance**: Lebih cepat untuk dataset besar