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

        News::create([
            'title' => 'Selamat Datang di Politeknik Krakatau',
            'slug' => 'selamat-datang-politeknik-krakatau',
            'excerpt' => 'Politeknik Krakatau hadir sebagai institusi pendidikan tinggi vokasi yang berkomitmen menghasilkan lulusan berkualitas.',
            'content' => '<p>Selamat datang di website resmi Politeknik Krakatau. Kami berkomitmen untuk memberikan pendidikan vokasi berkualitas tinggi yang dapat mempersiapkan mahasiswa menghadapi tantangan dunia kerja.</p><p>Dengan kurikulum yang terus diperbaharui dan fasilitas modern, kami siap mencetak generasi muda yang kompeten dan siap berkontribusi untuk pembangunan bangsa.</p>',
            'image' => 'https://picsum.photos/400/300?random=1',
            'is_published' => true,
            'published_at' => now(),
            'user_id' => $user->id,
        ]);

        News::create([
            'title' => 'Workshop Digital Marketing 2024',
            'slug' => 'workshop-digital-marketing-2024',
            'excerpt' => 'Pelatihan intensif keterampilan digital marketing untuk mahasiswa Teknik Informatika dan Sistem Informasi.',
            'content' => '<p>Workshop Digital Marketing 2024 diselenggarakan untuk memberikan pemahaman mendalam tentang strategi pemasaran digital modern.</p><p>Peserta akan belajar tentang SEO, SEM, Social Media Marketing, dan analitik digital yang sangat dibutuhkan di era digital saat ini.</p>',
            'image' => 'https://picsum.photos/400/300?random=2',
            'is_published' => true,
            'published_at' => now()->subDays(3),
            'user_id' => $user->id,
        ]);

        News::create([
            'title' => 'Seminar Nasional AI & Machine Learning',
            'slug' => 'seminar-nasional-ai-machine-learning',
            'excerpt' => 'Diskusi mendalam tentang perkembangan Artificial Intelligence dan penerapannya di industri.',
            'content' => '<p>Seminar nasional ini menghadirkan para ahli AI dari berbagai universitas dan perusahaan teknologi terkemuka.</p><p>Peserta akan mendapatkan wawasan tentang tren terkini dalam bidang AI dan bagaimana mengimplementasikannya dalam berbagai sektor industri.</p>',
            'image' => 'https://picsum.photos/400/300?random=3',
            'is_published' => true,
            'published_at' => now()->subDays(7),
            'user_id' => $user->id,
        ]);
    }
}