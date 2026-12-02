<?php

use Illuminate\Database\Migrations\Migration;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

return new class extends Migration
{
    public function up(): void
    {
        $permission = Permission::where('name', 'manage-jumat-berkah')
            ->where('guard_name', 'web')
            ->first();

        if ($permission === null) {
            // Explicit attributes avoid Eloquent's column metadata query on older MySQL servers.
            $permission = new Permission;
            $permission->name = 'manage-jumat-berkah';
            $permission->guard_name = 'web';
            $permission->display_name = 'Kelola Jumat Berkah';
            $permission->description = 'Lihat laporan internal serta tambah, ubah, dan hapus catatan Jumat Berkah.';
            $permission->save();
        }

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
