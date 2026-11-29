<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class DashboardActivityTest extends TestCase
{
    use RefreshDatabase;

    public function test_super_admin_changes_are_logged_and_displayed_with_the_actor(): void
    {
        $admin = User::factory()->create(['name' => 'Administrator Uji']);
        $role = Role::findOrCreate('Super Admin', 'web');
        $role->givePermissionTo(Permission::findOrCreate('manage-settings', 'web'));
        $admin->assignRole($role);
        $this->actingAs($admin);

        $this->post(route('settings.general.update'), ['kop_surat' => 'Contoh'])
            ->assertRedirect()
            ->assertSessionHasNoErrors();
        $this->post(route('settings.general.update'), ['warna_tema' => 'invalid'])
            ->assertSessionHasErrors('warna_tema');

        $this->assertDatabaseCount('activity_log', 1);
        $this->assertDatabaseHas('activity_log', [
            'log_name' => 'dashboard',
            'causer_id' => $admin->id,
            'event' => 'updated',
        ]);

        $this->get(route('settings.index'))->assertInertia(fn (Assert $page) => $page
            ->where('canViewAuditLog', true)
            ->has('auditLogs', 1)
            ->where('auditLogs.0.actor', 'Administrator Uji')
            ->where('auditLogs.0.description', 'Pengaturan umum berhasil disimpan.'));
    }

    public function test_profile_changes_are_logged_and_the_page_declares_indonesian(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $this->get(route('profile.show'))->assertOk()->assertSee('lang="id"', false);
        $this->put(route('user-profile-information.update'), [
            'name' => 'Nama Baru',
            'username' => 'nama-baru',
            'email' => $user->email,
        ])->assertSessionHasNoErrors();

        $this->assertSame('nama-baru', $user->fresh()->username);
        $this->assertDatabaseHas('activity_log', [
            'causer_id' => $user->id,
            'description' => 'Profil berhasil diperbarui.',
        ]);
    }

    public function test_settings_access_alone_does_not_reveal_the_log(): void
    {
        $user = User::factory()->create();
        $user->givePermissionTo(Permission::findOrCreate('manage-settings', 'web'));
        $this->actingAs($user);

        $this->post(route('settings.general.update'), ['kop_surat' => 'Contoh'])
            ->assertRedirect()
            ->assertSessionHasNoErrors();
        $this->assertDatabaseCount('activity_log', 1);

        $this->get(route('settings.index'))->assertInertia(fn (Assert $page) => $page
            ->where('canViewAuditLog', false)
            ->has('auditLogs', 0));
    }
}
