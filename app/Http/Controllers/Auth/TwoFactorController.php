<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use PragmaRX\Google2FAQRCode\Google2FA;
use App\Models\Setting;
use Carbon\Carbon;
use Inertia\Inertia;

class TwoFactorController extends Controller
{
    public function index()
    {
        if (!session()->has('auth.2fa_user_id')) {
            return redirect()->route('login');
        }

        $settings = Setting::allAsArray();
        return Inertia::render('Auth/TwoFactor', [
            'settings' => $settings,
        ]);
    }

    public function verify(Request $request)
    {
        $request->validate([
            'two_factor_code' => 'required|string',
        ]);

        $userId = session('auth.2fa_user_id');
        $user = \App\Models\User::findOrFail($userId);
        $google2fa = new Google2FA();

        $valid = $google2fa->verifyKey($user->two_factor_secret, $request->two_factor_code, 1);

        if ($valid) {
            Auth::login($user, session('auth.2fa_remember', false));
            session()->forget(['auth.2fa_user_id', 'auth.2fa_remember']);

            if ($user->hasRole('admin') || $user->hasRole('editor')) {
                return redirect()->route('admin.dashboard')->with('success', 'Verifikasi berhasil! Selamat datang kembali.');
            }

            return redirect('/')->with('success', 'Verifikasi berhasil! Selamat datang kembali.');
        }

        return back()
            ->with('error', 'Kode verifikasi tidak valid. Silakan periksa kembali aplikasi authenticator Anda.')
            ->withErrors(['two_factor_code' => 'Kode yang Anda masukkan tidak valid.']);
    }

    public function resend()
    {
        return back()->with('error', 'Metode autentikasi ini tidak mendukung pengiriman ulang kode. Silakan gunakan aplikasi authenticator Anda.');
    }
}
