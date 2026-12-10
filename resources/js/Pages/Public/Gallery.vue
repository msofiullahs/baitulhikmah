<script setup>
import PublicLayout from '@/Layouts/PublicLayout.vue';
import Pagination from '@/Components/Pagination.vue';

defineProps({ photos: Object });
</script>

<template>
  <PublicLayout>
    <section class="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold text-[#0d5c3e] sm:text-4xl">Galeri</h1>
      <p class="mt-2 text-gray-600">Foto dan video kegiatan masjid.</p>

      <p v-if="!photos.data.length" class="mt-8 rounded-xl border bg-white p-8 text-center text-gray-600">
        Belum ada foto atau video di galeri.
      </p>
      <div v-else class="mt-8 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <figure v-for="photo in photos.data" :key="photo.id" class="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <a v-if="photo.image_url" :href="photo.image_url" :aria-label="'Lihat foto ukuran penuh: ' + photo.title"
            class="block focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-700">
            <img :src="photo.image_url" :alt="photo.title" loading="lazy" decoding="async"
              class="aspect-[4/3] w-full bg-gray-100 object-cover">
          </a>
          <iframe v-else-if="photo.video" :src="photo.video.embed_url" :title="photo.title"
            loading="lazy" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen
            referrerpolicy="strict-origin-when-cross-origin"
            class="block w-full bg-gray-100"
            :class="['Instagram', 'TikTok'].includes(photo.video.provider) ? 'h-[560px]' : 'min-h-[200px] aspect-video'" />
          <figcaption class="p-4">
            <h2 class="break-words text-lg font-semibold text-gray-900">{{ photo.title }}</h2>
            <p v-if="photo.caption" class="mt-1 whitespace-pre-line break-words text-sm text-gray-600">{{ photo.caption }}</p>
            <a v-if="photo.video" :href="photo.video.url" target="_blank" rel="noopener noreferrer"
              class="mt-3 inline-block text-sm font-semibold text-emerald-800 hover:underline">
              Buka di {{ photo.video.provider }}
            </a>
          </figcaption>
        </figure>
      </div>

      <Pagination class="mt-8" :links="photos.links" />
    </section>
  </PublicLayout>
</template>
