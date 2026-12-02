<?php

namespace App\Http\Controllers\Admin;

use App\Helpers\ImageHelper;
use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class ProfileContentController extends Controller
{
    public static function defaultMilestones(): array
    {
        return [
            [
                'era' => 'TAHAP AWAL',
                'year' => 'Pendirian',
                'title' => 'Inisiasi Pendidikan Tinggi Vokasi Industri',
                'desc' => 'Berdiri untuk menjawab kebutuhan tenaga ahli teknik dan manajemen industri terapan di kawasan industri Cilegon dan Banten.',
                'tags' => ['Kurikulum Terapan', 'Fokus Industri'],
                'highlight' => false,
            ],
            [
                'era' => 'PENGEMBANGAN',
                'year' => 'Ekspansi',
                'title' => 'Penguatan Program Studi & Laboratorium Teknik',
                'desc' => 'Membuka program studi unggulan berbasis praktik bengkel dan laboratorium guna mencetak lulusan siap kerja.',
                'tags' => ['70% Praktik Lab', 'Bengkel Terpadu'],
                'highlight' => false,
            ],
            [
                'era' => 'KEMITRAAN',
                'year' => 'Sinergi',
                'title' => 'Kolaborasi Strategis dengan Industri Nasional',
                'desc' => 'Menjalin kemitraan magang bersertifikat dan penyaluran lulusan bersama perusahaan manufaktur, energi, dan teknologi.',
                'tags' => ['Magang Industri', 'Sertifikasi BNSP'],
                'highlight' => false,
            ],
            [
                'era' => 'TRANSFORMASI',
                'year' => '2024+',
                'title' => 'Kampus Vokasi Modern & Inovasi Digital',
                'desc' => 'Mengintegrasikan sistem pembelajaran digital, riset terapan, dan standar penjaminan mutu untuk daya saing global.',
                'tags' => ['Smart Campus', 'Riset Terapan', 'Daya Saing Global'],
                'highlight' => true,
            ],
        ];
    }

    public static function defaultVision(): string
    {
        return 'Menjadi Politeknik Unggul di Bidang Teknologi Industri dan Manajemen Terapan yang Menghasilkan Lulusan Kompeten, Berkarakter, dan Berdaya Saing Global.';
    }

    public static function defaultMissionPillars(): array
    {
        return [
            [
                'pilar' => 'PILAR 1',
                'title' => 'Pendidikan Vokasi Unggul',
                'desc' => 'Menyelenggarakan pendidikan tinggi vokasi berstandar nasional dengan porsi praktik industri yang dominan.',
                'foot' => 'Kurikulum Link & Match',
            ],
            [
                'pilar' => 'PILAR 2',
                'title' => 'Riset & Inovasi Terapan',
                'desc' => 'Mengembangkan penelitian terapan dan solusi teknologi yang berdampak langsung bagi dunia usaha dan industri.',
                'foot' => 'Hilirisasi Teknologi',
            ],
            [
                'pilar' => 'PILAR 3',
                'title' => 'Pengabdian & Kemitraan',
                'desc' => 'Memperluas kolaborasi dengan industri, pemerintah, dan masyarakat untuk pemberdayaan ekonomi daerah.',
                'foot' => 'Jejaring Strategis',
            ],
            [
                'pilar' => 'PILAR 4',
                'title' => 'Tata Kelola Berintegritas',
                'desc' => 'Mewujudkan tata kelola perguruan tinggi yang transparan, akuntabel, adaptif, dan berorientasi mutu.',
                'foot' => 'Good University Governance',
            ],
        ];
    }

    public static function defaultCoreValues(): array
    {
        return [
            ['letter' => 'K', 'name' => 'Kompeten', 'desc' => 'Unggul dalam keahlian terapan & sertifikasi.'],
            ['letter' => 'R', 'name' => 'Responsif', 'desc' => 'Cepat tanggap terhadap dinamika industri.'],
            ['letter' => 'A', 'name' => 'Adaptif', 'desc' => 'Luwes menguasai teknologi manufaktur modern.'],
            ['letter' => 'K', 'name' => 'Kolaboratif', 'desc' => 'Bersinergi aktif dengan mitra strategis.'],
            ['letter' => 'A', 'name' => 'Akuntabel', 'desc' => 'Transparan dan bertanggung jawab penuh.'],
            ['letter' => 'T', 'name' => 'Terampil', 'desc' => 'Teruji melalui praktik intensif di laboratorium.'],
            ['letter' => 'U', 'name' => 'Unggul', 'desc' => 'Berdaya saing tinggi di tingkat global.'],
        ];
    }

    public static function getHistoryMilestones(): array
    {
        $raw = Setting::getValue('profile_history_milestones');
        if ($raw) {
            $decoded = json_decode($raw, true);
            if (is_array($decoded) && count($decoded) > 0) {
                return $decoded;
            }
        }
        return self::defaultMilestones();
    }

    public static function getVision(): string
    {
        return Setting::getValue('profile_vision') ?: self::defaultVision();
    }

    public static function getMissionPillars(): array
    {
        $raw = Setting::getValue('profile_mission_pillars');
        if ($raw) {
            $decoded = json_decode($raw, true);
            if (is_array($decoded) && count($decoded) > 0) {
                return $decoded;
            }
        }
        return self::defaultMissionPillars();
    }

    public static function getCoreValues(): array
    {
        $raw = Setting::getValue('profile_core_values');
        if ($raw) {
            $decoded = json_decode($raw, true);
            if (is_array($decoded) && count($decoded) > 0) {
                return $decoded;
            }
        }
        return self::defaultCoreValues();
    }

    public static function defaultDirectorGreeting(): array
    {
        return [
            'director_name' => 'Direktur Politeknik Krakatau',
            'director_title' => 'Direktur',
            'director_photo' => '',
            'greeting_title' => 'Menempa Keahlian Terapan, Membina Integritas untuk Kemajuan Industri',
            'greeting_quote' => 'Kami berkomitmen menghadirkan pendidikan vokasi yang adaptif, berstandar industri, dan menghasilkan lulusan yang siap berkarya secara profesional maupun berwirausaha.',
            'greeting_content' => '<p>Assalamu’alaikum Warahmatullahi Wabarakatuh, Salam Sejahtera bagi kita semua.</p><p>Selamat datang di portal resmi Politeknik Krakatau. Sebagai institusi pendidikan tinggi vokasi yang tumbuh di tengah kawasan industri strategis Cilegon, Banten, kami memikul amanah besar untuk mencetak sumber daya manusia yang unggul, terampil secara teknis, dan berkarakter kuat.</p><p>Melalui kurikulum berbasis kompetensi industri, laboratorium praktik terpadu, serta kemitraan erat dengan dunia usaha dan dunia industri (DUDI), kami memastikan setiap mahasiswa mendapatkan pengalaman belajar yang relevan dengan kebutuhan nyata dunia kerja.</p>',
        ];
    }

    protected static function normalizeGreetingHtml(?string $html): string
    {
        $content = (string) ($html ?? '');
        if ($content === '') {
            return '';
        }

        if (preg_match('/&lt;\/?(?:p|br|div|span|em|strong|b|i|u|h[1-6]|ul|ol|li|blockquote|a)\b/i', $content)) {
            $content = html_entity_decode($content, ENT_QUOTES | ENT_HTML5, 'UTF-8');
            $content = preg_replace('/^\s*<(p|div)>\s*(<(?:p|div)[\s>].*<\/(?:p|div)>)\s*<\/\1>\s*$/is', '$2', $content) ?? $content;
        }

        return $content;
    }

    public static function getDirectorGreeting(): array
    {
        $defaults = self::defaultDirectorGreeting();
        $raw = Setting::getValue('profile_director_greeting');
        if ($raw) {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                $merged = array_merge($defaults, $decoded);
                $merged['greeting_content'] = self::normalizeGreetingHtml($merged['greeting_content'] ?? '');
                return $merged;
            }
        }
        return $defaults;
    }

    public function edit()
    {
        return Inertia::render('Admin/ProfileContent', [
            'directorGreeting' => self::getDirectorGreeting(),
            'milestones' => self::getHistoryMilestones(),
            'vision' => self::getVision(),
            'missionPillars' => self::getMissionPillars(),
            'coreValues' => self::getCoreValues(),
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'director_name' => 'nullable|string|max:255',
            'director_title' => 'nullable|string|max:255',
            'director_photo' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'greeting_title' => 'nullable|string|max:255',
            'greeting_quote' => 'nullable|string|max:1000',
            'greeting_content' => 'nullable|string',
            'vision' => 'required|string|max:1000',
            'milestones' => 'required|array|min:1',
            'milestones.*.era' => 'required|string|max:100',
            'milestones.*.year' => 'required|string|max:50',
            'milestones.*.title' => 'required|string|max:255',
            'milestones.*.desc' => 'required|string|max:2000',
            'milestones.*.tags' => 'nullable|array',
            'milestones.*.highlight' => 'boolean',
            'missionPillars' => 'required|array|min:1',
            'missionPillars.*.pilar' => 'required|string|max:50',
            'missionPillars.*.title' => 'required|string|max:255',
            'missionPillars.*.desc' => 'required|string|max:1000',
            'missionPillars.*.foot' => 'nullable|string|max:150',
            'coreValues' => 'required|array|min:1',
            'coreValues.*.letter' => 'required|string|max:5',
            'coreValues.*.name' => 'required|string|max:100',
            'coreValues.*.desc' => 'required|string|max:300',
        ]);

        $currentGreeting = self::getDirectorGreeting();
        $photoPath = $currentGreeting['director_photo'] ?? '';
        if ($request->hasFile('director_photo')) {
            if ($photoPath) {
                ImageHelper::delete($photoPath);
            }
            $photoPath = ImageHelper::uploadAndOptimize($request->file('director_photo'), 'profile', 800);
        }

        $greetingData = [
            'director_name' => $request->input('director_name') ?: $currentGreeting['director_name'],
            'director_title' => $request->input('director_title') ?: $currentGreeting['director_title'],
            'director_photo' => $photoPath,
            'greeting_title' => $request->input('greeting_title') ?: $currentGreeting['greeting_title'],
            'greeting_quote' => $request->input('greeting_quote') ?? $currentGreeting['greeting_quote'],
            'greeting_content' => self::normalizeGreetingHtml($request->input('greeting_content') ?? $currentGreeting['greeting_content']),
        ];

        $items = [
            'profile_director_greeting' => [
                'label' => 'Sambutan Direktur',
                'value' => json_encode($greetingData, JSON_UNESCAPED_UNICODE),
                'type' => 'textarea',
            ],
            'profile_vision' => [
                'label' => 'Visi Institusi',
                'value' => $validated['vision'],
                'type' => 'textarea',
            ],
            'profile_history_milestones' => [
                'label' => 'Tonggak Sejarah Institusi',
                'value' => json_encode(array_values($validated['milestones']), JSON_UNESCAPED_UNICODE),
                'type' => 'textarea',
            ],
            'profile_mission_pillars' => [
                'label' => 'Pilar Misi Institusi',
                'value' => json_encode(array_values($validated['missionPillars']), JSON_UNESCAPED_UNICODE),
                'type' => 'textarea',
            ],
            'profile_core_values' => [
                'label' => 'Nilai Budaya Kerja & Akademik',
                'value' => json_encode(array_values($validated['coreValues']), JSON_UNESCAPED_UNICODE),
                'type' => 'textarea',
            ],
        ];

        foreach ($items as $key => $meta) {
            Setting::updateOrCreate(
                ['key' => $key],
                [
                    'label' => $meta['label'],
                    'value' => $meta['value'],
                    'type' => $meta['type'],
                    'group' => 'profile',
                    'is_public' => false,
                ]
            );
        }

        Cache::forget('app_settings');
        Cache::forget('app_settings_public');

        return redirect()->back()->with('success', 'Konten Sejarah, Visi & Misi berhasil diperbarui.');
    }
}
