<?php

use Illuminate\Database\Migrations\Migration;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

return new class extends Migration
{
    public function up(): void
    {
        $permission = Permission::firstOrCreate(
            ['name' => 'manage-jumat-berkah', 'guard_name' => 'web'],
            [
                'display_name' => 'Kelola Jumat Berkah',
                'description' => 'Lihat laporan internal serta tambah, ubah, dan hapus catatan Jumat Berkah.',
            ],
        );

        Role::where('guard_name', 'web')
            ->whereIn('name', ['Super Admin', 'Ketua', 'Wakil Ketua', 'Bendahara'])
            ->get()
            ->each(fn (Role $role) => $role->givePermissionTo($permission));
    }

    public function down(): void
    {
        Permission::where('name', 'manage-jumat-berkah')->where('guard_name', 'web')->first()?->delete();
    }
};
