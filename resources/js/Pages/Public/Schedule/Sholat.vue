<script setup>
import { computed } from 'vue';
import { Head } from '@inertiajs/vue3';
import PublicLayout from '@/Layouts/PublicLayout.vue';

const props = defineProps({ schedules: Array, today: String, period: String, expectedDays: Number });
const sources = computed(() => new Set(props.schedules.map(day => day.source)));
const mixedSources = computed(() => sources.value.size > 1);
const prayers = [
  ['subuh', 'Subuh'], ['dzuhur', 'Zuhur'], ['ashar', 'Asar'], ['maghrib', 'Magrib'], ['isya', 'Isya'],
];
</script>

<template>
  <PublicLayout>
    <Head title="Jadwal Sholat Sidoarjo" />
    <main class="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 class="text-3xl font-bold text-[#0d5c3e] sm:text-4xl">Jadwal Sholat Sidoarjo</h1>
      <p class="mt-2 text-gray-700">{{ period }} · WIB</p>
      <div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-[#0d5c3e]">
        <a v-if="sources.has('aladhan')" href="https://aladhan.com/prayer-times-api" class="underline">Perhitungan AlAdhan · Metode Kemenag</a>
        <a v-if="sources.has('sihat')" href="https://sihat.kemenag.go.id/jadwal-salat" class="underline">Sumber: Kementerian Agama Republik Indonesia (SIHAT)</a>
      </div>
      <div v-if="schedules.length < expectedDays" class="mt-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-900" role="status">
        {{ schedules.length ? 'Sebagian tanggal belum tersedia.' : 'Jadwal belum tersedia di situs ini.' }}
        <a href="https://sihat.kemenag.go.id/jadwal-salat" class="font-semibold underline">Lihat jadwal resmi di SIHAT</a>.
      </div>
      <div v-if="schedules.length" class="mt-6 grid gap-3 sm:gap-0 sm:overflow-hidden sm:rounded-xl sm:border sm:border-gray-200">
        <div aria-hidden="true" class="hidden grid-cols-[2fr_repeat(5,1fr)] gap-2 bg-[#0d5c3e] px-4 py-3 font-semibold text-white sm:grid">
          <span>Tanggal</span><span v-for="[key, label] in prayers" :key="key">{{ label }}</span>
        </div>
        <article v-for="day in schedules" :key="day.date" :class="day.date === today ? 'bg-green-50' : 'bg-white'" class="rounded-xl border border-gray-200 px-4 py-3 sm:grid sm:grid-cols-[2fr_5fr] sm:gap-2 sm:rounded-none sm:border-0 sm:border-b">
          <h2 class="mb-3 text-sm font-semibold sm:mb-0">
            {{ day.label }}<span v-if="day.date === today" class="block text-xs text-[#0d5c3e]">Hari ini</span>
            <span v-if="mixedSources" class="block text-xs text-gray-600">{{ day.source === 'sihat' ? 'SIHAT' : 'AlAdhan' }}</span>
          </h2>
          <dl class="grid grid-cols-5 gap-2">
            <div v-for="[key, label] in prayers" :key="key">
              <dt class="text-xs text-gray-600 sm:sr-only">{{ label }}</dt>
              <dd class="text-sm font-semibold tabular-nums">{{ day[key] }}</dd>
            </div>
          </dl>
        </article>
      </div>
    </main>
  </PublicLayout>
</template>
