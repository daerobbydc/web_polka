<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Update Status Tiket Helpdesk</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            background-color: #f8fafc;
        }
        .container {
            background-color: #ffffff;
            margin: 20px;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
            text-align: center;
            border-bottom: 3px solid #2563eb;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .logo {
            font-size: 24px;
            font-weight: bold;
            color: #2563eb;
            margin-bottom: 10px;
        }
        .title {
            font-size: 20px;
            font-weight: bold;
            color: #1f2937;
            margin: 20px 0;
        }
        .status-badge {
            display: inline-block;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: bold;
            text-transform: uppercase;
        }
        .status-open { background-color: #fef3c7; color: #d97706; }
        .status-in-progress { background-color: #dbeafe; color: #2563eb; }
        .status-resolved { background-color: #d1fae5; color: #065f46; }
        .status-closed { background-color: #f3f4f6; color: #374151; }

        .ticket-info {
            background-color: #f8fafc;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border-left: 4px solid #2563eb;
        }
        .info-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            padding-bottom: 10px;
            border-bottom: 1px solid #e5e7eb;
        }
        .info-row:last-child {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
        }
        .label {
            font-weight: bold;
            color: #374151;
        }
        .value {
            color: #6b7280;
        }

        .message {
            background-color: #eff6ff;
            border: 1px solid #bfdbfe;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
        }
        .message-title {
            font-weight: bold;
            color: #1e40af;
            margin-bottom: 10px;
        }

        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            color: #6b7280;
            font-size: 14px;
        }
        .contact-info {
            background-color: #f8fafc;
            padding: 15px;
            border-radius: 6px;
            margin-top: 15px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">🎓 Politeknik Krakatau</div>
            <h1>Helpdesk Kampus</h1>
        </div>

        <h2 class="title">Update Status Tiket</h2>

        <div class="message">
            <div class="message-title">📧 Notifikasi Status Tiket</div>
            <p>Halo <strong>{{ $ticket->user->name }}</strong>,</p>
            <p>Status tiket Anda telah diperbarui oleh tim helpdesk kampus.</p>
        </div>

        <div class="ticket-info">
            <h3 style="margin-top: 0; color: #1f2937;">📋 Detail Tiket</h3>

            <div class="info-row">
                <span class="label">Judul Tiket:</span>
                <span class="value">{{ $ticket->title }}</span>
            </div>

            <div class="info-row">
                <span class="label">Status Lama:</span>
                <span class="status-badge status-{{ $oldStatus }}">{{ $statusLabels[$oldStatus] ?? ucfirst($oldStatus) }}</span>
            </div>

            <div class="info-row">
                <span class="label">Status Baru:</span>
                <span class="status-badge status-{{ $newStatus }}">{{ $statusLabels[$newStatus] ?? ucfirst($newStatus) }}</span>
            </div>

            <div class="info-row">
                <span class="label">Prioritas:</span>
                <span class="value">{{ $priorityLabels[$ticket->priority] ?? ucfirst($ticket->priority) }}</span>
            </div>

            <div class="info-row">
                <span class="label">Kategori:</span>
                <span class="value">{{ $categoryLabels[$ticket->category] ?? ucfirst($ticket->category) }}</span>
            </div>

            <div class="info-row">
                <span class="label">Dibuat:</span>
                <span class="value">{{ $ticket->created_at->format('d/m/Y H:i') }}</span>
            </div>

            <div class="info-row">
                <span class="label">Terakhir Update:</span>
                <span class="value">{{ $ticket->updated_at->format('d/m/Y H:i') }}</span>
            </div>

            @if($ticket->assignedAdmin)
            <div class="info-row">
                <span class="label">Ditugaskan Kepada:</span>
                <span class="value">{{ $ticket->assignedAdmin->name }}</span>
            </div>
            @endif
        </div>

        <div style="background-color: #f0f9ff; border: 1px solid #bae6fd; border-radius: 8px; padding: 20px; margin: 20px 0;">
            <h4 style="margin-top: 0; color: #0369a1;">📝 Deskripsi Tiket:</h4>
            <p style="color: #374151; margin-bottom: 0; white-space: pre-line;">{{ $ticket->description }}</p>
        </div>

        @if($newStatus === 'resolved')
        <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 20px; margin: 20px 0;">
            <h4 style="margin-top: 0; color: #166534;">✅ Tiket Telah Terselesaikan</h4>
            <p style="color: #374151; margin-bottom: 0;">Tiket Anda telah ditandai sebagai terselesaikan. Jika Anda memiliki pertanyaan lebih lanjut atau masalah belum sepenuhnya teratasi, silakan buat tiket baru.</p>
        </div>
        @elseif($newStatus === 'closed')
        <div style="background-color: #f9fafb; border: 1px solid #d1d5db; border-radius: 8px; padding: 20px; margin: 20px 0;">
            <h4 style="margin-top: 0; color: #374151;">🔒 Tiket Ditutup</h4>
            <p style="color: #374151; margin-bottom: 0;">Tiket ini telah ditutup. Jika Anda mengalami masalah serupa di masa depan, jangan ragu untuk membuat tiket baru.</p>
        </div>
        @elseif($newStatus === 'in_progress')
        <div style="background-color: #fef3c7; border: 1px solid #fcd34d; border-radius: 8px; padding: 20px; margin: 20px 0;">
            <h4 style="margin-top: 0; color: #92400e;">⚡ Tiket Sedang Diproses</h4>
            <p style="color: #374151; margin-bottom: 0;">Tim helpdesk sedang memproses tiket Anda. Kami akan memberikan update lebih lanjut segera.</p>
        </div>
        @endif

        <div class="footer">
            <div class="contact-info">
                <strong>Butuh Bantuan Lebih Lanjut?</strong><br>
                Email: helpdesk@polka.ac.id<br>
                Website: https://polka.ac.id/helpdesk
            </div>

            <p style="margin-top: 15px;">
                Email ini dikirim secara otomatis oleh sistem Helpdesk Politeknik Krakatau.<br>
                Jangan membalas email ini.
            </p>

            <p style="font-size: 12px; color: #9ca3af; margin-top: 10px;">
                © {{ date('Y') }} Politeknik Krakatau. All rights reserved.
            </p>
        </div>
    </div>
</body>
</html>