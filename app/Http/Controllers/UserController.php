<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules;
use Laravel\Fortify\Contracts\UpdatesUserProfileInformation;

class UserController extends Controller
{
    public function showProfile()
    {
        return Inertia::render('Profile/Show', [
            'sessions' => [], // Bisa ditambah jika pakai session management
        ]);
    }

    public function updateProfileInformation(Request $request, UpdatesUserProfileInformation $updater)
    {
        $updater->update(auth()->user(), $request->all());

        return redirect()->back()->with('success', 'Profil berhasil diperbarui.');
    }

    public function updatePassword(Request $request)
    {
        $validated = $request->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        auth()->user()->update([
            'password' => Hash::make($validated['password']),
        ]);

        return redirect()->back()->with('success', 'Password berhasil diperbarui.');
    }

    public function index(Request $request)
    {
        $search = trim($request->string('search')->toString());
        $role = $request->string('role')->toString();

        return Inertia::render('Users/Index', [
            'users' => User::with('roles')
                ->when($search !== '', fn ($query) => $query->where(fn ($query) => $query
                    ->where('name', 'like', '%'.$search.'%')
                    ->orWhere('username', 'like', '%'.$search.'%')))
                ->when($role !== '', fn ($query) => $query->whereHas('roles', fn ($query) =>
                    $query->where('name', $role)->where('guard_name', 'web')))
                ->latest()->paginate(15)->withQueryString(),
            'roles' => Role::where('guard_name', 'web')->orderBy('name')->get(['id', 'name', 'display_name']),
            'filters' => ['search' => $search, 'role' => $role],
        ]);
    }

    public function create()
    {
        return Inertia::render('Users/Create', [
            'roles' => Role::where('guard_name', 'web')->where('name', '!=', 'Super Admin')->orderBy('name')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'username' => 'required|string|max:50|unique:users,username', // <-- TAMBAH INI
            'email' => 'nullable|email|unique:users,email', // <-- UBAH JADI NULLABLE
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'role' => ['required', 'string', Rule::exists('roles', 'name')->where('guard_name', 'web')->whereNot('name', 'Super Admin')],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'username' => $validated['username'], // <-- TAMBAH INI
            'email' => $validated['email'] ?? null,
            'password' => Hash::make($validated['password']),
            'is_active' => true,
        ]);

        $user->syncRoles([$validated['role']]);

        return redirect()->route('users.index')->with('success', 'User berhasil ditambahkan.');
    }

    public function edit(User $user)
    {
        return Inertia::render('Users/Edit', [
            'user' => $user->load('roles'),
            'roles' => Role::where('guard_name', 'web')->where('name', '!=', 'Super Admin')->orderBy('name')->get(),
        ]);
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'username' => 'required|string|max:50|unique:users,username,' . $user->id,
            'email' => 'nullable|email|unique:users,email,' . $user->id,
            'password' => $request->filled('password') ? ['confirmed', Rules\Password::defaults()] : '',
            'role' => ['required', 'string', Rule::exists('roles', 'name')->where('guard_name', 'web')->whereNot('name', 'Super Admin')],
            'is_active' => 'boolean',
        ]);

        $user->update([
            'name' => $validated['name'],
            'username' => $validated['username'],
            'email' => $validated['email'] ?? null,
            'is_active' => $validated['is_active'] ?? true,
        ]);

        if ($request->filled('password')) {
            $user->update(['password' => Hash::make($validated['password'])]);
        }

        $user->syncRoles([$validated['role']]);

        return redirect()->route('users.index')->with('success', 'User berhasil diperbarui.');
    }

    public function destroy(User $user)
    {
        // Prevent deleting Super Admin
        if ($user->hasRole('Super Admin')) {
            return back()->with('error', 'Tidak dapat menghapus Super Admin.');
        }

        $user->delete();
        return redirect()->route('users.index')->with('success', 'User berhasil dihapus.');
    }
}