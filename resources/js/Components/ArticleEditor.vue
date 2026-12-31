<script setup>
import { ref, onMounted } from 'vue';
import 'quill/dist/quill.snow.css';

const value = defineModel();
const editor = ref(null);
onMounted(async () => {
  const { default: Quill } = await import('quill');
  if (!editor.value) return;
  const quill = new Quill(editor.value, {
    theme: 'snow',
    formats: ['header','bold','italic','underline','list','link','direction','align'],
    modules: { toolbar: [
      [{ header: [2,3,false] }], ['bold','italic','underline','link'],
      [{ list:'ordered' },{ list:'bullet' }], [{ direction:'rtl' },{ align:[] }], ['clean'],
    ] },
  });
  if (value.value) quill.setContents(quill.clipboard.convert({html:value.value}));
  quill.on('text-change', () => {
    value.value = quill.getText().trim() ? quill.root.innerHTML : '';
  });
});
</script>
<template>
  <div class="rounded-lg bg-white">
    <div ref="editor"></div>
  </div>
</template>
<style>
.ql-editor { min-height: 9rem; font-size: 1rem; line-height: 1.9; }
.ql-editor .ql-direction-rtl { font-size: 1.4em; line-height: 2.1; }
</style>
