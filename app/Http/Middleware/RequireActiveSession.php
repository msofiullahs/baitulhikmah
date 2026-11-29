<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class RequireActiveSession
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->routeIs('login.store')) {
            $request->merge(['remember' => false]);
        }

        $guard = Auth::guard('web');

        if ($request->cookies->has($guard->getRecallerName()) && $guard->user() && $guard->viaRemember()) {
            $guard->logoutCurrentDevice();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
        }

        return $next($request);
    }
}
