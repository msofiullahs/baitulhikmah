<script setup>
import { ref } from 'vue';
import { Head, Link, router, useForm } from '@inertiajs/vue3';
import AdminLayout from '@/Layouts/AdminLayout.vue';
import Modal from '@/Components/Modal.vue';
import InputError from '@/Components/InputError.vue';
import Pagination from '@/Components/Pagination.vue';
import PrimaryButton from '@/Components/PrimaryButton.vue';
import SecondaryButton from '@/Components/SecondaryButton.vue';

const props = defineProps({ photos: Object });
const editing = ref(null);
const showingForm = ref(false);
const videoMode = ref(false);
const deleting = ref(false);
const form = useForm({ title: '', caption: '', image: null, video_url: '' });
const formId = 'gallery-entry-form';

function openForm(photo = null, asVideo = false) {
  form.reset();
  form.clearErrors();
  editing.value = photo;
  videoMode.value = asVideo || !!photo?.video;
  form.title = photo?.title ?? '';
  form.caption = photo?.caption ?? '';
  form.video_url = photo?.video?.url ?? '';
  showingForm.value = true;
}

function submit() {
  const url = editing.value ? route('gallery.update', editing.value.id) : route('gallery.store');

  form.transform(data => editing.value ? { ...data, _method: 'PUT' } : data)
    .post(url, {
      forceFormData: true,
      preserveScroll: true,
      onSuccess: () => { showingForm.value = false; },
    });
}

function remove(photo) {
  if (deleting.value || !window.confirm(`Hapus “${photo.title}” dari galeri?`)) return;

  router.delete(route('gallery.destroy', photo.id), {
    preserveScroll: true,
    onStart: () => { deleting.value = true; },
    onFinish: () => { deleting.value = false; },
    onSuccess: () => {
      if (!props.photos.data.length && props.photos.prev_page_url) {
        router.visit(props.photos.prev_page_url);
      }
    },
  });
}
</script>

<template>
  <AdminLayout>
    <Head title="Kelola Galeri" />

    <div class="flex flex-wrap items-center justify-between gap-4">
      <h1 class="text-2xl font-bold text-gray-900 sm:text-3xl">Kelola Galeri</h1>
      <div class="flex flex-wrap items-center gap-3">
        <Link :href="route('public.gallery')" class="rounded-md px-2 py-2 text-sm font-semibold text-emerald-800 hover:underline">
          Lihat galeri publik
        </Link>
        <SecondaryButton type="button" @click="openForm(null, true)">Tambah video</SecondaryButton>
        <PrimaryButton type="button" @click="openForm()">Tambah foto</PrimaryButton>
      </div>
    </div>

    <p v-if="!photos.data.length" class="mt-6 rounded-xl border bg-white p-8 text-center text-gray-600">
      Belum ada foto atau video di galeri.
    </p>
    <div v-else class="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <article v-for="photo in photos.data" :key="photo.id" class="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white">
        <img v-if="photo.image_url" :src="photo.image_url" :alt="photo.title" loading="lazy" decoding="async"
          class="aspect-[4/3] w-full bg-gray-100 object-cover">
        <div v-else-if="photo.video" class="grid aspect-[4/3] place-items-center bg-gray-100">
          <a :href="photo.video.url" target="_blank" rel="noopener noreferrer"
            class="rounded-md px-3 py-2 text-sm font-semibold text-emerald-800 hover:underline">
            Buka video di {{ photo.video.provider }}
          </a>
        </div>
        <div class="flex-1 p-4">
          <h2 class="break-words font-semibold text-gray-900">{{ photo.title }}</h2>
          <p v-if="photo.caption" class="mt-1 whitespace-pre-line break-words text-sm text-gray-600">{{ photo.caption }}</p>
        </div>
        <div class="flex gap-2 border-t px-3 py-2">
          <button type="button" class="min-h-11 px-2 text-sm font-semibold text-emerald-800 hover:underline" @click="openForm(photo)">
            Ubah
          </button>
          <button type="button" :disabled="deleting" class="min-h-11 px-2 text-sm font-semibold text-red-700 hover:underline disabled:opacity-50" @click="remove(photo)">
            Hapus
          </button>
        </div>
      </article>
    </div>

    <Pagination class="mt-6" :links="photos.links" />

    <Modal :show="showingForm" :title="(editing ? 'Ubah ' : 'Tambah ') + (videoMode ? 'video' : 'foto')" @close="!form.processing && (showingForm = false)">
      <form :id="formId" class="space-y-4" @submit.prevent="submit">
        <div>
          <label for="gallery-title" class="block font-medium text-gray-900">Judul</label>
          <input id="gallery-title" v-model="form.title" required maxlength="150"
            class="mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700">
          <InputError class="mt-1" :message="form.errors.title" />
        </div>
        <div>
          <label for="gallery-caption" class="block font-medium text-gray-900">Keterangan (opsional)</label>
          <textarea id="gallery-caption" v-model="form.caption" rows="3" maxlength="1000"
            class="mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700" />
          <InputError class="mt-1" :message="form.errors.caption" />
        </div>
        <div v-if="videoMode">
          <label for="gallery-video" class="block font-medium text-gray-900">Tautan video</label>
          <input id="gallery-video" v-model.trim="form.video_url" type="url" required maxlength="2048"
            aria-describedby="gallery-video-help" placeholder="https://"
            class="mt-1 w-full rounded-md border-gray-300 focus:border-emerald-700 focus:ring-emerald-700">
          <p id="gallery-video-help" class="mt-1 text-xs text-gray-600">
            Gunakan tautan langsung ke video publik di YouTube, Instagram, TikTok, atau Facebook.
          </p>
          <InputError class="mt-1" :message="form.errors.video_url" />
        </div>
        <div v-else>
          <label for="gallery-image" class="block font-medium text-gray-900">{{ editing ? 'Ganti foto (opsional)' : 'Foto' }}</label>
          <input id="gallery-image" type="file" accept="image/jpeg,image/png,image/webp" :required="!editing"
            aria-describedby="gallery-image-help" class="mt-1 block w-full text-sm"
            @change="form.image = $event.target.files[0] ?? null">
          <p id="gallery-image-help" class="mt-1 text-xs text-gray-600">JPG, PNG, atau WebP. Maksimal 10 MB dan 26 megapiksel. Foto dikompresi otomatis.</p>
          <InputError class="mt-1" :message="form.errors.image" />
        </div>
        <p v-if="form.processing" role="status">
          {{ !videoMode && form.progress ? `Mengunggah foto (${form.progress.percentage}%)…` : 'Menyimpan…' }}
        </p>
      </form>
      <template #footer>
        <SecondaryButton :disabled="form.processing" @click="showingForm = false">Batal</SecondaryButton>
        <PrimaryButton type="submit" :form="formId" :disabled="form.processing" class="ms-3">Simpan</PrimaryButton>
      </template>
    </Modal>
  </AdminLayout>
</template>
