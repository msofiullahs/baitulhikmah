<script setup>
import { ref, watch } from 'vue';
import { router } from '@inertiajs/vue3';
import PublicContentDialog from '@/Components/PublicContentDialog.vue';
import { ArchiveBoxIcon } from '@heroicons/vue/24/outline';
import Pagination from '@/Components/Pagination.vue';
import PublicLayout from '@/Layouts/PublicLayout.vue';

const props = defineProps({ assets: Object, search: String, selectedAsset: Object, assetUnavailable: Boolean });
const query = ref(props.search);
const selected = ref(props.selectedAsset);
watch(() => props.search, value => { query.value = value; });
watch(() => props.selectedAsset, value => { selected.value = value; });

function searchInventory() {
  const search = query.value.trim();
  router.get(route('public.inventory'), search ? { search } : {}, { preserveScroll: true });
}

function closeDetails() {
  selected.value = null;
  if (props.selectedAsset) {
    router.get(route('public.inventory'), { search: props.search || undefined, page: props.assets.current_page },
      { replace: true, preserveScroll: true });
  }
}

const conditions = {
  baik: { label: 'Baik', style: 'bg-green-50 text-green-800' },
  rusak_ringan: { label: 'Rusak Ringan', style: 'bg-amber-50 text-amber-800' },
  rusak_berat: { label: 'Rusak Berat', style: 'bg-red-50 text-red-800' },
  dihapuskan: { label: 'Dihapuskan', style: 'bg-gray-100 text-gray-700' },
};
</script>

<template>
  <PublicLayout>
    <section class="bg-[#0d5c3e] pb-16 pt-12 text-white">
      <div class="mx-auto max-w-7xl px-4">
        <h1 class="mb-2 text-4xl font-bold">Inventaris Masjid</h1>
        <p class="text-white/90">Daftar barang milik masjid beserta jumlah dan kondisinya.</p>
      </div>
    </section>

    <div class="mx-auto -mt-6 max-w-7xl px-4">
      <form role="search" class="mb-5 flex flex-wrap gap-2 rounded-xl border bg-white p-4" @submit.prevent="searchInventory">
        <input v-model="query" type="search" aria-label="Cari inventaris" placeholder="Cari nama aset, kode, atau kategori"
          class="min-w-0 flex-1 rounded-lg border-gray-300" />
        <button class="rounded-lg bg-primary px-4 py-2 text-white">Cari</button>
        <button v-if="search" type="button" class="px-3" @click="query = ''; searchInventory()">Reset</button>
      </form>
      <p v-if="assetUnavailable" role="status" class="mb-4">Aset yang dituju tidak tersedia.</p>
      <div v-if="assets.data.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article v-for="asset in assets.data" :key="asset.id"
          class="relative overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <button type="button" :aria-label="asset.nama" aria-haspopup="dialog" @click="selected = asset"
            class="absolute inset-0 rounded-xl focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-primary"></button>
          <img v-if="asset.foto_url" :src="asset.foto_url" :alt="asset.nama"
            loading="lazy" class="h-44 w-full bg-gray-50 object-contain" />
          <div v-else class="grid h-44 place-items-center bg-[#eaf4ef]" aria-hidden="true">
            <ArchiveBoxIcon class="h-12 w-12 text-[#0d5c3e]" />
          </div>
          <div class="p-5">
            <p v-if="asset.kategori" class="mb-1 text-sm font-medium text-[#0d5c3e]">{{ asset.kategori }}</p>
            <h2 class="break-words text-lg font-bold text-gray-800">{{ asset.nama }}</h2>
            <dl class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4 text-sm">
              <div class="flex items-center gap-2">
                <dt class="text-gray-600">Jumlah</dt>
                <dd class="font-semibold text-gray-800">{{ asset.jumlah }}</dd>
              </div>
              <div v-if="conditions[asset.kondisi]">
                <dt class="sr-only">Kondisi</dt>
                <dd class="rounded-full px-3 py-1 font-medium" :class="conditions[asset.kondisi].style">
                  {{ conditions[asset.kondisi].label }}
                </dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
      <p v-else class="rounded-xl border border-gray-100 bg-white p-8 text-center text-gray-600 shadow-sm">
        {{ search ? 'Tidak ada aset yang cocok dengan pencarian.' : 'Belum ada inventaris pada halaman ini.' }}
      </p>
      <div class="mt-6">
        <Pagination :links="assets.links" />
      </div>
    </div>
    <PublicContentDialog :item="selected" @close="closeDetails">
      <dl v-if="selected" class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        <dt>Kode</dt><dd class="break-words font-semibold">{{ selected.kode_aset }}</dd>
        <dt>Jumlah</dt><dd>{{ selected.jumlah }}</dd>
        <dt>Kondisi</dt><dd>{{ conditions[selected.kondisi]?.label ?? selected.kondisi }}</dd>
      </dl>
    </PublicContentDialog>
  </PublicLayout>
</template>
