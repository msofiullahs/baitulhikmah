<script setup>
import { ref } from 'vue';
import { Head, useForm, router } from '@inertiajs/vue3';
import AdminLayout from '@/Layouts/AdminLayout.vue';
import Pagination from '@/Components/Pagination.vue';
import ArticleEditor from '@/Components/ArticleEditor.vue';

defineProps({articles:Object,categories:Array});
const category = useForm({name:''});
const categoryId = ref(null);
const form = useForm({title:'',category_id:'',body:'',sections:[],uploads:[],remove:[]});
const editing = ref(null);
function open(article = {}) {
  form.reset();
  form.clearErrors();
  editing.value = article;
  form.title = article.title || '';
  form.category_id = article.category_id || '';
  form.body = article.body || '';
  form.sections = (article.sections || []).map(section => ({...section}));
  window.scrollTo(0,0);
}
function save() {
  form.post(route('articles.save',editing.value.id ?? {}),{onSuccess:()=>editing.value=null});
}
function resetCategory() {
  category.reset();
  category.clearErrors();
  categoryId.value=null;
}
function remove(item) {
  if (!confirm('Hapus '+(item.title || item.name)+'?')) return;
  if (item.title) router.delete(route('articles.destroy',item.id));
  else category.delete(route('articles.removeCategory',item.id),{onSuccess:resetCategory});
}
let sectionId=0;
const keys = new WeakMap();
function sectionKey(section) {
  if (!keys.has(section)) keys.set(section,++sectionId);
  return keys.get(section);
}
</script>
<template>
  <AdminLayout>
    <Head title="Artikel"/>
    <div class="articles mx-auto max-w-5xl space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold">{{ editing ? (editing.id ? 'Ubah Artikel' : 'Tambah Artikel') : 'Artikel' }}</h1>
        <button v-if="!editing && categories.length" class="primary" @click="open()">+ Tambah Artikel</button>
      </div>
      <template v-if="!editing">
        <section class="rounded-xl bg-white p-6 shadow-sm">
          <h2 class="font-bold">Kategori</h2>
          <form class="my-4 flex flex-wrap gap-2" @submit.prevent="category.post(route('articles.category',categoryId ?? {}),{onSuccess:resetCategory})">
            <input required v-model="category.name" maxlength="100" placeholder="Nama kategori" aria-label="Nama kategori">
            <button class="primary" :disabled="category.processing">{{ categoryId ? 'Simpan' : 'Tambah Kategori' }}</button>
            <button type="button" v-if="categoryId" @click="resetCategory">Batal</button>
          </form>
          <p class="text-red-700">{{ category.errors.name }}</p>
          <p v-if="!categories.length">Tambahkan kategori pertama untuk mulai menulis artikel.</p>
          <div class="flex flex-wrap gap-3">
            <div v-for="c in categories" :key="c.id" class="rounded-lg bg-gray-50 px-3 py-2">
              {{ c.name }}
              <button class="ml-3 text-sm text-emerald-800" @click="categoryId=c.id;category.name=c.name">Ubah</button>
              <button class="ml-2 text-sm text-red-700" @click="remove(c)">Hapus</button>
            </div>
          </div>
        </section>
        <section class="divide-y rounded-xl bg-white px-6 shadow-sm">
          <p v-if="!articles.data.length" class="py-5">Belum ada artikel.</p>
          <div v-for="a in articles.data" :key="a.id" class="flex items-center gap-4 py-4">
            <a :href="route('public.articles.show',a.id)" class="mr-auto break-words font-semibold" dir="auto">{{ a.title }}</a>
            <button class="text-emerald-800" @click="open(a)">Ubah</button>
            <button class="text-red-700" @click="remove(a)">Hapus</button>
          </div>
        </section>
        <Pagination :links="articles.links"/>
      </template>
      <form v-else @submit.prevent="save" class="space-y-5 rounded-xl bg-white p-6 shadow-sm">
        <label>Judul<input v-model="form.title" required maxlength="255" dir="auto"></label>
        <label>Kategori<select required v-model="form.category_id"><option value="">Pilih kategori</option><option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option></select></label>
        <p>Isi artikel <small>· Gunakan tombol arah kanan ke kiri untuk teks Arab.</small></p>
        <ArticleEditor v-model="form.body"/>
        <div v-for="(s,i) in form.sections" :key="sectionKey(s)" class="space-y-3 rounded-xl bg-gray-50 p-4">
          <label>Judul bagian {{ i+1 }}<input required v-model="s.title" dir="auto"></label>
          <ArticleEditor v-model="s.body"/>
          <button type="button" class="text-red-700" @click="form.sections.splice(i,1)">Hapus bagian</button>
        </div>
        <button type="button" class="font-semibold text-emerald-800" @click="form.sections.push({title:'',body:''})">+ Tambah bagian akordeon</button>
        <label>Lampiran yang dapat diunduh (maks. 20 MB per berkas)
          <input type="file" multiple @change="form.uploads=Array.from($event.target.files)">
        </label>
        <label v-for="(name,id) in editing.attachments" :key="id"><input type="checkbox" v-model="form.remove" :value="id"> Hapus {{ name }}</label>
        <p v-for="error in form.errors" class="text-red-700">{{ error }}</p>
        <div class="flex gap-4">
          <button class="primary" :disabled="form.processing">{{ editing.id ? 'Simpan Perubahan' : 'Terbitkan' }}</button>
          <button type="button" @click="editing=null">Batal</button>
        </div>
      </form>
    </div>
  </AdminLayout>
</template>
<style scoped>
.primary { @apply rounded-lg bg-emerald-800 px-4 py-2 text-white disabled:opacity-50; }
input:not([type=checkbox]), select { @apply rounded-lg border-gray-300; }
label, label input:not([type=checkbox]), label select { @apply block w-full mt-1; }
</style>
