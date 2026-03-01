<?php

namespace Database\Seeders;

use App\Models\News;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class NewsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $user = User::first();

        if (!$user) {
            $user = User::create([
                'name' => 'Admin',
                'email' => 'admin@polka.ac.id',
                'password' => bcrypt('password'),
                'role' => 'admin',
            ]);
        }

        News::updateOrCreate(
            ['slug' => 'selamat-datang-politeknik-krakatau'],
            [
                'title' => 'Selamat Datang di Politeknik Krakatau',
                'excerpt' => 'Politeknik Krakatau hadir sebagai institusi pendidikan tinggi vokasi yang berkomitmen menghasilkan lulusan berkualitas.',
                'content' => '<p>Selamat datang di website resmi Politeknik Krakatau. Kami berkomitmen untuk memberikan pendidikan vokasi berkualitas tinggi yang dapat mempersiapkan mahasiswa menghadapi tantangan dunia kerja.</p><p>Dengan kurikulum yang terus diperbaharui dan fasilitas modern, kami siap mencetak generasi muda yang kompeten dan siap berkontribusi untuk pembangunan bangsa.</p>',
                'image' => 'https://picsum.photos/400/300?random=1',
                'is_published' => true,
                'published_at' => now(),
                'user_id' => $user->id,
            ]
        );

        News::updateOrCreate(
            ['slug' => 'workshop-digital-marketing-2024'],
            [
                'title' => 'Workshop Digital Marketing 2024',
                'excerpt' => 'Pelatihan intensif keterampilan digital marketing untuk mahasiswa Teknik Informatika dan Sistem Informasi.',
                'content' => '<p>Workshop Digital Marketing 2024 diselenggarakan untuk memberikan pemahaman mendalam tentang strategi pemasaran digital modern.</p><p>Peserta akan belajar tentang SEO, SEM, Social Media Marketing, dan analitik digital yang sangat dibutuhkan di era digital saat ini.</p>',
                'image' => 'https://picsum.photos/400/300?random=2',
                'is_published' => true,
                'published_at' => now()->subDays(3),
                'user_id' => $user->id,
            ]
        );

        News::updateOrCreate(
            ['slug' => 'seminar-nasional-ai-machine-learning'],
            [
                'title' => 'Seminar Nasional AI & Machine Learning',
                'excerpt' => 'Diskusi mendalam tentang perkembangan Artificial Intelligence dan penerapannya di industri.',
                'content' => '<p>Seminar nasional ini menghadirkan para ahli AI dari berbagai universitas dan perusahaan teknologi terkemuka.</p><p>Peserta akan mendapatkan wawasan tentang tren terkini dalam bidang AI dan bagaimana mengimplementasikannya dalam berbagai sektor industri.</p>',
                'image' => 'https://picsum.photos/400/300?random=3',
                'is_published' => true,
                'published_at' => now()->subDays(7),
                'user_id' => $user->id,
            ]
        );

        News::updateOrCreate(
            ['slug' => 'pengumuman-beasiswa-unggulan-2024'],
            [
                'title' => 'Pengumuman Beasiswa Unggulan 2024',
                'excerpt' => 'Program beasiswa untuk mahasiswa berprestasi dengan IPK minimal 3.5 dan aktivitas organisasi yang aktif.',
                'content' => '<p>Politeknik Krakatau membuka pendaftaran Beasiswa Unggulan 2024 untuk mahasiswa yang memiliki prestasi akademik dan non-akademik.</p><p>Persyaratan meliputi IPK minimal 3.5, aktif dalam organisasi kampus, dan memiliki sertifikat prestasi. Pendaftaran dibuka hingga akhir bulan ini.</p><p>Beasiswa ini mencakup pembebasan biaya UKT dan uang saku bulanan selama satu semester.</p>',
                'image' => 'https://picsum.photos/400/300?random=4',
                'is_published' => true,
                'published_at' => now()->subDays(10),
                'user_id' => $user->id,
            ]
        );

        News::updateOrCreate(
            ['slug' => 'kerjasama-industri-dengan-telkom-indonesia'],
            [
                'title' => 'Kerjasama Industri dengan Telkom Indonesia',
                'excerpt' => 'MoU tentang program magang, rekruitmen bersama, dan pengembangan kurikulum berbasis industri.',
                'content' => '<p>Politeknik Krakatau menandatangani Memorandum of Understanding (MoU) dengan Telkom Indonesia untuk menguatkan kerjasama akademik dan industri.</p><p>Kerjasama ini mencakup program magang mahasiswa, rekruitmen bersama, pengembangan kurikulum berbasis kebutuhan industri, dan sertifikasi kompetensi.</p><p>Dengan kerjasama ini, diharapkan lulusan Politeknik Krakatau semakin siap bersaing di dunia kerja.</p>',
                'image' => 'https://picsum.photos/400/300?random=5',
                'is_published' => true,
                'published_at' => now()->subDays(14),
                'user_id' => $user->id,
            ]
        );

        News::updateOrCreate(
            ['slug' => 'prestasi-mahasiswa-olimpiade-nasional'],
            [
                'title' => 'Prestasi Mahasiswa di Olimpiade Nasional',
                'excerpt' => 'Tim Politeknik Krakatau meraih juara 2 dalam kompetisi pemrograman tingkat nasional.',
                'content' => '<p>Selamat kepada Tim CodeKrakatau yang berhasil meraih juara 2 dalam Olimpiade Pemrograman Nasional 2024.</p><p>Tim yang terdiri dari tiga mahasiswa Teknik Informatika ini berhasil mengalahkan peserta dari 50 perguruan tinggi di Indonesia.</p><p>Prestasi ini menjadi motivasi bagi mahasiswa lain untuk terus mengembangkan kompetensi di bidang teknologi informasi.</p>',
                'image' => 'https://picsum.photos/400/300?random=6',
                'is_published' => true,
                'published_at' => now()->subDays(18),
                'user_id' => $user->id,
            ]
        );

        News::updateOrCreate(
            ['slug' => 'webinar-karir-dan-pengembangan-diri'],
            [
                'title' => 'Webinar Karir dan Pengembangan Diri',
                'excerpt' => 'Tips sukses membangun karir di era digital bersama praktisi industri berpengalaman.',
                'content' => '<p>Politeknik Krakatau mengadakan webinar karir dengan tema "Membangun Karir Sukses di Era Digital" yang diikuti oleh lebih dari 500 peserta.</p><p>Pemateri dari berbagai perusahaan teknologi ternama memberikan tips tentang persiapan menghadapi wawancara, membangun personal branding, dan skill yang dibutuhkan di industri 4.0.</p><p>Webinar ini merupakan bagian dari program career development center Politeknik Krakatau.</p>',
                'image' => 'https://picsum.photos/400/300?random=7',
                'is_published' => true,
                'published_at' => now()->subDays(21),
                'user_id' => $user->id,
            ]
        );

        News::updateOrCreate(
            ['slug' => 'peluncuran-laboratorium-cyber-security'],
            [
                'title' => 'Peluncuran Laboratorium Cyber Security',
                'excerpt' => 'Fasilitas baru untuk praktik keamanan siber dengan peralatan standar industri.',
                'content' => '<p>Politeknik Krakatau secara resmi meluncurkan Laboratorium Cyber Security terbaru yang dilengkapi dengan peralatan dan software standar industri.</p><p>Laboratorium ini akan digunakan untuk praktikum mata kuliah keamanan informasi, penelitian, dan pelatihan sertifikasi keamanan siber.</p><p>Dengan fasilitas ini, mahasiswa dapat belajar tentang ethical hacking, network security, dan digital forensics secara praktis.</p>',
                'image' => 'https://picsum.photos/400/300?random=8',
                'is_published' => true,
                'published_at' => now()->subDays(25),
                'user_id' => $user->id,
            ]
        );

        News::updateOrCreate(
            ['slug' => 'jurnal-penelitian-politeknik-krakatau'],
            [
                'title' => 'Jurnal Penelitian Politeknik Krakatau Terindeks Sinta',
                'excerpt' => 'Pencapaian baru dalam pengembangan riset dan publikasi ilmiah di kampus.',
                'content' => '<p>Jurnal Penelitian Politeknik Krakatau berhasil terindeks Sinta (Science and Technology Index) peringkat 4.</p><p>Pencapaian ini merupakan hasil kerja keras tim redaksi dan para dosen peneliti dalam meningkatkan kualitas artikel ilmiah yang dipublikasikan.</p><p>Sebagai langkah berikutnya, jurnal ini menargetkan peringkat Sinta 3 dalam dua tahun ke depan.</p>',
                'image' => 'https://picsum.photos/400/300?random=9',
                'is_published' => true,
                'published_at' => now()->subDays(30),
                'user_id' => $user->id,
            ]
        );
    }
}