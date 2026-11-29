<script setup>
import { Head, Link } from '@inertiajs/vue3';
import PublicLayout from '@/Layouts/PublicLayout.vue';

defineProps({
  announcement: { type: Object, required: true },
});
</script>

<template>
  <PublicLayout>
    <Head :title="announcement.judul" />
    <div class="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <Link :href="route('public.announcements')" class="mb-6 inline-block font-semibold text-primary hover:underline">
        ← Semua Pengumuman
      </Link>
      <article class="overflow-hidden rounded-xl bg-white shadow-sm">
        <img v-if="announcement.gambar" :src="announcement.gambar" :alt="announcement.judul"
             class="max-h-[32rem] w-full object-contain" />
        <div class="p-5 sm:p-8">
          <p v-if="announcement.published_at" class="mb-2 text-sm text-gray-500">{{ announcement.published_at }}</p>
          <h1 class="break-words text-2xl font-bold text-gray-900 sm:text-4xl">{{ announcement.judul }}</h1>
          <div class="mt-5 whitespace-pre-wrap break-words leading-relaxed text-gray-700">{{ announcement.isi }}</div>
        </div>
      </article>
    </div>
  </PublicLayout>
</template>
