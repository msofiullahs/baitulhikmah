<?php

namespace Tests\Feature;

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_screen_can_be_rendered(): void
    {
        $response = $this->get('/login');

        $response->assertStatus(200);
    }

    public function test_login_uses_the_public_mosque_logo_and_indonesian_errors(): void
    {
        Setting::set('masjid.logo_url', '/storage/masjid/logo.png', 'masjid');
        $this->get(route('login'))
            ->assertSee('lang="id"', false)
            ->assertInertia(fn (Assert $page) => $page
                ->component('Auth/Login')
                ->where('mosqueBranding.logo_url', '/storage/masjid/logo.png'));

        $this->post(route('login.store'), ['username' => 'unknown-user', 'password' => 'wrong-password'])
            ->assertSessionHasErrors(['username' => 'Nama pengguna atau kata sandi salah.']);
    }

    public function test_users_can_authenticate_using_the_login_screen(): void
    {
        $user = User::factory()->create();

        $response = $this->post('/login', [
            'email' => $user->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('dashboard', absolute: false));
    }

    public function test_users_can_not_authenticate_with_invalid_password(): void
    {
        $user = User::factory()->create();

        $this->post('/login', [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
    }
}
