<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        @php($site = \App\Models\SiteSetting::forFrontend())
        <title inertia>{{ $site['site_name'] }}@if($site['tagline']) - {{ $site['tagline'] }}@endif</title>
        @if($site['tagline'])<meta name="description" content="{{ $site['site_name'] }} - {{ $site['tagline'] }}">@endif

        <link rel="icon" type="image/png" href="{{ getPublicUrl('assets/images/logo/favicon.png') }}">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

        @routes
        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
