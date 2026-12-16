<script setup>
import RupiahInput from '@/Components/RupiahInput.vue';
import { nextTick, ref, watch } from 'vue';
import { Head, router, useForm } from '@inertiajs/vue3';
import AdminLayout from '@/Layouts/AdminLayout.vue';
import JumatBerkahReport from '@/Components/JumatBerkahReport.vue';
import { downloadTableImage } from '@/utils/downloadTableImage.js';

const props = defineProps({ friday: String, currentFriday: String, today: String, weeks: Array, summary: Object, meals: Array, entries: Array, columns: Array, weekLabel: String });
const types = { donation: 'Donasi uang', expense: 'Pengeluaran', meal: 'Makanan / minuman' };
const units = ['bungkus', 'pack', 'cup', 'kotak', 'botol', 'porsi', 'buah', 'loyang'];
const defaultDonationDate = (friday) => friday === props.currentFriday ? props.today : '';
const form = useForm({ friday: props.friday, donation_date: defaultDonationDate(props.friday), type: 'meal', quantity: '', item: '', unit: '', donor: '', note: '' });
const editingId = ref(null);
const mealInput = ref(null);
const quantityInput = ref(null);
const imageError = ref('');
const exportingImage = ref(false);

async function exportImage() {
  imageError.value = '';
  exportingImage.value = true;
  try {
    await downloadTableImage({
      title: 'Catatan Jumat Berkah',
      subtitle: `Jumat, ${props.weekLabel}`,
      columns: props.columns,
      rows: props.entries.map(entry => entry.cells),
      filename: `jumat-berkah-${props.friday}.png`,
    });
  } catch {
    imageError.value = 'Gambar gagal dibuat. Gunakan Unduh PDF jika tabel terlalu panjang.';
  } finally {
    exportingImage.value = false;
  }
}


function reset(friday = props.friday) {
  const type = form.type;
  form.reset();
  form.friday = friday;
  form.donation_date = defaultDonationDate(friday);
  form.type = type;
  form.clearErrors();
  editingId.value = null;
}

watch(() => props.friday, (friday) => {
  imageError.value = '';
  reset(friday);
});

function startEdit(entry) {
  form.clearErrors();
  editingId.value = entry.id;
  Object.assign(form, { friday: props.friday, donation_date: entry.donation_date ?? '', type: entry.type, quantity: entry.quantity, item: entry.item ?? '', unit: entry.unit ?? '', donor: entry.donor ?? '', note: entry.note ?? '' });
  document.getElementById('jumat-entry-form')?.scrollIntoView({ block: 'start' });
}

function save() {
  const options = {
    preserveScroll: true,
    onSuccess: async (page) => {
      const wasEditing = Boolean(editingId.value);
      reset(page.props.friday);
      if (!wasEditing) {
        await nextTick();
        (form.type === 'meal' ? mealInput.value : quantityInput.value)?.focus({ preventScroll: true });
      }
    },
  };

  if (editingId.value) {
    form.put(route('jumat-berkah.update', editingId.value), options);
  } else {
    form.post(route('jumat-berkah.store'), options);
  }
}

function remove(entry) {
  if (window.confirm('Hapus catatan ini dari laporan?')) {
    router.delete(route('jumat-berkah.destroy', entry.id), {
      preserveScroll: true,
      onSuccess: () => { if (editingId.value === entry.id) reset(); },
    });
  }
}
</script>

<template>
  <AdminLayout>
    <Head title="Kelola Jumat Berkah" />
    <div class="mx-auto max-w-5xl space-y-6">
      <h1 class="text-2xl font-bold text-gray-900 sm:text-3xl">Jumat Berkah</h1>

      <form id="jumat-entry-form" @submit.prevent="save" class="scroll-mt-20 rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
        <h2 class="text-lg font-bold">{{ editingId ? 'Ubah catatan' : 'Tambah catatan' }}</h2>
        <div class="mt-4 grid gap-4 sm:grid-cols-2">
          <fieldset :disabled="form.processing" class="min-w-0 sm:col-span-2">
            <legend class="mb-2 text-sm font-semibold">Jenis catatan</legend>
            <div class="grid gap-2 sm:grid-cols-3">
              <label v-for="(label, type) in types" :key="type" class="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium" :class="form.type === type ? 'border-[#0d5c3e] bg-green-50' : 'border-gray-300'">
                <input v-model="form.type" type="radio" name="type" :value="type" />
                {{ label }}
              </label>
            </div>
            <p v-if="form.errors.type" class="mt-1 text-sm text-red-700" role="alert">{{ form.errors.type }}</p>
          </fieldset>

          <label class="block min-w-0">
            <span class="block text-sm font-semibold">Tanggal Jumat</span>
            <input v-model="form.friday" type="date" :max="currentFriday" required class="mt-1 block min-h-11 w-full min-w-0 rounded-lg border-gray-300" />
            <span v-if="form.errors.friday" class="block text-sm text-red-700" role="alert">{{ form.errors.friday }}</span>
          </label>
          <label v-if="form.type !== 'expense'" class="block min-w-0">
            <span class="block text-sm font-semibold">Tanggal Donasi <span class="font-normal text-gray-600">(opsional)</span></span>
            <input v-model="form.donation_date" type="date" :max="today" class="mt-1 block min-h-11 w-full min-w-0 rounded-lg border-gray-300" />
            <span v-if="form.errors.donation_date" class="block text-sm text-red-700" role="alert">{{ form.errors.donation_date }}</span>
          </label>
          <label v-if="form.type === 'meal'" class="block min-w-0">
            <span class="block text-sm font-semibold">Nama makanan atau minuman</span>
            <input ref="mealInput" v-model="form.item" type="text" maxlength="100" required placeholder="Contoh: Nasi campur" class="mt-1 min-h-11 w-full rounded-lg border-gray-300" />
            <span v-if="form.errors.item" class="block text-sm text-red-700" role="alert">{{ form.errors.item }}</span>
          </label>
          <label class="block min-w-0">
            <span class="block text-sm font-semibold">{{ form.type === 'meal' ? 'Jumlah' : 'Nominal (Rp)' }}</span>
            <input v-if="form.type === 'meal'" v-model="form.quantity" type="text" inputmode="numeric" pattern="[0-9]+" required placeholder="Contoh: 100" class="mt-1 min-h-11 w-full rounded-lg border-gray-300" />
            <RupiahInput v-else ref="quantityInput" v-model="form.quantity" whole-rupiah required placeholder="Contoh: 100.000" class="mt-1 min-h-11 w-full rounded-lg border-gray-300" />
            <span v-if="form.errors.quantity" class="block text-sm text-red-700" role="alert">{{ form.errors.quantity }}</span>
          </label>
          <label v-if="form.type === 'meal'" class="block min-w-0">
            <span class="block text-sm font-semibold">Satuan</span>
            <input v-model="form.unit" list="jumat-meal-units" required maxlength="30" placeholder="Contoh: bungkus, pack, cup" class="mt-1 min-h-11 w-full rounded-lg border-gray-300" />
            <datalist id="jumat-meal-units"><option v-for="unit in units" :key="unit" :value="unit" /></datalist>
            <span v-if="form.errors.unit" class="block text-sm text-red-700" role="alert">{{ form.errors.unit }}</span>
          </label>
          <label v-if="form.type !== 'expense'" class="block min-w-0">
            <span class="block text-sm font-semibold">Donatur atau sumber <span class="font-normal text-gray-600">(opsional)</span></span>
            <input v-model="form.donor" maxlength="100" placeholder="Contoh: Hamba Allah" class="mt-1 min-h-11 w-full rounded-lg border-gray-300" />
            <span v-if="form.errors.donor" class="block text-sm text-red-700" role="alert">{{ form.errors.donor }}</span>
          </label>
          <label class="block min-w-0">
            <span class="block text-sm font-semibold">Catatan <span class="font-normal text-gray-600">(opsional)</span></span>
            <input v-model="form.note" maxlength="255" class="mt-1 min-h-11 w-full rounded-lg border-gray-300" />
            <span v-if="form.errors.note" class="block text-sm text-red-700" role="alert">{{ form.errors.note }}</span>
          </label>
        </div>

        <div class="mt-5 grid gap-2 sm:flex">
          <button type="submit" :disabled="form.processing" class="min-h-12 rounded-lg bg-[#0d5c3e] px-5 font-semibold text-white disabled:opacity-60">
            {{ form.processing ? 'Menyimpan…' : 'Simpan catatan' }}
          </button>
          <button v-if="editingId" type="button" :disabled="form.processing" @click="reset()" class="min-h-12 rounded-lg border border-gray-300 px-5 font-semibold">Batal ubah</button>
        </div>
      </form>

      <JumatBerkahReport :friday="friday" :current-friday="currentFriday" :weeks="weeks" :summary="summary" :meals="meals" route-name="jumat-berkah.index" />

      <section class="rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
        <div class="dashboard-header flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="weekly-entries-title" class="text-lg font-bold">Catatan minggu terpilih</h2>
            <p class="text-sm text-gray-600">Jumat, {{ weekLabel }}</p>
          </div>
          <div v-if="entries.length" class="flex flex-wrap gap-2">
            <a :href="route('jumat-berkah.export.pdf', { week: friday })" class="inline-flex min-h-11 items-center rounded-lg border border-gray-300 px-4 text-sm font-semibold hover:bg-gray-50">Unduh PDF</a>
            <button type="button" :disabled="exportingImage" @click="exportImage" class="min-h-11 rounded-lg border border-gray-300 px-4 text-sm font-semibold hover:bg-gray-50 disabled:opacity-60">Unduh PNG</button>
          </div>
        </div>
        <p v-if="imageError" role="alert" class="mt-2 text-sm text-red-700">{{ imageError }}</p>
        <p v-if="!entries.length" class="mt-4 text-sm text-gray-600">Belum ada catatan untuk minggu ini.</p>
        <div v-else class="mt-4 overflow-x-auto rounded-lg border border-gray-200" tabindex="0" role="region" aria-labelledby="weekly-entries-title">
          <table class="w-full min-w-[52rem] text-left text-sm" aria-labelledby="weekly-entries-title">
            <thead class="bg-gray-50 text-gray-700">
              <tr>
                <th v-for="column in columns" :key="column" scope="col" class="px-3 py-3">{{ column }}</th>
                <th scope="col" class="px-3 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr v-for="entry in entries" :key="entry.id" class="align-top even:bg-gray-50/60">
                <td v-for="(cell, index) in entry.cells" :key="index" class="max-w-56 whitespace-pre-line break-words px-3 py-3">{{ cell || '–' }}</td>
                <td class="px-3 py-2">
                  <div class="flex gap-1">
                    <button type="button" @click="startEdit(entry)" class="min-h-11 rounded-lg border border-gray-300 px-3 font-semibold">Ubah</button>
                    <button type="button" @click="remove(entry)" class="min-h-11 rounded-lg px-3 font-semibold text-red-700 hover:bg-red-50">Hapus</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </AdminLayout>
</template>
