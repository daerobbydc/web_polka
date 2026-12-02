<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class HomeContentController extends Controller
{
    public static function defaultAdvantages(): array
    {
        return [
            [
                'title' => 'Kurikulum Berbasis Industri',
                'desc' => 'Materi perkuliahan disusun bersama praktisi industri dan dilengkapi sertifikasi kompetensi.',
                'icon' => 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
            ],
            [
                'title' => '70% Praktik Laboratorium',
                'desc' => 'Mahasiswa dibekali jam praktik intensif di bengkel kerja dan laboratorium berstandar industri.',
                'icon' => 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z',
            ],
            [
                'title' => 'Jaringan Mitra Industri Luas',
                'desc' => 'Kolaborasi magang dan rekrutmen bersama puluhan perusahaan manufaktur & teknologi.',
                'icon' => 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
            ],
            [
                'title' => 'Lulusan Cepat Terserap Kerja',
                'desc' => 'Tingkat keterserapan lulusan yang tinggi didukung bimbingan karir dan sertifikasi BNSP.',
                'icon' => 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
            ],
        ];
    }

    public static function getHomeContent(): array
    {
        $siteName = Setting::getValue('site_name') ?: Setting::getValue('app_name') ?: 'Politeknik Krakatau';

        $advantagesRaw = Setting::getValue('home_advantages');
        $advantages = self::defaultAdvantages();
        if ($advantagesRaw) {
            $decoded = json_decode($advantagesRaw, true);
            if (is_array($decoded) && count($decoded) > 0) {
                $advantages = $decoded;
            }
        }

        return [
            'hero_badge' => Setting::getValue('hero_badge', 'Pusat Pendidikan Vokasi & Teknologi Terpadu'),
            'hero_title' => Setting::getValue('hero_title', 'Satu Pintu Pendidikan Vokasi &'),
            'hero_title_highlight' => Setting::getValue('hero_title_highlight', 'Teknologi Industri'),
            'hero_subtitle' => Setting::getValue(
                'hero_subtitle',
                "Portal terintegrasi untuk informasi penerimaan mahasiswa baru, program studi vokasi, layanan akademik, hingga kemitraan industri strategis bersama {$siteName}."
            ),
            'hero_primary_btn_text' => Setting::getValue('hero_primary_btn_text', 'Pendaftaran PMB'),
            'hero_secondary_btn_text' => Setting::getValue('hero_secondary_btn_text', 'Jelajahi Prodi'),
            'hero_secondary_btn_url' => Setting::getValue('hero_secondary_btn_url', '/program-studi'),
            'hero_tertiary_btn_text' => Setting::getValue('hero_tertiary_btn_text', 'Layanan Akademik'),
            'hero_tertiary_btn_url' => Setting::getValue('hero_tertiary_btn_url', '/akademik'),
            'hero_trust_1' => Setting::getValue('hero_trust_1', 'PMB 2026/2027 Aktif'),
            'hero_trust_2' => Setting::getValue('hero_trust_2', 'Terintegrasi Industri & BAN-PT'),

            'programs_eyebrow' => Setting::getValue('home_programs_eyebrow', 'Program Pendidikan Vokasi'),
            'programs_title' => Setting::getValue('home_programs_title', 'Program Studi Vokasi Unggulan'),
            'programs_subtitle' => Setting::getValue('home_programs_subtitle', 'Pilih jalur pendidikan vokasi terapan dengan kurikulum berbasis industri dan sertifikasi kompetensi.'),
            'programs_badge_image' => Setting::getValue('home_program_image_label', 'Kurikulum Industri'),
            'programs_chip_1' => Setting::getValue('home_program_tag_1', '70% Praktik'),
            'programs_chip_2' => Setting::getValue('home_program_tag_2', 'Sertifikasi Kompetensi'),

            'advantages_eyebrow' => Setting::getValue('home_advantages_eyebrow', 'Keunggulan Institusi'),
            'advantages_title' => Setting::getValue('home_advantages_title', "Mengapa Memilih {$siteName}?"),
            'advantages_subtitle' => Setting::getValue('home_advantages_subtitle', 'Pendidikan vokasi terapan yang dirancang selaras dengan kebutuhan industri modern.'),
            'advantages' => $advantages,

            'quote_badge' => Setting::getValue('home_quote_badge', 'Visi & Komitmen Vokasi'),
            'quote_default_author' => Setting::getValue('home_quote_default_author', "Pimpinan {$siteName}"),
            'quote_default_role' => Setting::getValue('home_quote_default_role', 'Kampus Vokasi Industri'),
            'quote_default_text' => Setting::getValue(
                'home_quote_default_text',
                "Di {$siteName}, kami memadukan ketangguhan keahlian terapan vokasi dengan inovasi teknologi manufaktur modern untuk menyiapkan generasi berdaya saing global."
            ),

            'partners_title' => Setting::getValue('home_partners_title', 'Mitra Industri & Kerja Sama Strategis'),
            'help_title' => Setting::getValue('home_help_title', 'Butuh Bantuan atau Informasi Lebih Lanjut?'),
            'help_subtitle' => Setting::getValue('home_help_subtitle', 'Tim admisi dan layanan akademik kami siap membantu pertanyaan Anda.'),
        ];
    }

    public static function getEditableStatistics(): array
    {
        $siteName = Setting::getValue('site_name') ?: Setting::getValue('app_name') ?: 'Politeknik Krakatau';

        return [
            'mahasiswa' => [
                'value' => (int) Setting::getValue('stat_mahasiswa', '2500'),
                'suffix' => Setting::getValue('stat_mahasiswa_suffix', '+'),
                'label' => Setting::getValue('stat_mahasiswa_label', 'Mahasiswa Aktif'),
                'sub' => Setting::getValue('stat_mahasiswa_sub', "Data terverifikasi {$siteName}"),
            ],
            'dosen' => [
                'value' => (int) Setting::getValue('stat_dosen', '150'),
                'suffix' => Setting::getValue('stat_dosen_suffix', '+'),
                'label' => Setting::getValue('stat_dosen_label', 'Dosen Berkualitas'),
                'sub' => Setting::getValue('stat_dosen_sub', "Data terverifikasi {$siteName}"),
            ],
            'kepuasan' => [
                'value' => (int) Setting::getValue('stat_kepuasan', '95'),
                'suffix' => Setting::getValue('stat_kepuasan_suffix', '%'),
                'label' => Setting::getValue('stat_kepuasan_label', 'Tingkat Kepuasan'),
                'sub' => Setting::getValue('stat_kepuasan_sub', "Data terverifikasi {$siteName}"),
            ],
            'mitra' => [
                'value' => (int) Setting::getValue('stat_mitra', '50'),
                'suffix' => Setting::getValue('stat_mitra_suffix', '+'),
                'label' => Setting::getValue('stat_mitra_label', 'Mitra Industri'),
                'sub' => Setting::getValue('stat_mitra_sub', "Data terverifikasi {$siteName}"),
            ],
        ];
    }

    public function edit()
    {
        return Inertia::render('Admin/HomeContent', [
            'homeContent' => self::getHomeContent(),
            'statistics' => self::getEditableStatistics(),
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'hero_badge' => 'required|string|max:160',
            'hero_title' => 'required|string|max:200',
            'hero_title_highlight' => 'required|string|max:120',
            'hero_subtitle' => 'required|string|max:500',
            'hero_primary_btn_text' => 'required|string|max:80',
            'hero_secondary_btn_text' => 'required|string|max:80',
            'hero_secondary_btn_url' => 'required|string|max:255',
            'hero_tertiary_btn_text' => 'required|string|max:80',
            'hero_tertiary_btn_url' => 'required|string|max:255',
            'hero_trust_1' => 'nullable|string|max:100',
            'hero_trust_2' => 'nullable|string|max:100',

            'programs_eyebrow' => 'required|string|max:100',
            'programs_title' => 'required|string|max:160',
            'programs_subtitle' => 'required|string|max:300',
            'programs_badge_image' => 'required|string|max:80',
            'programs_chip_1' => 'required|string|max:80',
            'programs_chip_2' => 'required|string|max:80',

            'advantages_eyebrow' => 'required|string|max:100',
            'advantages_title' => 'required|string|max:160',
            'advantages_subtitle' => 'required|string|max:300',
            'advantages' => 'required|array|min:1|max:8',
            'advantages.*.title' => 'required|string|max:120',
            'advantages.*.desc' => 'required|string|max:300',
            'advantages.*.icon' => 'required|string|max:500',

            'quote_badge' => 'required|string|max:100',
            'quote_default_author' => 'required|string|max:120',
            'quote_default_role' => 'required|string|max:120',
            'quote_default_text' => 'required|string|max:600',
            'partners_title' => 'required|string|max:140',
            'help_title' => 'required|string|max:160',
            'help_subtitle' => 'required|string|max:300',

            'statistics' => 'required|array',
            'statistics.*.value' => 'required|integer|min:0',
            'statistics.*.suffix' => 'nullable|string|max:10',
            'statistics.*.label' => 'required|string|max:80',
            'statistics.*.sub' => 'nullable|string|max:120',
        ]);

        $textFields = [
            'hero_badge' => $validated['hero_badge'],
            'hero_title' => $validated['hero_title'],
            'hero_title_highlight' => $validated['hero_title_highlight'],
            'hero_subtitle' => $validated['hero_subtitle'],
            'hero_primary_btn_text' => $validated['hero_primary_btn_text'],
            'hero_secondary_btn_text' => $validated['hero_secondary_btn_text'],
            'hero_secondary_btn_url' => $validated['hero_secondary_btn_url'],
            'hero_tertiary_btn_text' => $validated['hero_tertiary_btn_text'],
            'hero_tertiary_btn_url' => $validated['hero_tertiary_btn_url'],
            'hero_trust_1' => $validated['hero_trust_1'] ?? '',
            'hero_trust_2' => $validated['hero_trust_2'] ?? '',
            'home_programs_eyebrow' => $validated['programs_eyebrow'],
            'home_programs_title' => $validated['programs_title'],
            'home_programs_subtitle' => $validated['programs_subtitle'],
            'home_program_image_label' => $validated['programs_badge_image'],
            'home_program_tag_1' => $validated['programs_chip_1'],
            'home_program_tag_2' => $validated['programs_chip_2'],
            'home_advantages_eyebrow' => $validated['advantages_eyebrow'],
            'home_advantages_title' => $validated['advantages_title'],
            'home_advantages_subtitle' => $validated['advantages_subtitle'],
            'home_advantages' => json_encode(array_values($validated['advantages']), JSON_UNESCAPED_UNICODE),
            'home_quote_badge' => $validated['quote_badge'],
            'home_quote_default_author' => $validated['quote_default_author'],
            'home_quote_default_role' => $validated['quote_default_role'],
            'home_quote_default_text' => $validated['quote_default_text'],
            'home_partners_title' => $validated['partners_title'],
            'home_help_title' => $validated['help_title'],
            'home_help_subtitle' => $validated['help_subtitle'],
        ];

        foreach ($textFields as $key => $val) {
            Setting::setValue($key, $val, $key === 'home_advantages' ? 'json' : 'text', 'homepage');
        }

        foreach (['mahasiswa', 'dosen', 'kepuasan', 'mitra'] as $statKey) {
            if (isset($validated['statistics'][$statKey])) {
                $stat = $validated['statistics'][$statKey];
                Setting::setValue("stat_{$statKey}", (string) $stat['value'], 'number', 'statistics');
                Setting::setValue("stat_{$statKey}_suffix", $stat['suffix'] ?? '', 'text', 'statistics');
                Setting::setValue("stat_{$statKey}_label", $stat['label'], 'text', 'statistics');
                Setting::setValue("stat_{$statKey}_sub", $stat['sub'] ?? '', 'text', 'statistics');
            }
        }

        Cache::forget('homepage_inertia_data_v2');
        Cache::forget('site_statistics');
        Cache::forget('public_settings');

        return back()->with('success', 'Konten beranda berhasil diperbarui.');
    }
}
