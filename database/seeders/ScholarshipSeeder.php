<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Announcement;
use App\Models\User;

class ScholarshipSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get admin user
        $admin = User::where('email', 'admin@polka.ac.id')->first();

        if (!$admin) {
            // Create default admin if not exists
            $admin = User::create([
                'name' => 'Administrator',
                'email' => 'admin@polka.ac.id',
                'password' => bcrypt('password'),
                'role' => 'admin',
            ]);
        }

        $scholarships = [
            [
                'title' => 'Beasiswa Prestasi Akademik 2025',
                'slug' => 'beasiswa-prestasi-akademik-2025',
                'content' => 'Program beasiswa untuk mahasiswa berprestasi dengan IPK minimum 3.5. Beasiswa ini mencakup potongan biaya kuliah hingga 50% dan tunjangan bulanan.

Persyaratan:
- IPK minimum 3.5
- Aktif dalam kegiatan kemahasiswaan
- Tidak menerima beasiswa dari sumber lain
- Mengikuti program pengembangan diri kampus

Keuntungan:
- Potongan biaya kuliah 50%
- Tunjangan bulanan Rp 500.000
- Program mentoring
- Sertifikat penghargaan

Pendaftaran dibuka setiap semester ganjil.',
                'priority' => 'urgent',
                'is_published' => true,
                'published_at' => now(),
                'expires_at' => now()->addMonths(6),
                'user_id' => $admin->id,
            ],
            [
                'title' => 'Beasiswa Unggulan Tahfidz Quran',
                'slug' => 'beasiswa-unggulan-tahfidz-quran',
                'content' => 'Program beasiswa khusus untuk mahasiswa yang hafal Al-Quran 30 juz. Beasiswa ini merupakan bagian dari program pengembangan karakter Islami di kampus.

Persyaratan:
- Hafal Al-Quran minimum 30 juz
- Surat keterangan dari lembaga tahfidz
- IPK minimum 3.0
- Aktif dalam kegiatan keagamaan kampus

Keuntungan:
- Beasiswa penuh (biaya kuliah 100% ditanggung)
- Tunjangan bulanan Rp 750.000
- Program tahsin dan takhrij
- Pengembangan karir di bidang dakwah

Program ini terbatas untuk 5 penerima beasiswa per tahun akademik.',
                'priority' => 'high',
                'is_published' => true,
                'published_at' => now(),
                'expires_at' => now()->addMonths(4),
                'user_id' => $admin->id,
            ],
            [
                'title' => 'Beasiswa Kemitraan Industri Teknologi',
                'slug' => 'beasiswa-kemitraan-industri-teknologi',
                'content' => 'Program beasiswa dari perusahaan mitra di bidang teknologi informasi. Beasiswa ini memberikan kesempatan magang dan pengembangan karir di perusahaan teknologi terkemuka.

Persyaratan:
- Mahasiswa program studi Teknik Informatika/Sistem Informasi
- IPK minimum 3.25
- Kemampuan programming (PHP, JavaScript, Python)
- Portofolio proyek IT

Keuntungan:
- Potongan biaya kuliah 75%
- Tunjangan bulanan Rp 1.000.000
- Program magang di perusahaan mitra
- Kesempatan kerja tetap setelah lulus
- Sertifikasi kompetensi IT

Perusahaan mitra: PT. Teknologi Nusantara, PT. Digital Solutions Indonesia, PT. Inovasi Teknologi Maju.',
                'priority' => 'high',
                'is_published' => true,
                'published_at' => now(),
                'expires_at' => now()->addMonths(3),
                'user_id' => $admin->id,
            ],
            [
                'title' => 'Beasiswa Atlet Berprestasi',
                'slug' => 'beasiswa-atlet-berprestasi',
                'content' => 'Program beasiswa untuk mahasiswa yang berprestasi di bidang olahraga. Beasiswa ini mendukung pengembangan bakat olahraga mahasiswa.

Persyaratan:
- Juara tingkat nasional/provinsi di cabang olahraga masing-masing
- Surat rekomendasi dari pelatih/organisasi olahraga
- IPK minimum 2.75
- Aktif dalam kegiatan olahraga kampus

Keuntungan:
- Potongan biaya kuliah 40%
- Tunjangan bulanan Rp 400.000
- Fasilitas olahraga kampus
- Program pelatihan intensif
- Pendampingan karir di bidang olahraga

Cabang olahraga yang didukung: Basket, Futsal, Voli, Bulutangkis, Tenis Meja, Karate, Taekwondo.',
                'priority' => 'medium',
                'is_published' => true,
                'published_at' => now(),
                'expires_at' => now()->addMonths(5),
                'user_id' => $admin->id,
            ],
            [
                'title' => 'Beasiswa Anak Guru/Dosen',
                'slug' => 'beasiswa-anak-guru-dosen',
                'content' => 'Program beasiswa khusus untuk anak guru atau dosen yang berkuliah di Politeknik Krakatau. Beasiswa ini merupakan wujud penghargaan kepada tenaga pendidik.

Persyaratan:
- Anak kandung dari guru/dosen aktif
- Surat keterangan dari sekolah/universitas orang tua
- IPK minimum 3.0
- Berkelakuan baik (surat keterangan dari BAAK)

Keuntungan:
- Potongan biaya kuliah 30%
- Tunjangan bulanan Rp 300.000
- Prioritas dalam kegiatan akademik
- Program bimbingan khusus

Program ini dibuka untuk anak guru/dosen dari semua jenjang pendidikan.',
                'priority' => 'low',
                'is_published' => true,
                'published_at' => now(),
                'expires_at' => now()->addMonths(12),
                'user_id' => $admin->id,
            ],
        ];

        foreach ($scholarships as $scholarship) {
            Announcement::updateOrCreate(
                ['slug' => $scholarship['slug']],
                $scholarship
            );
        }
    }
}