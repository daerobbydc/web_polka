<?php

use Livewire\Volt\Component;
use App\Models\Contact;
use Illuminate\Support\Facades\RateLimiter;

new class extends Component {
    public $firstName = '';
    public $lastName = '';
    public $email = '';
    public $phone = '';
    public $subject = '';
    public $message = '';
    public $success = false;

    protected $rules = [
        'firstName' => 'required|min:2',
        'lastName' => 'required|min:2',
        'email' => 'required|email',
        'phone' => 'nullable|numeric',
        'subject' => 'required|min:5',
        'message' => 'required|min:10',
    ];

    public function submit()
    {
        $this->validate();

        // Rate limiting
        $executed = RateLimiter::attempt(
            'send-message:'.request()->ip(),
            $perMinute = 5,
            function() {
                Contact::create([
                    'first_name' => $this->firstName,
                    'last_name' => $this->lastName,
                    'email' => $this->email,
                    'phone' => $this->phone,
                    'subject' => $this->subject,
                    'message' => $this->message,
                ]);
            }
        );

        if (!$executed) {
            $this->addError('email', 'Terlalu banyak pengiriman pesan. Silakan coba lagi nanti.');
            return;
        }

        $this->success = true;
        $this->reset(['firstName', 'lastName', 'email', 'phone', 'subject', 'message']);
        
        // Dispatch success toast
        $this->dispatch('toast', message: 'Pesan Anda berhasil dikirim!', type: 'success');
    }
}; ?>

<div class="card-modern p-6 md:p-8 relative overflow-hidden">
    @if($success)
        <div class="text-center py-8 animate-fadeIn">
            <div class="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-2">Terima Kasih!</h3>
            <p class="text-slate-600 mb-6">Pesan Anda telah berhasil dikirim. Kami akan segera menghubungi Anda kembali.</p>
            <button wire:click="$set('success', false)" class="btn btn-primary btn-sm">Kirim Pesan Lain</button>
        </div>
    @else
        <form wire:submit.prevent="submit" class="space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
                <div class="form-group">
                    <label class="form-label">Nama Depan</label>
                    <input type="text" wire:model="firstName" class="form-input @error('firstName') border-red-500 @enderror" placeholder="John">
                    @error('firstName') <span class="text-xs text-red-500 mt-1">{{ $message }}</span> @enderror
                </div>
                <div class="form-group">
                    <label class="form-label">Nama Belakang</label>
                    <input type="text" wire:model="lastName" class="form-input @error('lastName') border-red-500 @enderror" placeholder="Doe">
                    @error('lastName') <span class="text-xs text-red-500 mt-1">{{ $message }}</span> @enderror
                </div>
            </div>

            <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" wire:model="email" class="form-input @error('email') border-red-500 @enderror" placeholder="john@example.com">
                @error('email') <span class="text-xs text-red-500 mt-1">{{ $message }}</span> @enderror
            </div>

            <div class="form-group">
                <label class="form-label">Nomor Telepon</label>
                <input type="tel" wire:model="phone" class="form-input @error('phone') border-red-500 @enderror" placeholder="08123456789">
                @error('phone') <span class="text-xs text-red-500 mt-1">{{ $message }}</span> @enderror
            </div>

            <div class="form-group">
                <label class="form-label">Subjek</label>
                <input type="text" wire:model="subject" class="form-input @error('subject') border-red-500 @enderror" placeholder="Pertanyaan tentang...">
                @error('subject') <span class="text-xs text-red-500 mt-1">{{ $message }}</span> @enderror
            </div>

            <div class="form-group">
                <label class="form-label">Pesan</label>
                <textarea wire:model="message" rows="4" class="form-textarea @error('message') border-red-500 @enderror" placeholder="Tulis pesan Anda di sini..."></textarea>
                @error('message') <span class="text-xs text-red-500 mt-1">{{ $message }}</span> @enderror
            </div>

            <button type="submit" class="btn btn-primary w-full" wire:loading.attr="disabled">
                <span wire:loading.remove>
                    <svg class="w-5 h-5 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                    Kirim Pesan
                </span>
                <span wire:loading>
                    <svg class="animate-spin h-5 w-5 mr-1 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Mengirim...
                </span>
            </button>
        </form>
    @endif
</div>
