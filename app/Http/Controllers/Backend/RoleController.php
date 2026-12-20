<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Support\Permissions;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('backend/roles/index', [
            'roles' => Role::withCount(['users', 'permissions'])->orderBy('name')->get()->map(fn (Role $r) => [
                'id' => $r->id, 'name' => $r->name, 'users_count' => $r->users_count,
                'permissions_count' => $r->name === Permissions::SUPER_ADMIN ? count(Permissions::all()) : $r->permissions_count,
                'is_super' => $r->name === Permissions::SUPER_ADMIN,
            ]),
            'total' => count(Permissions::all()),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('backend/roles/create', ['permissionGroups' => Permissions::grouped()]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        $role = Role::create(['name' => $data['name'], 'guard_name' => 'web']);
        $role->syncPermissions($data['permissions'] ?? []);

        return redirect()->route('backend.roles.index')->with('success', 'Role created.');
    }

    public function edit(Role $role): Response
    {
        return Inertia::render('backend/roles/edit', [
            'role' => [
                'id' => $role->id, 'name' => $role->name,
                'is_super' => $role->name === Permissions::SUPER_ADMIN,
                'permissions' => $role->name === Permissions::SUPER_ADMIN ? Permissions::all() : $role->permissions->pluck('name'),
            ],
            'permissionGroups' => Permissions::grouped(),
        ]);
    }

    public function update(Request $request, Role $role)
    {
        abort_if($role->name === Permissions::SUPER_ADMIN, 403, 'The Super Admin role cannot be changed.');

        $data = $this->validated($request, $role);
        $role->update(['name' => $data['name']]);
        $role->syncPermissions($data['permissions'] ?? []);

        return redirect()->route('backend.roles.index')->with('success', 'Role updated.');
    }

    public function destroy(Role $role)
    {
        if ($role->name === Permissions::SUPER_ADMIN) {
            return back()->with('error', 'The Super Admin role cannot be deleted.');
        }
        if ($role->users()->exists()) {
            return back()->with('error', "Cannot delete: {$role->users()->count()} user(s) still have this role.");
        }

        $role->delete();

        return redirect()->route('backend.roles.index')->with('success', 'Role deleted.');
    }

    private function validated(Request $request, ?Role $role = null): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:60', Rule::unique('roles', 'name')->where('guard_name', 'web')->ignore($role?->id),
                Rule::notIn([Permissions::SUPER_ADMIN])],
            'permissions' => ['array'],
            'permissions.*' => [Rule::in(Permissions::all())],
        ]);
    }
}
