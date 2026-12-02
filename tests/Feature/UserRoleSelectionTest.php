<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class UserRoleSelectionTest extends TestCase
{
    use RefreshDatabase;

    public function test_database_role_can_be_selected_for_user_creation_and_editing(): void
    {
        $manager = User::factory()->create()->givePermissionTo(
            Permission::findOrCreate('manage-users', 'web')
        );
        $humas = Role::create(['name' => 'Humas & Kemasyarakatan', 'guard_name' => 'web']);
        $humas->display_name = 'Sie Humas';
        $humas->save();
        $education = Role::create(['name' => 'Pendidikan', 'guard_name' => 'web']);
        $foreign = Role::create(['name' => 'Foreign role', 'guard_name' => 'api']);
        $this->actingAs($manager);

        $this->get(route('users.index'))->assertInertia(fn (Assert $page) => $page
            ->where('roles', fn ($roles) => $roles->contains(
                fn ($role) => $role['name'] === $humas->name && $role['display_name'] === 'Sie Humas'
            ) && ! $roles->contains('name', $foreign->name)));

        $data = ['name' => 'Test User', 'username' => 'humas_fixture', 'role' => $humas->name];
        $this->post(route('users.store'), $data + [
            'password' => 'TestPassword123!', 'password_confirmation' => 'TestPassword123!',
        ])->assertSessionHasNoErrors()->assertRedirect(route('users.index'));
        $user = User::where('username', 'humas_fixture')->firstOrFail();
        $this->assertTrue($user->hasRole($humas));

        $this->put(route('users.update', $user), array_replace($data, ['role' => $education->name]))
            ->assertSessionHasNoErrors()->assertRedirect(route('users.index'));
        $this->assertTrue($user->fresh()->hasRole($education));

        $this->get(route('users.index', ['role' => $education->name]))->assertInertia(fn (Assert $page) => $page
            ->where('users.total', 1)->where('users.data.0.username', $user->username));
    }
}
