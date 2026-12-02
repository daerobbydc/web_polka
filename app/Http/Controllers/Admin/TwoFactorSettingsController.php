<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use PragmaRX\Google2FAQRCode\Google2FA;
use App\Models\Setting;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TwoFactorSettingsController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $google2fa = new Google2FA();
        $settings = Setting::allAsArray();

        $qrCodeUrl = null;
        $secretKey = null;

        if (!$user->two_factor_enabled) {
            if (!$user->two_factor_secret) {
                $user->two_factor_secret = $google2fa->generateSecretKey();
                $user->save();
            }

            $qrCodeUrl = $google2fa->getQRCodeInline(
                config('app.name'),
                $user->email,
                $user->two_factor_secret
            );
            $secretKey = $user->two_factor_secret;
        }

        return Inertia::render('Admin/Settings/TwoFactor', compact('user', 'qrCodeUrl', 'secretKey', 'settings'));
    }

    public function enable(Request $request)
    {
        $user = Auth::user();
        $google2fa = new Google2FA();

        $request->validate([
            'code' => 'required|string',
        ]);

        $valid = $google2fa->verifyKey($user->two_factor_secret, $request->code);

        if ($valid) {
            $user->two_factor_enabled = true;
            $user->save();

            return back()->with('success', 'Autentikasi Dua Faktor berhasil diaktifkan.');
        }

        return back()->withErrors(['code' => 'Kode yang Anda masukkan tidak valid.']);
    }

    public function disable(Request $request)
    {
        $user = Auth::user();
        $user->two_factor_enabled = false;
        $user->two_factor_secret = null;
        $user->save();

        return back()->with('success', 'Autentikasi Dua Faktor berhasil dinonaktifkan.');
    }
}
