<!DOCTYPE html>
@php($seo = $page['props']['seo'] ?? null)
<html lang="{{ $seo ? 'id' : str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <link rel="icon" type="image/png" href="{{ asset('favicon/favicon-96x96.png') }}" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="{{ asset('favicon/favicon.svg') }}" />
        <link rel="shortcut icon" href="{{ asset('favicon/favicon.ico') }}" />
        <link rel="apple-touch-icon" sizes="180x180" href="{{ asset('favicon/apple-touch-icon.png') }}" />
        <meta name="apple-mobile-web-app-title" content="Masjid Baitul Hikmah" />
        <link rel="manifest" href="{{ asset('favicon/site.webmanifest') }}" />

        <!-- Scripts -->
        @routes
        @vite(['resources/js/app.js', "resources/js/Pages/{$page['component']}.vue"])
        @inertiaHead
        @unless ($__inertiaSsrResponse)
            <title inertia>{{ $seo['title'] ?? config('app.name', 'Laravel') }}</title>
            @if ($seo)
                <link inertia="canonical" rel="canonical" href="{{ $seo['tags']['og:url'] }}">
                @foreach ($seo['tags'] as $key => $content)
                    <meta inertia="{{ $key }}" {{ str_starts_with($key, 'og:') ? 'property' : 'name' }}="{{ $key }}" content="{{ $content }}">
                @endforeach
            @endif
        @endunless
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
