<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Carbon\Carbon;
use App\Models\Setting;
use Inertia\Inertia;

class LoginController extends Controller
{
    public function showLoginForm()
    {
        $settings = Setting::allAsArray();
        return Inertia::render('Auth/Login', [
            'settings' => $settings,
        ]);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $credentials = $request->only('email', 'password');
        $remember = $request->has('remember');

        if (Auth::validate($credentials)) {
            $user = \App\Models\User::where('email', $request->email)->first();

            // Only require 2FA for admin and editor roles AND if enabled
            if (($user->hasRole('admin') || $user->hasRole('editor')) && $user->two_factor_enabled) {
                // Store user ID in session temporarily
                session(['auth.2fa_user_id' => $user->id, 'auth.2fa_remember' => $remember]);

                return redirect()->route('login.2fa.index');
            }

            // Normal login
            if (Auth::attempt($credentials, $remember)) {
                $request->session()->regenerate();

                if ($user->hasRole('admin') || $user->hasRole('editor')) {
                    return redirect()->intended(route('admin.dashboard'))->with('success', 'Selamat datang kembali!');
                }

                return redirect()->intended('/')->with('success', 'Selamat datang kembali!');
            }
        }

        return back()->withErrors([
            'email' => 'Kredensial yang diberikan tidak cocok dengan data kami.',
        ])->withInput($request->only('email', 'remember'));
    }

    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}