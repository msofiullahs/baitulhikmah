<script setup>
import { computed } from 'vue';
import { usePage } from '@inertiajs/vue3';

const page = usePage();
const socialLinks = computed(() => [
  { key: 'facebook', label: 'Facebook' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'tiktok', label: 'TikTok' },
].map(link => ({ ...link, url: page.props.mosqueProfile[link.key] })).filter(link => link.url));
</script>

<template>
  <div v-if="socialLinks.length">
    <slot />
    <div class="flex flex-wrap gap-3">
      <a v-for="{ key, label, url } in socialLinks" :key="key" :href="url" :aria-label="label" :title="label"
         target="_blank" rel="noopener noreferrer"
         class="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-primary transition hover:bg-primary-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
        <img :src="`/assets/social/${key}.svg`" alt="" class="h-5 w-5" />
      </a>
    </div>
  </div>
</template>
