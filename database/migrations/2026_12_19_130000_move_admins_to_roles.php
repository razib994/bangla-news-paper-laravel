<?php

use App\Support\Permissions;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('is_active')->default(true)->after('password');
        });

        // Anyone who could log in to the backend before becomes a Super Admin, so nobody is locked out.
        $role = Role::firstOrCreate(['name' => Permissions::SUPER_ADMIN, 'guard_name' => 'web']);
        DB::table('users')->where('is_admin', true)->pluck('id')->each(fn ($id) => DB::table('model_has_roles')->insertOrIgnore([
            'role_id' => $role->id, 'model_type' => 'App\\Models\\User', 'model_id' => $id,
        ]));

        Schema::table('users', fn (Blueprint $table) => $table->dropColumn('is_admin'));
        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('is_admin')->default(false)->after('password');
        });
        $role = Role::where('name', Permissions::SUPER_ADMIN)->first();
        if ($role) {
            DB::table('users')->whereIn('id', DB::table('model_has_roles')->where('role_id', $role->id)->pluck('model_id'))->update(['is_admin' => true]);
        }
        Schema::table('users', fn (Blueprint $table) => $table->dropColumn('is_active'));
    }
};
