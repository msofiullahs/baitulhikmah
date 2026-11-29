<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

class RecordDashboardActivity
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        if (! $request->isMethodSafe() && $response->getStatusCode() < 400
            && in_array('success', $request->session()->get('_flash.new', []), true)
            && $request->user()) {
            $route = $request->route()->getName();
            $event = match (true) {
                $request->isMethod('DELETE') => 'deleted',
                Str::endsWith($route, '.store') => 'created',
                default => 'updated',
            };

            activity('dashboard')
                ->causedBy($request->user())
                ->event($event)
                ->withProperties([
                    'route' => $route,
                    'actor_name' => $request->user()->name,
                ])
                ->log($request->session()->get('success'));
        }

        return $response;
    }
}
