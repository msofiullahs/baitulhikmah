<script setup>
import { Link, usePage } from '@inertiajs/vue3';

const page = usePage();
</script>

<template>
    <Link href="/" class="block">
        <img :src="page.props.mosqueBranding?.logo_url || '/assets/mbh-horizontal.png'"
             :alt="page.props.mosqueBranding?.nama_masjid || 'Masjid Baitul Hikmah'"
             class="h-16 w-56 max-w-full object-contain sm:h-20 sm:w-64" />
    </Link>
</template>
