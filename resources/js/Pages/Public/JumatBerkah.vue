<script setup>
import { Head } from '@inertiajs/vue3';
import PublicLayout from '@/Layouts/PublicLayout.vue';
import JumatBerkahReport from '@/Components/JumatBerkahReport.vue';

const props = defineProps({ friday: String, currentFriday: String, weeks: Array, summary: Object, meals: Array, mealFriday: String });
</script>

<template>
  <PublicLayout>
    <Head title="Jumat Berkah" />
    <main class="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 class="mb-6 text-3xl font-bold text-[#0d5c3e] sm:text-4xl">Jumat Berkah</h1>
      <JumatBerkahReport v-bind="props" route-name="public.jumat-berkah" />
    </main>
  </PublicLayout>
</template>
