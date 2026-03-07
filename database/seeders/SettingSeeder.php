<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $settings = [
            // General Settings
            [
                'key' => 'app_name',
                'value' => 'Politeknik Krakatau',
                'type' => 'text',
                'group' => 'general',
                'label' => 'Nama Aplikasi',
                'description' => 'Nama utama aplikasi/website',
                'sort_order' => 1,
            ],
            // Alias for backward compatibility with views
            [
                'key' => 'site_name',
                'value' => 'Politeknik Krakatau',
                'type' => 'text',
                'group' => 'general',
                'label' => 'Nama Site',
                'description' => 'Nama site untuk frontend (alias dari app_name)',
                'sort_order' => 1,
            ],
            [
                'key' => 'app_tagline',
                'value' => 'Mencetak Tenaga Profesional Unggul',
                'type' => 'text',
                'group' => 'general',
                'label' => 'Tagline',
                'description' => 'Tagline atau slogan aplikasi',
                'sort_order' => 2,
            ],
            [
                'key' => 'app_description',
                'value' => 'Politeknik Krakatau adalah institusi pendidikan vokasi yang berkomitmen untuk menghasilkan lulusan berkualitas dan siap kerja.',
                'type' => 'textarea',
                'group' => 'general',
                'label' => 'Deskripsi Aplikasi',
                'description' => 'Deskripsi singkat tentang aplikasi',
                'sort_order' => 3,
            ],
            // Alias for backward compatibility
            [
                'key' => 'site_description',
                'value' => 'Politeknik Krakatau adalah institusi pendidikan vokasi yang berkomitmen untuk menghasilkan lulusan berkualitas dan siap kerja.',
                'type' => 'textarea',
                'group' => 'general',
                'label' => 'Deskripsi Site',
                'description' => 'Deskripsi site untuk frontend (alias dari app_description)',
                'sort_order' => 3,
            ],

            // Appearance Settings
            [
                'key' => 'app_logo',
                'value' => null,
                'type' => 'image',
                'group' => 'appearance',
                'label' => 'Logo Aplikasi',
                'description' => 'Logo utama aplikasi (format PNG/JPG, max 2MB)',
                'sort_order' => 1,
            ],
            [
                'key' => 'app_logo_white',
                'value' => null,
                'type' => 'image',
                'group' => 'appearance',
                'label' => 'Logo Putih',
                'description' => 'Logo versi putih untuk background gelap',
                'sort_order' => 2,
            ],
            [
                'key' => 'app_favicon',
                'value' => null,
                'type' => 'image',
                'group' => 'appearance',
                'label' => 'Favicon',
                'description' => 'Icon browser (format ICO/PNG, ukuran 32x32px)',
                'sort_order' => 3,
            ],
            [
                'key' => 'primary_color',
                'value' => '#1e40af',
                'type' => 'text',
                'group' => 'appearance',
                'label' => 'Warna Utama',
                'description' => 'Kode warna utama (hex format, contoh: #1e40af)',
                'sort_order' => 4,
            ],
            [
                'key' => 'secondary_color',
                'value' => '#3b82f6',
                'type' => 'text',
                'group' => 'appearance',
                'label' => 'Warna Sekunder',
                'description' => 'Kode warna sekunder (hex format)',
                'sort_order' => 5,
            ],
            [
                'key' => 'footer_text',
                'value' => '© ' . date('Y') . ' Politeknik Krakatau. All rights reserved.',
                'type' => 'textarea',
                'group' => 'appearance',
                'label' => 'Teks Footer',
                'description' => 'Teks yang ditampilkan di footer website',
                'sort_order' => 6,
            ],

            // Contact Settings
            [
                'key' => 'contact_email',
                'value' => 'info@poltek-krakatau.ac.id',
                'type' => 'text',
                'group' => 'contact',
                'label' => 'Email Kontak',
                'description' => 'Alamat email utama untuk kontak',
                'sort_order' => 1,
            ],
            [
                'key' => 'contact_phone',
                'value' => '(0254) 123456',
                'type' => 'text',
                'group' => 'contact',
                'label' => 'Telepon',
                'description' => 'Nomor telepon kontak',
                'sort_order' => 2,
            ],
            [
                'key' => 'contact_whatsapp',
                'value' => '081234567890',
                'type' => 'text',
                'group' => 'contact',
                'label' => 'WhatsApp',
                'description' => 'Nomor WhatsApp (format: 081234567890)',
                'sort_order' => 3,
            ],
            [
                'key' => 'contact_address',
                'value' => 'Jl. Raya Serang KM. 5, Cilegon, Banten 42447',
                'type' => 'textarea',
                'group' => 'contact',
                'label' => 'Alamat',
                'description' => 'Alamat lengkap institusi',
                'sort_order' => 4,
            ],
            [
                'key' => 'contact_maps_url',
                'value' => 'https://maps.google.com/?q=Politeknik+Krakatau',
                'type' => 'text',
                'group' => 'contact',
                'label' => 'URL Google Maps',
                'description' => 'Link Google Maps lokasi',
                'sort_order' => 5,
            ],
            [
                'key' => 'contact_office_hours',
                'value' => 'Senin - Jumat: 08.00 - 16.00 WIB',
                'type' => 'text',
                'group' => 'contact',
                'label' => 'Jam Operasional',
                'description' => 'Jam kerja kantor',
                'sort_order' => 6,
            ],

            // Social Media Settings
            [
                'key' => 'social_facebook',
                'value' => 'https://facebook.com/poltekkrakatau',
                'type' => 'text',
                'group' => 'social',
                'label' => 'Facebook',
                'description' => 'Link halaman Facebook',
                'sort_order' => 1,
            ],
            [
                'key' => 'social_twitter',
                'value' => 'https://twitter.com/poltekkrakatau',
                'type' => 'text',
                'group' => 'social',
                'label' => 'Twitter/X',
                'description' => 'Link profil Twitter/X',
                'sort_order' => 2,
            ],
            [
                'key' => 'social_instagram',
                'value' => 'https://instagram.com/poltekkrakatau',
                'type' => 'text',
                'group' => 'social',
                'label' => 'Instagram',
                'description' => 'Link profil Instagram',
                'sort_order' => 3,
            ],
            [
                'key' => 'social_youtube',
                'value' => 'https://youtube.com/poltekkrakatau',
                'type' => 'text',
                'group' => 'social',
                'label' => 'YouTube',
                'description' => 'Link channel YouTube',
                'sort_order' => 4,
            ],
            [
                'key' => 'social_linkedin',
                'value' => 'https://linkedin.com/school/poltekkrakatau',
                'type' => 'text',
                'group' => 'social',
                'label' => 'LinkedIn',
                'description' => 'Link halaman LinkedIn',
                'sort_order' => 5,
            ],
            [
                'key' => 'social_tiktok',
                'value' => 'https://tiktok.com/@poltekkrakatau',
                'type' => 'text',
                'group' => 'social',
                'label' => 'TikTok',
                'description' => 'Link profil TikTok',
                'sort_order' => 6,
            ],

            // SEO Settings
            [
                'key' => 'meta_title',
                'value' => 'Politeknik Krakatau - Pendidikan Vokasi Unggul',
                'type' => 'text',
                'group' => 'seo',
                'label' => 'Meta Title',
                'description' => 'Judul halaman untuk SEO (max 60 karakter)',
                'sort_order' => 1,
            ],
            [
                'key' => 'meta_description',
                'value' => 'Politeknik Krakatau menyediakan pendidikan vokasi berkualitas dengan fasilitas modern dan tenaga pengajar profesional. Daftar sekarang!',
                'type' => 'textarea',
                'group' => 'seo',
                'label' => 'Meta Description',
                'description' => 'Deskripsi untuk SEO (max 160 karakter)',
                'sort_order' => 2,
            ],
            [
                'key' => 'meta_keywords',
                'value' => 'politeknik krakatau, pendidikan vokasi, kuliah cilegon, politeknik banten',
                'type' => 'textarea',
                'group' => 'seo',
                'label' => 'Meta Keywords',
                'description' => 'Kata kunci untuk SEO (pisahkan dengan koma)',
                'sort_order' => 3,
            ],
            [
                'key' => 'google_analytics_id',
                'value' => null,
                'type' => 'text',
                'group' => 'seo',
                'label' => 'Google Analytics ID',
                'description' => 'Tracking ID Google Analytics (contoh: G-XXXXXXXXXX)',
                'sort_order' => 4,
            ],
            [
                'key' => 'google_tag_manager',
                'value' => null,
                'type' => 'text',
                'group' => 'seo',
                'label' => 'Google Tag Manager ID',
                'description' => 'GTM ID (contoh: GTM-XXXXXXX)',
                'sort_order' => 5,
            ],

            // Statistics Settings
            [
                'key' => 'stat_mahasiswa',
                'value' => '2500',
                'type' => 'number',
                'group' => 'statistics',
                'label' => 'Jumlah Mahasiswa',
                'description' => 'Total jumlah mahasiswa aktif',
                'sort_order' => 1,
            ],
            [
                'key' => 'stat_mahasiswa_suffix',
                'value' => '+',
                'type' => 'text',
                'group' => 'statistics',
                'label' => 'Suffix Mahasiswa',
                'description' => 'Simbol setelah angka (contoh: +, ++)',
                'sort_order' => 2,
            ],
            [
                'key' => 'stat_dosen',
                'value' => '150',
                'type' => 'number',
                'group' => 'statistics',
                'label' => 'Jumlah Dosen',
                'description' => 'Total jumlah dosen',
                'sort_order' => 3,
            ],
            [
                'key' => 'stat_dosen_suffix',
                'value' => '+',
                'type' => 'text',
                'group' => 'statistics',
                'label' => 'Suffix Dosen',
                'description' => 'Simbol setelah angka (contoh: +, ++)',
                'sort_order' => 4,
            ],
            [
                'key' => 'stat_kepuasan',
                'value' => '95',
                'type' => 'number',
                'group' => 'statistics',
                'label' => 'Tingkat Kepuasan (%)',
                'description' => 'Persentase tingkat kepuasan (0-100)',
                'sort_order' => 5,
            ],
            [
                'key' => 'stat_kepuasan_suffix',
                'value' => '%',
                'type' => 'text',
                'group' => 'statistics',
                'label' => 'Suffix Kepuasan',
                'description' => 'Simbol setelah angka (contoh: %, persen)',
                'sort_order' => 6,
            ],
            [
                'key' => 'stat_mitra',
                'value' => '50',
                'type' => 'number',
                'group' => 'statistics',
                'label' => 'Jumlah Mitra Industri',
                'description' => 'Total jumlah mitra industri',
                'sort_order' => 7,
            ],
            [
                'key' => 'stat_mitra_suffix',
                'value' => '+',
                'type' => 'text',
                'group' => 'statistics',
                'label' => 'Suffix Mitra',
                'description' => 'Simbol setelah angka (contoh: +, ++)',
                'sort_order' => 8,
            ],

            // System Settings
            [
                'key' => 'maintenance_mode',
                'value' => '0',
                'type' => 'boolean',
                'group' => 'general',
                'label' => 'Mode Maintenance',
                'description' => 'Aktifkan untuk menampilkan halaman maintenance',
                'sort_order' => 10,
            ],
            [
                'key' => 'allow_registration',
                'value' => '1',
                'type' => 'boolean',
                'group' => 'general',
                'label' => 'Izinkan Pendaftaran',
                'description' => 'Aktifkan untuk memungkinkan user baru mendaftar',
                'sort_order' => 11,
            ],
        ];

        foreach ($settings as $setting) {
            Setting::updateOrCreate(
                ['key' => $setting['key']],
                $setting
            );
        }
    }
}