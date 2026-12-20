<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** Lets only active staff (anyone with a role or permission) into the backend; routes then check specific permissions. */
class EnsureUserIsAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        abort_unless($request->user()?->canAccessBackend(), 403, 'You do not have access to the admin panel.');

        return $next($request);
    }
}
