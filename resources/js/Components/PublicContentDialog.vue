<script setup>
import { computed, ref, watch } from 'vue';
import { XMarkIcon } from '@heroicons/vue/24/outline';

const props = defineProps({
  item: { type: Object, default: null },
});
const emit = defineEmits(['close']);
const dialog = ref(null);
const title = computed(() => props.item?.nama ?? props.item?.judul);
const image = computed(() => props.item?.poster ?? props.item?.gambar ?? props.item?.foto_url);
const description = computed(() => props.item?.deskripsi ?? props.item?.isi);
const schedule = computed(() => [props.item?.tanggal, props.item?.waktu].filter(Boolean).join(' · '));

watch([dialog, () => props.item], ([element, item]) => {
  if (!element) return;
  if (item && !dialog.value.open) {
    dialog.value.showModal();
  } else if (!item && dialog.value.open) {
    dialog.value.close();
  }
}, { flush: 'post' });
</script>

<template>
  <dialog ref="dialog"
          aria-labelledby="public-content-title"
          class="fixed inset-0 m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-xl bg-white p-0 text-gray-800 shadow-2xl backdrop:bg-black/60"
          @click.self="dialog.close()" @close="emit('close')">
    <article v-if="item">
      <header class="sticky top-0 flex items-start justify-between gap-4 bg-primary px-5 py-4 text-white">
        <h2 id="public-content-title" class="min-w-0 break-words text-xl font-bold">{{ title }}</h2>
        <button autofocus type="button" aria-label="Tutup" class="shrink-0 rounded focus-visible:outline focus-visible:outline-2"
                @click="dialog.close()">
          <XMarkIcon class="h-6 w-6" />
        </button>
      </header>
      <img v-if="image" :src="image" :alt="title" class="max-h-[65dvh] w-full bg-gray-100 object-contain" />
      <div class="space-y-2 p-5 sm:p-6">
        <p class="text-xs font-semibold uppercase text-primary">{{ (item.kategori ?? item.tipe)?.replaceAll('_', ' ') }}</p>
        <p v-if="item.status === 'dibatalkan'" class="font-semibold text-red-800">Dibatalkan</p>
        <p v-if="item.recurrence_label" class="font-medium text-primary">{{ item.recurrence_label }}</p>
        <p v-if="schedule || item.published_at" class="text-sm text-gray-600">{{ schedule || item.published_at }}</p>
        <p v-if="item.lokasi" class="text-sm text-gray-600">{{ item.lokasi }}</p>
        <p v-if="description" class="whitespace-pre-wrap break-words leading-relaxed text-gray-700">{{ description }}</p>
        <slot />
      </div>
    </article>
  </dialog>
</template>
