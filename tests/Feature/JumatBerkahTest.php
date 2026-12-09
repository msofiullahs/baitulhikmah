<?php

namespace Tests\Feature;

use App\Models\JumatBerkahEntry;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class JumatBerkahTest extends TestCase
{
    use RefreshDatabase;

    public function test_reports_carry_cash_forward_and_group_meals_without_donor_names(): void
    {
        $this->travelTo(Carbon::parse('2026-12-03 19:00:00', 'UTC'));
        $manager = User::factory()->create();
        $manager->assignRole(Role::create(['name' => 'Bendahara'])->givePermissionTo('manage-jumat-berkah'));
        $this->actingAs($manager);

        $past = '2026-11-20';
        $current = '2026-12-04';
        $previous = '2026-11-27';
        foreach ([
            ['friday' => $past, 'type' => 'donation', 'quantity' => 200000],
            ['friday' => $past, 'type' => 'expense', 'quantity' => 70000],
            ['friday' => $current, 'type' => 'donation', 'quantity' => 50000],
            ['friday' => $previous, 'type' => 'meal', 'quantity' => 48, 'item' => 'Es teh', 'unit' => 'Cup', 'donor' => 'Donatur Rahasia', 'donation_date' => '2026-12-03'],
            ['friday' => $previous, 'type' => 'meal', 'quantity' => 12, 'item' => 'Es Teh', 'unit' => 'cup'],
            ['friday' => $current, 'type' => 'meal', 'quantity' => 9, 'item' => 'Nasi', 'unit' => 'bungkus'],
        ] as $entry) {
            $this->post(route('jumat-berkah.store'), $entry)->assertSessionHasNoErrors()
                ->assertRedirect(route('jumat-berkah.index', ['week' => $entry['friday']]));
        }

        $this->get(route('jumat-berkah.index', ['week' => $previous]))->assertInertia(fn (Assert $page) => $page
            ->where('friday', $previous)->where('mealFriday', $previous)->where('entries.1.donor', 'Donatur Rahasia')
            ->where('entries.1.donation_date', '2026-12-03')
            ->where('entries.1.cells', ['Makanan / minuman', 'Es teh', '48 cup', '3 Desember 2026', 'Donatur Rahasia', null]));

        $pdf = $this->get(route('jumat-berkah.export.pdf', ['week' => $previous]));
        $pdf->assertOk()->assertHeader('Content-Type', 'application/pdf')->assertDownload("jumat-berkah-{$previous}.pdf");
        $this->assertStringStartsWith('%PDF-', $pdf->getContent());
        $this->get(route('jumat-berkah.export.pdf', ['week' => '2026-11-26']))->assertNotFound();

        $this->get(route('public.jumat-berkah'))->assertInertia(fn (Assert $page) => $page
            ->where('friday', $current)
            ->where('summary.opening', 130000)
            ->where('summary.closing', 180000)
            ->where('mealFriday', $previous)
            ->where('meals', [['item' => 'Es teh', 'unit' => 'cup', 'quantity' => 60]])
            ->missing('entries'))->assertDontSee('Donatur Rahasia');

        $this->get(route('public.jumat-berkah', ['week' => $past]))->assertInertia(fn (Assert $page) => $page
            ->where('summary.incoming', 200000)->where('summary.expenses', 70000)
            ->where('mealFriday', '2026-11-13')->has('meals', 0));

        $pastExpense = JumatBerkahEntry::where('type', 'expense')->firstOrFail();
        $this->put(route('jumat-berkah.update', $pastExpense), ['friday' => $past, 'type' => 'expense', 'quantity' => 80000])
            ->assertSessionHasNoErrors();
        $this->get(route('public.jumat-berkah'))->assertInertia(fn (Assert $page) => $page->where('summary.opening', 120000));

        $this->delete(route('jumat-berkah.destroy', $pastExpense))->assertRedirect();
        $this->get(route('public.jumat-berkah'))->assertInertia(fn (Assert $page) => $page->where('summary.opening', 200000));
    }

    public function test_manager_must_enter_a_friday_and_meal_details_and_other_users_cannot_write(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user)->post(route('jumat-berkah.store'))->assertForbidden();
        $this->get(route('jumat-berkah.index'))->assertForbidden();
        $this->get(route('jumat-berkah.export.pdf'))->assertForbidden();
        $this->get(route('public.jumat-berkah', ['week' => '2026-02-31']))->assertNotFound();

        $user->assignRole(Role::create(['name' => 'Ketua', 'guard_name' => 'web'])->givePermissionTo('manage-jumat-berkah'));
        $this->post(route('jumat-berkah.store'), ['friday' => '2025-10-02', 'type' => 'meal', 'quantity' => 1, 'donation_date' => '2999-01-01'])
            ->assertSessionHasErrors(['friday', 'item', 'unit', 'donation_date']);
        $this->assertDatabaseCount('jumat_berkah_entries', 0);
    }

    public function test_role_dashboard_grants_and_revokes_jumat_berkah_access(): void
    {
        $permission = Permission::findByName('manage-jumat-berkah', 'web');
        $operator = User::factory()->create()->givePermissionTo(Permission::create([
            'name' => 'manage-roles', 'guard_name' => 'web',
        ]));
        $customRole = Role::create(['name' => 'Tim Jumat', 'guard_name' => 'web']);
        $member = User::factory()->create()->assignRole($customRole);

        $this->actingAs($operator)->get(route('roles.index'))->assertInertia(fn (Assert $page) => $page
            ->where('permissions', fn ($permissions) => $permissions->contains(
                fn ($item) => $item['id'] === $permission->id && $item['display_name'] === 'Kelola Jumat Berkah'
            )));
        $this->post(route('roles.permissions.add', $customRole), ['permission_id' => $permission->id])->assertRedirect();
        $this->actingAs($member->fresh())->get(route('jumat-berkah.index'))->assertInertia(fn (Assert $page) => $page
            ->where('auth.user.canManageJumatBerkah', true));

        $this->actingAs($operator->fresh())->delete(route('roles.permissions.remove', [$customRole, $permission]))->assertRedirect();
        $this->actingAs($member->fresh())->get(route('jumat-berkah.index'))->assertForbidden();
        $this->post(route('jumat-berkah.store'))->assertForbidden();
    }
}
