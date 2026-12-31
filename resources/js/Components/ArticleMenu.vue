<script setup>
import { Link, usePage } from '@inertiajs/vue3';
const page = usePage();
</script>
<template>
  <details class="relative text-sm font-medium text-gray-700" @focusout="!$event.currentTarget.contains($event.relatedTarget) && ($event.currentTarget.open=false)" @keydown.esc="$event.currentTarget.open=false">
    <summary class="cursor-pointer rounded-lg px-3 py-2 hover:bg-gray-100">Artikel</summary>
    <div class="max-h-72 overflow-auto rounded-lg bg-white p-2 xl:absolute xl:right-0 xl:w-60 xl:border xl:shadow-lg">
      <Link class="block rounded p-2 hover:bg-gray-100" :href="route('public.articles')">Semua Artikel</Link>
      <Link v-for="cat in page.props.articleCategories" :key="cat.id" class="block break-words rounded p-2 hover:bg-gray-100" :href="route('public.articles',{category:cat.id})">{{ cat.name }}</Link>
    </div>
  </details>
</template>
