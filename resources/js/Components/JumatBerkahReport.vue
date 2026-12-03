<script setup>
import { Link, router } from '@inertiajs/vue3';

const props = defineProps({
  friday: String,
  currentFriday: String,
  weeks: Array,
  summary: Object,
  meals: Array,
  mealFriday: String,
  routeName: String,
});

const date = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const digits = new Intl.NumberFormat('id-ID');
const formatDate = (value) => date.format(new Date(value + 'T00:00:00Z'));
const selectWeek = (event) => router.get(route(props.routeName), { week: event.target.value }, { preserveScroll: true });

const balances = [
  { key: 'opening', label: 'Saldo dari minggu lalu' },
  { key: 'incoming', label: 'Donasi uang' },
  { key: 'expenses', label: 'Pengeluaran' },
  { key: 'closing', label: 'Saldo akhir' },
];
</script>

<template>
  <div class="space-y-5">
    <div class="flex flex-wrap items-end gap-3">
      <label class="block grow sm:max-w-sm">
        <span class="mb-1 block font-semibold text-gray-800">Pilih minggu</span>
        <select :value="friday" @change="selectWeek" class="min-h-11 w-full rounded-lg border-gray-300 bg-white">
          <option v-for="week in weeks" :key="week" :value="week">
            Jumat, {{ formatDate(week) }}{{ week === currentFriday ? ' (minggu ini)' : '' }}
          </option>
        </select>
      </label>
      <Link v-if="friday !== currentFriday" :href="route(routeName)" class="inline-flex min-h-11 items-center rounded-lg px-3 font-semibold text-[#0d5c3e] hover:bg-green-50">
        Kembali ke minggu ini
      </Link>
    </div>

    <section class="rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
      <h2 class="text-lg font-bold text-gray-900">Laporan keuangan</h2>
      <dl class="mt-3 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-4">
        <div v-for="{ key, label } in balances" :key="key" :class="key === 'closing' ? 'bg-[#e8f5ee]' : 'bg-gray-50'" class="min-w-0 rounded-lg p-3">
          <dt class="text-sm text-gray-700">{{ label }}</dt>
          <dd class="break-words font-bold" :class="summary[key] < 0 ? 'text-red-700' : 'text-gray-900'">{{ currency.format(summary[key]) }}</dd>
        </div>
      </dl>
    </section>

    <section class="rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
      <h2 class="text-lg font-bold text-gray-900">Donasi makanan dan minuman</h2>
      <p v-if="mealFriday" class="mt-1 text-sm text-gray-600">Jumat, {{ formatDate(mealFriday) }}</p>
      <p v-if="!meals.length" class="mt-2 text-sm text-gray-600">Belum ada donasi makanan atau minuman yang tercatat {{ mealFriday ? 'untuk tanggal tersebut' : 'untuk minggu ini' }}.</p>
      <ul v-else class="mt-2 divide-y divide-gray-100">
        <li v-for="entry in meals" :key="entry.item + ':' + entry.unit" class="flex items-baseline justify-between gap-4 py-2.5">
          <span class="min-w-0 break-words">{{ entry.item }}</span>
          <span class="min-w-0 break-words text-right font-semibold">{{ digits.format(entry.quantity) }} {{ entry.unit }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>
