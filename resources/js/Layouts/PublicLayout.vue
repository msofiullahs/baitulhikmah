<script setup>
import { computed, ref } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import { Bars3Icon, XMarkIcon, PhoneIcon, MapPinIcon, EnvelopeIcon, ArrowRightOnRectangleIcon } from '@heroicons/vue/24/outline';
import ArticleMenu from '@/Components/ArticleMenu.vue';
import PublicSocialLinks from '@/Components/PublicSocialLinks.vue';

const logoSrc = '/assets/mbh-horizontal.png';
const page = usePage();
const seo = computed(() => page.props.seo);
const profile = computed(() => page.props.mosqueProfile);
const mobileMenuOpen = ref(false);
const hasContactDetails = computed(() => profile.value.alamat_lengkap || profile.value.no_telepon || profile.value.email);
const hasSocialLinks = computed(() => ['facebook', 'instagram', 'youtube', 'tiktok'].some(key => profile.value[key]));

const navItems = [
  { name: 'Keuangan', href: 'public.finance' },
  { name: 'Inventaris', href: 'public.inventory' },
  { name: 'Jadwal Sholat', href: 'public.schedule.sholat' },
  { name: 'Jadwal Jumat', href: 'public.schedule.jumat' },
  { name: 'Pengajian', href: 'public.schedule.pengajian' },
  { name: 'Pengumuman', href: 'public.announcements' },
  { name: 'Galeri', href: 'public.gallery' },
  { name: 'Kontak', href: 'public.contact' },
];
</script>

<template>
  <Head v-if="seo" :title="seo.title">
    <link head-key="canonical" rel="canonical" :href="seo.tags['og:url']" />
    <meta v-for="(content, key) in seo.tags" :key="key" :head-key="key"
      v-bind="key.startsWith('og:') ? { property: key } : { name: key }" :content="content" />
  </Head>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <!-- Top Bar - Warna Hijau Tua -->
    <div class="bg-[#0d5c3e] py-2 text-xs text-white">
      <div class="mx-auto flex max-w-7xl flex-wrap gap-x-4 gap-y-1 px-4">
        <div v-if="hasContactDetails" class="hidden flex-wrap gap-x-4 gap-y-1 md:flex">
          <span v-if="profile.alamat_lengkap" class="flex items-start gap-1 [overflow-wrap:anywhere]">
            <MapPinIcon class="mt-0.5 h-3 w-3 shrink-0" /> {{ profile.alamat_lengkap }}
          </span>
          <component :is="profile.whatsapp_url ? 'a' : 'span'" v-if="profile.no_telepon" :href="profile.whatsapp_url"
                     class="flex items-center gap-1 hover:underline">
            <PhoneIcon class="h-3 w-3 shrink-0" /> {{ profile.no_telepon }}
          </component>
          <component :is="profile.email_url ? 'a' : 'span'" v-if="profile.email" :href="profile.email_url"
                     class="flex items-center gap-1 [overflow-wrap:anywhere] hover:underline">
            <EnvelopeIcon class="h-3 w-3 shrink-0" /> {{ profile.email }}
          </component>
        </div>
        <Link :href="route('login')" class="ml-auto flex shrink-0 items-center gap-1 whitespace-nowrap hover:underline">
          <ArrowRightOnRectangleIcon class="h-3 w-3 shrink-0" /> Login Admin
        </Link>
      </div>
    </div>

    <!-- Navbar - Putih dengan shadow -->
    <nav class="bg-white shadow-sm sticky top-0 z-40 border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex h-16 items-center justify-between gap-3">
          <Link :href="route('public.home')" class="flex min-w-0 items-center">
            <img :src="logoSrc" :alt="profile.nama_masjid" class="h-11 w-auto max-w-full object-contain object-left sm:h-14" />
          </Link>

          <!-- Desktop Menu -->
          <div class="hidden xl:flex items-center gap-1">
            <Link
              v-for="item in navItems"
              :key="item.name"
              :href="route(item.href)"
              :class="[
                'whitespace-nowrap px-3 py-2 rounded-lg text-sm font-medium transition',
                route().current(item.href)
                  ? 'bg-[#0d5c3e] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              ]"
            >
              {{ item.name }}
            </Link>
            <ArticleMenu />
          </div>

          <!-- Mobile Menu Button -->
          <button
            type="button"
            :aria-label="mobileMenuOpen ? 'Tutup menu' : 'Buka menu'"
            :aria-expanded="mobileMenuOpen"
            aria-controls="public-mobile-menu"
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="grid h-11 w-11 shrink-0 place-items-center rounded-md text-gray-700 xl:hidden"
          >
            <Bars3Icon v-if="!mobileMenuOpen" class="w-6 h-6" />
            <XMarkIcon v-else class="w-6 h-6" />
          </button>
        </div>

        <!-- Mobile Menu -->
        <div v-show="mobileMenuOpen" id="public-mobile-menu" class="max-h-[75vh] overflow-y-auto xl:hidden py-4 border-t">
          <Link
            v-for="item in navItems"
            :key="item.name"
            :href="route(item.href)"
            class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            @click="mobileMenuOpen = false"
          >
            {{ item.name }}
          </Link>
            <ArticleMenu />
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="flex-grow">
      <slot />
    </main>

    <!-- Footer - Hijau Tua -->
    <footer class="bg-[#0d5c3e] text-white mt-12">
      <div class="max-w-7xl mx-auto px-4 py-9 sm:px-6 sm:py-12">
        <div class="grid gap-y-7 md:grid-cols-2 md:gap-x-8">
          <div class="min-w-0 break-words md:max-w-sm">
            <img :src="logoSrc" alt="" width="1309" height="547" class="mb-4 h-auto w-36 max-w-full rounded-lg bg-white px-2 py-1" />
            <h3 class="font-bold text-lg mb-4">{{ profile.nama_masjid }}</h3>
            <p class="text-sm text-gray-300">Masjid sebagai pusat ibadah, pendidikan, dan kegiatan sosial umat Islam.</p>
          </div>
          <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-4 sm:gap-8">
            <div>
              <h4 class="font-semibold mb-4">Menu</h4>
              <ul class="space-y-2 text-sm text-gray-300">
                <li><Link :href="route('public.articles')">Artikel</Link></li>
                <li v-for="item in navItems" :key="item.href"><Link :href="route(item.href)" class="hover:text-[#c9a96e] transition">{{ item.name }}</Link></li>
              </ul>
            </div>
            <div v-if="hasContactDetails || hasSocialLinks">
              <h4 class="font-semibold mb-4">Kontak</h4>
              <ul v-if="hasContactDetails" class="space-y-2 text-sm text-gray-300 [overflow-wrap:anywhere]">
                <li v-if="profile.alamat_lengkap">{{ profile.alamat_lengkap }}</li>
                <li v-if="profile.no_telepon">
                  <component :is="profile.whatsapp_url ? 'a' : 'span'" :href="profile.whatsapp_url" class="hover:underline">
                    {{ profile.no_telepon }}
                  </component>
                </li>
                <li v-if="profile.email">
                  <component :is="profile.email_url ? 'a' : 'span'" :href="profile.email_url" class="hover:underline">
                    {{ profile.email }}
                  </component>
                </li>
              </ul>
              <PublicSocialLinks :class="{ 'mt-4': hasContactDetails }" />
            </div>
          </div>
        </div>
        <div class="border-t border-white/10 mt-8 pt-6 text-center text-sm text-gray-300 break-words">
          © {{ new Date().getFullYear() }} {{ profile.nama_masjid }}. All rights reserved | Developed by <a href="https://lumendigital.id/" target="_blank" class="hover:text-[#c9a96e] transition">Lumendigital ID</a>
        </div>
      </div>
    </footer>
  </div>
</template>
