<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\Permissions;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        $users = User::with('roles:id,name')
            ->when($request->filled('q'), fn ($q) => $q->where(fn ($w) => $w
                ->where('name', 'like', '%'.$request->q.'%')->orWhere('email', 'like', '%'.$request->q.'%')))
            ->when($request->filled('role'), fn ($q) => $q->whereHas('roles', fn ($r) => $r->where('name', $request->role)))
            ->orderBy('name')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (User $u) => [
                'id' => $u->id, 'name' => $u->name, 'email' => $u->email, 'is_active' => $u->is_active,
                'roles' => $u->roles->pluck('name'), 'is_self' => $u->id === auth()->id(),
                'created_at' => $u->created_at?->toDateString(),
            ]);

        return Inertia::render('backend/users/index', [
            'users' => $users,
            'filters' => $request->only(['q', 'role']),
            'roles' => $this->assignableRoles()->pluck('name'),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('backend/users/create', $this->formData());
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);

        $user = User::create([
            'name' => $data['name'], 'email' => $data['email'], 'password' => $data['password'],
            'is_active' => $request->boolean('is_active', true), 'email_verified_at' => now(),
        ]);
        $this->syncAccess($user, $data);

        return redirect()->route('backend.users.index')->with('success', 'User created.');
    }

    public function edit(User $user): Response
    {
        $this->guardSuperAdminTarget($user);

        return Inertia::render('backend/users/edit', $this->formData() + [
            'user' => [
                'id' => $user->id, 'name' => $user->name, 'email' => $user->email, 'is_active' => $user->is_active,
                'roles' => $user->roles->pluck('name'),
                'permissions' => $user->getDirectPermissions()->pluck('name'),
                'is_self' => $user->id === auth()->id(),
            ],
        ]);
    }

    public function update(Request $request, User $user)
    {
        $this->guardSuperAdminTarget($user);
        $data = $this->validated($request, $user);

        $isSelf = $user->id === auth()->id();
        if ($isSelf && ! $request->boolean('is_active', true)) {
            return back()->withErrors(['is_active' => 'You cannot deactivate your own account.']);
        }

        // Never allow removing the last Super Admin (through role removal or deactivation).
        $stillSuper = in_array(Permissions::SUPER_ADMIN, $data['roles'] ?? [], true) && $request->boolean('is_active', true);
        if ($user->isSuperAdmin() && ! $stillSuper && $this->isLastSuperAdmin($user)) {
            return back()->withErrors(['roles' => 'This is the last active Super Admin; keep the role and keep the account active.']);
        }

        $user->update(array_filter([
            'name' => $data['name'], 'email' => $data['email'],
            'password' => $data['password'] ?? null, 'is_active' => $request->boolean('is_active', true),
        ], fn ($v) => $v !== null));
        $this->syncAccess($user, $data);

        return redirect()->route('backend.users.index')->with('success', 'User updated.');
    }

    public function destroy(User $user)
    {
        $this->guardSuperAdminTarget($user);

        if ($user->id === auth()->id()) {
            return back()->with('error', 'You cannot delete your own account.');
        }
        if ($user->isSuperAdmin() && $this->isLastSuperAdmin($user)) {
            return back()->with('error', 'You cannot delete the last Super Admin.');
        }

        $user->delete();

        return redirect()->route('backend.users.index')->with('success', 'User deleted.');
    }

    // ───────────── helpers

    private function formData(): array
    {
        return [
            'roles' => $this->assignableRoles()->map(fn (Role $r) => [
                'name' => $r->name, 'permissions' => $r->permissions->pluck('name'),
            ])->values(),
            'permissionGroups' => Permissions::grouped(),
        ];
    }

    /** Only a Super Admin may hand out (or touch) the Super Admin role. */
    private function assignableRoles()
    {
        return Role::with('permissions:id,name')->orderBy('name')->get()
            ->reject(fn (Role $r) => $r->name === Permissions::SUPER_ADMIN && ! auth()->user()->isSuperAdmin());
    }

    private function guardSuperAdminTarget(User $target): void
    {
        abort_if($target->isSuperAdmin() && ! auth()->user()->isSuperAdmin(), 403, 'Only a Super Admin can manage a Super Admin.');
    }

    private function isLastSuperAdmin(User $user): bool
    {
        return User::role(Permissions::SUPER_ADMIN)->where('is_active', true)->where('id', '!=', $user->id)->doesntExist();
    }

    private function validated(Request $request, ?User $user = null): array
    {
        $allowedRoles = $this->assignableRoles()->pluck('name')->all();

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user?->id)],
            'password' => [$user ? 'nullable' : 'required', 'confirmed', Password::min(8)],
            'roles' => ['array'],
            'roles.*' => [Rule::in($allowedRoles)],
            'permissions' => ['array'],
            'permissions.*' => [Rule::in(Permissions::all())],
            'is_active' => ['boolean'],
        ]);

        if (empty($data['password'])) {
            unset($data['password']);
        }

        return $data;
    }

    private function syncAccess(User $user, array $data): void
    {
        $roles = $data['roles'] ?? [];
        // A non-super admin editing a Super Admin is blocked above; here just keep Super Admin intact for them.
        if (! auth()->user()->isSuperAdmin() && $user->isSuperAdmin()) {
            $roles[] = Permissions::SUPER_ADMIN;
        }
        $user->syncRoles($roles);
        $user->syncPermissions($data['permissions'] ?? []);
    }
}
