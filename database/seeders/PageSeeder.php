<?php

namespace Database\Seeders;

use App\Models\Page;
use Illuminate\Database\Seeder;

class PageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Page::firstOrCreate(
            ['slug' => 'tentang-kami'],
            [
                'title' => 'Tentang Kami',
                'content' => '<p>Politeknik Krakatau adalah institusi pendidikan tinggi vokasi yang berkomitmen untuk menghasilkan lulusan yang kompeten dan siap menghadapi tantangan dunia kerja.</p><p>Dengan kurikulum yang terus diperbaharui dan fasilitas modern, kami siap mencetak generasi muda yang kompeten dan siap berkontribusi untuk pembangunan bangsa.</p>',
                'excerpt' => 'Politeknik Krakatau adalah institusi pendidikan tinggi vokasi yang berkomitmen untuk menghasilkan lulusan yang kompeten.',
                'status' => 'published',
                'is_homepage' => false,
                'sort_order' => 1,
            ]
        );

        Page::firstOrCreate(
            ['slug' => 'program-studi'],
            [
                'title' => 'Program Studi',
                'content' => '<p>Kami menawarkan berbagai program studi yang sesuai dengan kebutuhan industri saat ini.</p><p>Setiap program studi didukung dengan kurikulum yang komprehensif dan praktis untuk mempersiapkan mahasiswa menghadapi dunia kerja.</p>',
                'excerpt' => 'Kami menawarkan berbagai program studi yang sesuai dengan kebutuhan industri saat ini.',
                'status' => 'published',
                'is_homepage' => false,
                'sort_order' => 2,
            ]
        );

        Page::firstOrCreate(
            ['slug' => 'fasilitas'],
            [
                'title' => 'Fasilitas',
                'content' => '<p>Politeknik Krakatau dilengkapi dengan fasilitas modern yang mendukung kegiatan belajar mengajar.</p><p>Dari laboratorium komputer hingga ruang kelas yang nyaman, semua fasilitas dirancang untuk memberikan pengalaman belajar yang optimal.</p>',
                'excerpt' => 'Politeknik Krakatau dilengkapi dengan fasilitas modern yang mendukung kegiatan belajar mengajar.',
                'status' => 'published',
                'is_homepage' => false,
                'sort_order' => 3,
            ]
        );

        Page::firstOrCreate(
            ['slug' => 'berita'],
            [
                'title' => 'Berita & Pengumuman',
                'content' => '<p>Tetap update dengan informasi terkini dari Politeknik Krakatau.</p><p>Halaman ini berisi berita, pengumuman, dan informasi penting lainnya yang berkaitan dengan kegiatan akademik dan kemahasiswaan.</p>',
                'excerpt' => 'Tetap update dengan informasi terkini dari Politeknik Krakatau.',
                'status' => 'published',
                'is_homepage' => false,
                'sort_order' => 4,
            ]
        );

        Page::firstOrCreate(
            ['slug' => 'kontak'],
            [
                'title' => 'Kontak Kami',
                'content' => '<p>Hubungi kami untuk informasi lebih lanjut tentang Politeknik Krakatau.</p><p>Kami siap membantu Anda dengan berbagai informasi yang dibutuhkan.</p>',
                'excerpt' => 'Hubungi kami untuk informasi lebih lanjut tentang Politeknik Krakatau.',
                'status' => 'published',
                'is_homepage' => false,
                'sort_order' => 5,
            ]
        );
    }
}