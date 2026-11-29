<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;

class PasswordRecoveryController extends Controller
{
    public function create(Request $request)
    {
        return Inertia::render('Auth/ForgotPassword', [
            'status' => $request->session()->get('status'),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate(['username' => 'required|string|max:50']);
        $user = User::where('username', $validated['username'])->first();

        if ($user) {
            try {
                Mail::raw(
                    "Permintaan reset password untuk username: {$user->username}.\nVerifikasi identitas pengguna sebelum membantu mengatur ulang password.",
                    fn ($message) => $message
                        ->to('admin@baitulhikmahkebonsari.com')
                        ->subject('Permintaan reset password Baitul Hikmah'),
                );
            } catch (TransportExceptionInterface $exception) {
                report($exception);
            }
        }

        return back()->with('status', 'Jika akun ditemukan, permintaan diteruskan ke admin. Hubungi admin jika Anda masih memerlukan bantuan.');
    }
}
