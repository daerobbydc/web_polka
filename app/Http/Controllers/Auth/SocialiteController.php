<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Exception;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Support\Str;

class SocialiteController extends Controller
{
    /**
     * Redirect to Google
     */
    public function redirectToGoogle()
    {
        return Socialite::driver('google')->redirect();
    }

    /**
     * Handle Google Callback
     */
    public function handleGoogleCallback()
    {
        try {
            $googleUser = Socialite::driver('google')->user();
            
            // Check if user already exists with this google_id
            $user = User::where('google_id', $googleUser->id)->first();

            if ($user) {
                // Update avatar if changed
                $user->update([
                    'avatar' => $googleUser->avatar,
                ]);
            } else {
                // Check if user exists with the same email
                $user = User::where('email', $googleUser->email)->first();

                if ($user) {
                    // Link google_id to existing user
                    $user->update([
                        'google_id' => $googleUser->id,
                        'avatar' => $googleUser->avatar,
                    ]);
                } else {
                    // Email not registered
                    return redirect()->route('login')->with('error', 'Email Google Anda (' . $googleUser->email . ') tidak terdaftar di sistem. Silakan hubungi administrator.');
                }
            }

            Auth::login($user);

            // Redirect based on role
            if ($user->hasRole('admin') || $user->hasRole('editor')) {
                return redirect()->route('admin.dashboard');
            }

            return redirect()->route('home');

        } catch (Exception $e) {
            \Log::error('Google Auth Error: ' . $e->getMessage());
            return redirect()->route('login')->with('error', 'Gagal login menggunakan Google. Silakan coba lagi.');
        }
    }
}
