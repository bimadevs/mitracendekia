# Setup PostgreSQL untuk Mitra Cendekia

Saat ini aplikasi menggunakan SQLite untuk development. Berikut panduan untuk migrasi ke PostgreSQL:

## Opsi 1: Docker (Recommended)

### 1. Install Docker
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install docker.io docker-compose
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER

# Logout dan login kembali setelah menambah user ke group docker
```

### 2. Jalankan PostgreSQL dengan Docker
```bash
# Buat dan jalankan container PostgreSQL
docker run --name postgres-mitracendekia \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=mitracendekia \
  -p 5432:5432 \
  -d postgres:15

# Cek apakah container berjalan
docker ps
```

### 3. Update Konfigurasi
```bash
# Edit .env file
DATABASE_URL="postgresql://postgres:password@localhost:5432/mitracendekia"
```

### 4. Update Schema dan Migrasi
```bash
# Update schema.prisma
# Ubah provider dari "sqlite" ke "postgresql"

# Generate dan push schema
npm run db:generate
npm run db:push
npm run db:seed
```

## Opsi 2: Install PostgreSQL Langsung

### Ubuntu/Debian
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Setup user dan database
sudo -u postgres psql
```

Di dalam psql:
```sql
CREATE USER mitracendekia WITH PASSWORD 'password';
CREATE DATABASE mitracendekia OWNER mitracendekia;
GRANT ALL PRIVILEGES ON DATABASE mitracendekia TO mitracendekia;
\q
```

### macOS
```bash
# Install dengan Homebrew
brew install postgresql
brew services start postgresql

# Buat database
createdb mitracendekia
```

### 3. Update .env
```bash
DATABASE_URL="postgresql://mitracendekia:password@localhost:5432/mitracendekia"
# atau untuk macOS tanpa password:
# DATABASE_URL="postgresql://$(whoami)@localhost:5432/mitracendekia"
```

## Opsi 3: Supabase (Cloud)

### 1. Buat Project Supabase
- Kunjungi [supabase.com](https://supabase.com)
- Buat project baru
- Catat connection string dari Settings > Database

### 2. Update .env
```bash
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
```

## Migrasi dari SQLite ke PostgreSQL

### 1. Backup data SQLite (opsional)
```bash
# Export data dari SQLite
npx prisma studio
# Manual export data yang penting
```

### 2. Update konfigurasi
```bash
# Update prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

# Update .env dengan PostgreSQL connection string
```

### 3. Generate dan migrasi
```bash
npm run db:generate
npm run db:push
npm run db:seed
```

## Troubleshooting

### Error: role "username" does not exist
```bash
# Buat user PostgreSQL
sudo -u postgres createuser --interactive
# Pilih nama user dan berikan privileges
```

### Error: database "dbname" does not exist
```bash
# Buat database
sudo -u postgres createdb mitracendekia
# atau
createdb mitracendekia
```

### Error: password authentication failed
```bash
# Reset password PostgreSQL
sudo -u postgres psql
ALTER USER postgres PASSWORD 'newpassword';
\q
```

### Connection refused
```bash
# Cek status PostgreSQL
sudo systemctl status postgresql

# Start jika tidak berjalan
sudo systemctl start postgresql
```

## Verifikasi Setup

### Test koneksi database
```bash
# Test dengan psql
psql -h localhost -U postgres -d mitracendekia

# Test dengan aplikasi
npm run dev
# Coba register user baru di http://localhost:3000/auth/signup
```

### Cek data dengan Prisma Studio
```bash
npm run db:studio
# Buka http://localhost:5555
```

## Keuntungan PostgreSQL

- ✅ **Production Ready**: Lebih stabil untuk aplikasi production
- ✅ **Scalability**: Handle lebih banyak concurrent users
- ✅ **Advanced Features**: JSON support, full-text search, etc.
- ✅ **Cloud Integration**: Mudah deploy ke Supabase, Railway, dll
- ✅ **Data Integrity**: Better constraint dan validation support
- ✅ **Performance**: Lebih cepat untuk dataset besar

## Rekomendasi

Untuk development lokal, gunakan **Docker** (Opsi 1) karena:
- Setup paling mudah dan konsisten
- Tidak mengubah sistem host
- Mudah di-reset jika ada masalah
- Sama dengan environment production

Untuk production, gunakan **Supabase** (Opsi 3) karena:
- Managed service, tidak perlu maintenance
- Built-in authentication dan real-time features
- Generous free tier
- Easy scaling