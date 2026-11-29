<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class PasswordResetTest extends TestCase
{
    use RefreshDatabase;

    public function test_forgot_password_screen_can_be_rendered(): void
    {
        $this->get(route('password.request'))->assertOk();
    }

    public function test_known_username_sends_only_an_admin_notice_without_a_reset_link(): void
    {
        config(['mail.default' => 'array']);
        $user = User::factory()->create(['email' => null]);

        $this->from(route('password.request'))
            ->post(route('password.email'), ['username' => $user->username])
            ->assertRedirect(route('password.request'))
            ->assertSessionHas('status');

        $messages = Mail::getSymfonyTransport()->messages();
        $this->assertCount(1, $messages);
        $message = $messages->first()->getOriginalMessage();
        $this->assertSame(['admin@baitulhikmahkebonsari.com'], array_map(fn ($address) => $address->getAddress(), $message->getTo()));
        $this->assertStringContainsString($user->username, $message->getTextBody());
        $this->assertStringNotContainsString('http', $message->getTextBody());
        $this->assertDatabaseCount('password_reset_tokens', 0);
        $this->assertFalse(app('router')->has('password.update'));
    }

    public function test_unknown_username_gets_the_same_status_without_sending_mail(): void
    {
        config(['mail.default' => 'array']);
        $user = User::factory()->create();
        $this->post(route('password.email'), ['username' => $user->username]);
        $status = session('status');
        Mail::getSymfonyTransport()->flush();

        $this->post(route('password.email'), ['username' => 'unknown-account'])
            ->assertSessionHas('status', $status);

        $this->assertCount(0, Mail::getSymfonyTransport()->messages());
    }
}
