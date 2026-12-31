<script setup>
import PublicLayout from '@/Layouts/PublicLayout.vue';
import Pagination from '@/Components/Pagination.vue';
import { Link } from '@inertiajs/vue3';
import DOMPurify from 'dompurify';
import 'quill/dist/quill.core.css';
defineProps({article:Object,articles:Object,category:Object});
const sanitizer = import.meta.env.SSR ? null : DOMPurify(window);
sanitizer?.addHook('uponSanitizeAttribute', (_, attr) => {
  if (attr.attrName === 'class') {
    attr.attrValue = attr.attrValue.split(/\s+/).filter(c => /^ql-(direction-rtl|align-(center|right|justify)|ui)$/.test(c)).join(' ');
  }
});
const clean = html => sanitizer?.sanitize(html,{
  ALLOWED_TAGS:['p','br','strong','em','u','a','ol','ul','li','h2','h3','span'],
  ALLOWED_ATTR:['class','dir','href','rel','data-list'],
  ALLOW_DATA_ATTR:false,
});
</script>
<template>
  <PublicLayout>
    <section class="mx-auto max-w-3xl px-4 py-12">
      <Link v-if="category" :href="route('public.articles')" class="text-sm text-emerald-800">Artikel</Link>
      <article v-if="article" class="break-words">
        <Link :href="route('public.articles',{category:category.id})" class="text-sm text-emerald-800"> / {{ category.name }}</Link>
        <h1 dir="auto" class="my-6 text-3xl font-bold text-[#0d5c3e]">{{ article.title }}</h1>
        <div v-if="article.body" class="ql-editor" v-html="clean(article.body)"></div>
        <details v-for="(s,i) in article.sections" :key="i" class="mt-3 rounded-xl border bg-white">
          <summary dir="auto" class="cursor-pointer p-4 font-bold text-emerald-900">{{ s.title }}</summary>
          <div class="ql-editor mx-4" v-html="clean(s.body)"></div>
        </details>
        <a v-for="(name,id) in article.attachments" :key="id" :href="route('public.articles.download',[article.id,id])" class="mt-4 block rounded-lg bg-[#0d5c3e] px-5 py-3 font-medium text-white">↓ Unduh {{ name }}</a>
      </article>
      <template v-else>
        <h1 class="mb-6 text-3xl font-bold text-[#0d5c3e]">{{ category?.name || 'Artikel' }}</h1>
        <div class="mb-6 divide-y rounded-xl border bg-white px-5">
          <p class="py-5" v-if="!articles.data.length">Belum ada artikel.</p>
          <Link v-for="a in articles.data" :key="a.id" :href="route('public.articles.show',a.id)" class="block py-5 hover:text-emerald-700">
            <span class="text-sm text-gray-500">{{ $page.props.articleCategories.find(c=>c.id===a.category_id)?.name }}</span>
            <h2 class="break-words text-xl font-semibold" dir="auto">{{ a.title }}</h2>
          </Link>
        </div>
        <Pagination :links="articles.links"/>
      </template>
    </section>
  </PublicLayout>
</template>
<style scoped>
.ql-editor { padding: 0 0 1rem; font-size: 1.05rem; line-height: 1.95; height:auto; }
.ql-editor :deep(p) { unicode-bidi: plaintext; }
.ql-editor :deep(.ql-direction-rtl) { font-size:1.45rem; line-height:2.1; }
.ql-editor :deep(a) { color:#0d5c3e; text-decoration:underline; }
.ql-editor :deep(:is(h2,h3)) { font-size:1.35em; font-weight:bold; }
</style>
