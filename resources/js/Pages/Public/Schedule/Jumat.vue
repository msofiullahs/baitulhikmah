<script setup>
import PublicLayout from '@/Layouts/PublicLayout.vue';
defineProps({ schedules: Array });
</script>
<template>
  <PublicLayout>
    <section class="mx-auto max-w-3xl px-4 py-12">
      <h1 class="mb-6 text-3xl font-bold text-[#0d5c3e]">Jadwal Jumat</h1>
      <div class="divide-y rounded-xl border bg-white px-5">
        <p v-if="!schedules.length" class="py-6 text-gray-600">Belum ada jadwal Jumat untuk tiga bulan ke depan.</p>
        <article v-for="s in schedules" :key="s.tanggal" class="flex items-center gap-4 py-5">
          <a v-if="s.image" :href="'/storage/'+s.image" target="_blank" rel="noopener" class="shrink-0">
            <img :src="'/storage/'+s.image" :alt="'Jadwal '+s.tanggal" class="h-20 w-20 rounded-lg object-cover">
          </a>
          <div>
            <p class="text-sm font-semibold text-emerald-800">{{ s.tanggal }}</p>
            <h2 class="my-1 text-lg font-bold">Khatib {{ s.khatib?.nama }}</h2>
            <p>{{ s.judul_khutbah || s.tema }}</p>
            <p class="text-sm text-gray-600">{{ [s.imam && 'Imam '+s.imam, s.muadzin && 'Muadzin '+s.muadzin].filter(Boolean).join(' · ') }}</p>
          </div>
        </article>
      </div>
    </section>
  </PublicLayout>
</template>
