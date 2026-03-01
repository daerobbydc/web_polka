<?php

namespace Database\Seeders;

use App\Models\Ticket;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TicketSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get some users (assuming there are users in the database)
        $users = User::all();
        $admins = User::where('role', 'admin')->get();

        if ($users->isEmpty()) {
            // Create some sample users if none exist
            $users = collect([
                User::factory()->create(['name' => 'Mahasiswa A', 'email' => 'mahasiswa_a@example.com', 'role' => 'user']),
                User::factory()->create(['name' => 'Mahasiswa B', 'email' => 'mahasiswa_b@example.com', 'role' => 'user']),
                User::factory()->create(['name' => 'Dosen C', 'email' => 'dosen_c@example.com', 'role' => 'user']),
            ]);
        }

        if ($admins->isEmpty()) {
            $admins = collect([
                User::factory()->create(['name' => 'Admin Helpdesk', 'email' => 'admin_helpdesk@example.com', 'role' => 'admin']),
            ]);
        }

        $sampleTickets = [
            [
                'title' => 'Masalah Login ke Sistem Akademik',
                'description' => 'Saya tidak dapat login ke sistem akademik menggunakan NIM dan password yang sudah diberikan. Sistem menampilkan pesan error "Invalid credentials".',
                'status' => 'open',
                'priority' => 'high',
                'category' => 'technical',
                'user_id' => $users->random()->id,
                'assigned_to' => $admins->random()->id,
            ],
            [
                'title' => 'Permintaan Perubahan Jadwal Kuliah',
                'description' => 'Saya mengajukan permintaan perubahan jadwal kuliah mata kuliah Algoritma dan Struktur Data dari hari Senin pukul 08:00 menjadi hari Rabu pukul 10:00 karena ada konflik dengan kegiatan organisasi.',
                'status' => 'in_progress',
                'priority' => 'medium',
                'category' => 'academic',
                'user_id' => $users->random()->id,
                'assigned_to' => $admins->random()->id,
            ],
            [
                'title' => 'Laporan Fasilitas Rusak - Proyektor Ruang 301',
                'description' => 'Proyektor di ruang kuliah 301 tidak dapat berfungsi dengan baik. Gambar yang ditampilkan buram dan sering mati secara tiba-tiba.',
                'status' => 'resolved',
                'priority' => 'high',
                'category' => 'facility',
                'user_id' => $users->random()->id,
                'assigned_to' => $admins->random()->id,
            ],
            [
                'title' => 'Pertanyaan tentang Beasiswa',
                'description' => 'Saya ingin menanyakan persyaratan dan prosedur pendaftaran beasiswa prestasi akademik untuk semester depan.',
                'status' => 'open',
                'priority' => 'low',
                'category' => 'financial',
                'user_id' => $users->random()->id,
                'assigned_to' => null,
            ],
            [
                'title' => 'Masalah Pembayaran UKT',
                'description' => 'Saya sudah melakukan pembayaran UKT melalui bank namun status pembayaran di sistem masih menunjukkan "Belum Lunas".',
                'status' => 'in_progress',
                'priority' => 'urgent',
                'category' => 'financial',
                'user_id' => $users->random()->id,
                'assigned_to' => $admins->random()->id,
            ],
            [
                'title' => 'Permintaan Surat Keterangan Mahasiswa',
                'description' => 'Saya memerlukan surat keterangan mahasiswa aktif untuk keperluan magang di perusahaan. Bagaimana prosedurnya?',
                'status' => 'open',
                'priority' => 'medium',
                'category' => 'academic',
                'user_id' => $users->random()->id,
                'assigned_to' => null,
            ],
            [
                'title' => 'Laporan WiFi Tidak Stabil',
                'description' => 'Koneksi WiFi di area kampus sering putus-putus terutama pada jam sibuk. Hal ini mengganggu proses pembelajaran online.',
                'status' => 'open',
                'priority' => 'medium',
                'category' => 'technical',
                'user_id' => $users->random()->id,
                'assigned_to' => null,
            ],
            [
                'title' => 'Permintaan Perbaikan AC di Perpustakaan',
                'description' => 'AC di perpustakaan lantai 2 tidak dingin dan berbunyi berisik. Hal ini membuat suasana belajar menjadi tidak nyaman.',
                'status' => 'resolved',
                'priority' => 'medium',
                'category' => 'facility',
                'user_id' => $users->random()->id,
                'assigned_to' => $admins->random()->id,
            ],
        ];

        foreach ($sampleTickets as $ticketData) {
            Ticket::create($ticketData);
        }
    }
}
