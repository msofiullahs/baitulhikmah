<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Tests\TestCase;

class SessionInactivityTest extends TestCase
{
    use RefreshDatabase;

    public function test_active_session_is_refreshed_before_one_week(): void
    {
        $this->configureDatabaseSessions();
        $sessionId = $this->storeSession(now()->subWeek()->addMinute()->timestamp);

        $this->withCookie(config('session.cookie'), $sessionId)->get('/user/profile')->assertOk();

        $this->assertGreaterThan(now()->subMinute()->timestamp, DB::table('sessions')->where('id', $sessionId)->value('last_activity'));
    }

    public function test_session_expires_after_one_week_even_with_a_remember_cookie(): void
    {
        $this->configureDatabaseSessions();
        $user = User::factory()->create(['remember_token' => Str::random(60)]);
        $sessionId = $this->storeSession(now()->subWeek()->subMinute()->timestamp, $user);
        $remember = implode('|', [$user->id, $user->getRememberToken(), $user->getAuthPassword()]);

        $this->withCookie(config('session.cookie'), $sessionId)
            ->withCookie(Auth::guard('web')->getRecallerName(), $remember)
            ->get('/user/profile')
            ->assertRedirect(route('login'));

        $this->assertGuest('web');
    }

    private function configureDatabaseSessions(): void
    {
        $this->assertSame(10080, config('session.lifetime'));
        config(['session.driver' => 'database']);
        app('session')->forgetDrivers();
        app()->forgetInstance('session.store');
        Auth::forgetGuards();
    }

    private function storeSession(int $lastActivity, ?User $user = null): string
    {
        $user ??= User::factory()->create();
        $response = $this->post(route('login.store'), ['username' => $user->username, 'password' => 'password', 'remember' => true]);
        $response->assertSessionHasNoErrors();
        $this->assertAuthenticatedAs($user, 'web');
        $response->assertCookieMissing(Auth::guard('web')->getRecallerName());

        $cookie = $response->getCookie(config('session.cookie'));
        $this->assertNotNull($cookie);
        $sessionId = $cookie->getValue();
        $this->assertSame(1, DB::table('sessions')->where('id', $sessionId)->update(['last_activity' => $lastActivity]));

        $this->configureDatabaseSessions();

        return $sessionId;
    }
}
