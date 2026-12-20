<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Support\Permissions;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Role;

/** Permission matrix: every role (columns) against every permission (rows). */
class PermissionController extends Controller
{
    public function index(): Response
    {
        $roles = Role::with('permissions:id,name')->orderBy('name')->get();

        return Inertia::render('backend/permissions/index', [
            'groups' => Permissions::grouped(),
            'roles' => $roles->map(fn (Role $r) => [
                'id' => $r->id, 'name' => $r->name,
                'is_super' => $r->name === Permissions::SUPER_ADMIN,
                'permissions' => $r->name === Permissions::SUPER_ADMIN ? Permissions::all() : $r->permissions->pluck('name'),
            ])->values(),
        ]);
    }

    public function update(Request $request)
    {
        $data = $request->validate([
            'matrix' => ['required', 'array'],       // role id => [permission names]
            'matrix.*' => ['array'],
            'matrix.*.*' => ['in:'.implode(',', Permissions::all())],
        ]);

        foreach (Role::whereIn('id', array_keys($data['matrix']))->get() as $role) {
            if ($role->name === Permissions::SUPER_ADMIN) {
                continue; // always has everything
            }
            $role->syncPermissions($data['matrix'][$role->id] ?? []);
        }

        return back()->with('success', 'Permissions saved.');
    }
}
