<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Profile;

class ProfileSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Profile::firstOrCreate(
            ['nama_kampus' => 'Politeknik Krakatau'],
            [
                'visi' => 'Menjadi perguruan tinggi terkemuka yang unggul dalam bidang teknologi informasi, berwawasan global, dan berkontribusi bagi kemajuan bangsa melalui pendidikan, penelitian, dan pengabdian kepada masyarakat.',
                'misi' => [
                    'Menyelenggarakan pendidikan tinggi berkualitas di bidang teknologi informasi',
                    'Mengembangkan penelitian yang inovatif dan bermanfaat bagi masyarakat',
                    'Melaksanakan pengabdian kepada masyarakat melalui berbagai program',
                    'Membangun kemitraan dengan stakeholder untuk kemajuan bersama'
                ],
                'sejarah' => 'Politeknik Krakatau didirikan pada tahun 2020 sebagai respon terhadap kebutuhan akan tenaga profesional di bidang teknologi informasi yang semakin meningkat. Dengan dukungan dari pemerintah dan masyarakat, kampus ini berkembang pesat menjadi salah satu perguruan tinggi terkemuka di Indonesia. Dalam perjalanannya, Politeknik Krakatau telah menghasilkan ribuan lulusan yang berkontribusi di berbagai bidang industri teknologi. Kampus ini terus berinovasi dalam metode pembelajaran dan kurikulum untuk menyesuaikan dengan perkembangan teknologi terkini.',
                'alamat' => 'Jl. Contoh No. 123, Kota, Provinsi',
                'telepon' => '(021) 1234567',
                'email' => 'info@polka.ac.id',
                'website' => 'https://polka.ac.id',
                'is_active' => true
            ]
        );
    }
}
