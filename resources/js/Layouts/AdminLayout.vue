<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { Link, usePage } from '@inertiajs/vue3';
import {
  HomeIcon, CurrencyDollarIcon, CubeTransparentIcon,
  EnvelopeIcon, CalendarIcon, UsersIcon, BookOpenIcon,
  MegaphoneIcon, Bars3Icon, XMarkIcon,
  UserCircleIcon, ChevronDownIcon,
  DocumentChartBarIcon, UserGroupIcon, CogIcon, ShieldCheckIcon,
  GlobeAltIcon, Bars3CenterLeftIcon, PhotoIcon
} from '@heroicons/vue/24/outline';
import FlashMessage from '@/Components/FlashMessage.vue';

const page = usePage();
const sidebarOpen = ref(false);
const userMenuOpen = ref(false);

const toggleUserMenu = () => {
  userMenuOpen.value = !userMenuOpen.value;
};

const closeUserMenu = () => {
  userMenuOpen.value = false;
};

const handleClickOutside = (event) => {
  if (!userMenuOpen.value) return;
  
  const target = event.target;
  if (!target.closest('.user-menu-container')) {
    closeUserMenu();
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});

const userRole = computed(() => page.props.auth.user.roles?.[0]?.name || 'User');
const normalizedRole = (name) => name.replace(/^Sie /, '').replace(/^Kemudaan dan /, 'Kepemudaan dan ');
const isSuperAdmin = computed(() => userRole.value === 'Super Admin');

// Semua menu yang tersedia
const allMenus = [
  { name: 'Dashboard', href: 'dashboard', icon: HomeIcon, roles: ['all'] },
  { name: 'Arus Kas', href: 'transactions.index', icon: CurrencyDollarIcon, roles: ['Ketua', 'Wakil Ketua', 'Bendahara', 'Sie Sarana Prasarana'] },
  { name: 'Kas Box', href: 'cashboxes.index', icon: CubeTransparentIcon, roles: ['Ketua', 'Wakil Ketua', 'Bendahara', 'Sie Sarana Prasarana'] },
  { name: 'Inventaris', href: 'assets.index', icon: CubeTransparentIcon, roles: ['Ketua', 'Wakil Ketua', 'Bendahara', 'Sie Sarana Prasarana', 'Sie Kebersihan'] },
  { name: 'Undangan', href: 'invitations.index', icon: EnvelopeIcon, roles: ['Ketua', 'Wakil Ketua', 'Sekretaris', 'Sie Peribadatan & Dakwah', 'Sie Humas & Kemasyarakatan', 'Sie Kemudaan dan Remaja Masjid', 'Sie Pemberdayaan Perempuan'] },
  { name: 'Template Undangan', href: 'invitation-templates.index', icon: DocumentChartBarIcon, roles: ['Ketua', 'Wakil Ketua', 'Sekretaris', 'Sie Peribadatan & Dakwah', 'Sie Humas & Kemasyarakatan', 'Sie Kemudaan dan Remaja Masjid', 'Sie Pemberdayaan Perempuan'] },
  { name: 'Kegiatan', href: 'activities.index', icon: CalendarIcon, roles: ['all'] },
  { name: 'Jamaah', href: 'jamaah.index', icon: UsersIcon, roles: ['Ketua', 'Wakil Ketua', 'Sekretaris', 'Sie Humas & Kemasyarakatan', 'Sie Kemudaan dan Remaja Masjid', 'Sie Pemberdayaan Perempuan'] },
  { name: 'TPQ', href: 'tpq.students.index', icon: BookOpenIcon, roles: ['Ketua', 'Wakil Ketua', 'Sie Pendidikan'] },
  { name: 'ZISWAF', href: 'ziswaf.donations.index', icon: CurrencyDollarIcon, roles: ['Ketua', 'Wakil Ketua', 'Bendahara'] },
  { name: 'Jumat Berkah', href: 'jumat-berkah.index', icon: CurrencyDollarIcon, permission: 'canManageJumatBerkah' },
  { name: 'Jadwal Jumat', href: 'jumah.index', icon: CalendarIcon, roles: ['Ketua', 'Wakil Ketua', 'Sekretaris', 'Sie Peribadatan & Dakwah'] },
  { name: 'Artikel', href: 'articles.index', icon: BookOpenIcon, permission: 'canManageArticles' },
  { name: 'Galeri', href: 'gallery.index', icon: PhotoIcon, permission: 'canManageGallery' },
  { name: 'Pengumuman', href: 'announcements.index', icon: MegaphoneIcon, roles: ['all'] },
  // { name: 'Laporan', href: 'reports.index', icon: DocumentChartBarIcon, roles: ['Ketua', 'Wakil Ketua', 'Sekretaris', 'Bendahara'] },
  { name: 'Pengguna', href: 'users.index', icon: UserGroupIcon, roles: ['Ketua', 'Super Admin'] },
  { name: 'Pengaturan', href: 'settings.index', icon: CogIcon, roles: ['Super Admin'] },
  { name: 'Roles & Permissions', href: 'roles.index', icon: ShieldCheckIcon, roles: ['Super Admin'] },
];

// Filter menu berdasarkan role
const navigation = computed(() => {
  return allMenus.filter(menu => {
    if (menu.permission) return page.props.auth.user[menu.permission];
    if (isSuperAdmin.value) return true;
    return menu.roles.includes('all') || menu.roles.some(role => normalizedRole(role) === normalizedRole(userRole.value));
  });
});
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex max-w-screen overflow-x-clip">
    <!-- Mobile Sidebar Overlay -->
    <div v-if="sidebarOpen" class="fixed inset-0 z-40 lg:hidden" @click="sidebarOpen = false">
      <div class="fixed inset-0 bg-gray-600 bg-opacity-75"></div>
    </div>

    <!-- Sidebar -->
    <aside 
      :class="[
        'fixed inset-y-0 left-0 z-50 w-64 shrink-0 flex flex-col transform transition-transform duration-300 ease-in-out lg:sticky lg:inset-y-auto lg:top-0 lg:h-screen lg:h-[100dvh] lg:self-start lg:translate-x-0',
        isSuperAdmin ? 'bg-gray-900' : 'bg-[#0d5c3e]',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      ]"
      class="text-white"
    >
      <!-- Header Sidebar -->
      <div 
        :class="[
          'flex items-center justify-between lg:justify-center h-16 px-6 border-b border-white/10 flex-shrink-0',
          isSuperAdmin ? 'bg-gray-950' : 'bg-[#0a4a32]'
        ]"
      >
        <Link :href="route('dashboard')" class="flex items-center">
          <img src="/assets/mbh-horizontal.png" class="logo-glow h-14" />
        </Link>
        <button @click="sidebarOpen = false" type="button" aria-label="Tutup menu" class="lg:hidden grid h-11 w-11 place-items-center text-white">
          <Bars3CenterLeftIcon class="w-6 h-6" />
        </button>
      </div>

      <!-- Navigation Menu -->
      <nav class="min-h-0 flex-1 space-y-1 overflow-y-auto px-4 py-6">
        <Link
          v-for="item in navigation"
          :key="item.name"
          :href="route(item.href)"
          @click="sidebarOpen = false"
          :class="[
            'flex items-center gap-3 px-4 py-3 rounded-lg transition text-sm font-medium',
            route().current(item.href) || route().current(item.href + '.*')
              ? (isSuperAdmin ? 'bg-red-500 text-white' : 'bg-[#c9a96e] text-[#0d5c3e]')
              : 'text-gray-300 hover:bg-white/10 hover:text-white'
          ]"
        >
          <component :is="item.icon" class="w-5 h-5" />
          {{ item.name }}
        </Link>
      </nav>

      <!-- Footer Sidebar (Lihat Website Publik) -->
      <div class="p-4 border-t border-white/10 flex-shrink-0">
        <Link 
          :href="route('public.home')" 
          target="_blank" 
          class="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:text-white rounded-lg hover:bg-white/10 transition"
        >
          <GlobeAltIcon class="w-4 h-4" />
          Lihat Website Publik
        </Link>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-h-screen min-w-0 max-w-full">
      <!-- Top Navbar -->
      <header class="bg-white shadow-sm sticky top-0 z-30">
        <div class="flex items-center justify-between h-16 px-4 lg:px-8">
          <button @click="sidebarOpen = true" type="button" aria-label="Buka menu" :aria-expanded="sidebarOpen" class="lg:hidden grid h-11 w-11 place-items-center text-gray-600">
            <Bars3Icon class="w-6 h-6" />
          </button>

          <div class="flex-1"></div>

          <div class="flex items-center gap-4">
            <div class="relative user-menu-container">
              <button 
                @click.stop="toggleUserMenu" 
                class="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                <UserCircleIcon class="w-8 h-8 text-gray-400" />
                <div class="text-left hidden md:block">
                  <div class="font-semibold">{{ page.props.auth.user.name }}</div>
                  <div :class="['text-xs', isSuperAdmin ? 'text-red-500' : 'text-gray-500']">
                    {{ userRole }}
                  </div>
                </div>
                <ChevronDownIcon class="w-4 h-4" />
              </button>

              <div v-if="userMenuOpen" class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 border z-50">
                <Link 
                  :href="route('profile.show')" 
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Profil
                </Link>
                <Link 
                  v-if="isSuperAdmin" 
                  :href="route('settings.index')" 
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Pengaturan
                </Link>
                <Link 
                  :href="route('logout')" 
                  method="post" 
                  as="button" 
                  class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                >
                  Logout
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1 p-4 lg:p-8 justify-self-stretch">
        <FlashMessage />
        <slot />
      </main>
    </div>
  </div>
</template>
<style scoped>
.logo-glow {
  filter:
    drop-shadow(2px 0 0 #ffffff)
    drop-shadow(-2px 0 0 #ffffff)
    drop-shadow(0 2px 0 #ffffff)
    drop-shadow(0 -2px 0 #ffffff);
}
</style>