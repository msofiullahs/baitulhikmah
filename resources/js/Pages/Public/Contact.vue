<script setup>
import { computed } from 'vue';
import { Head, useForm, usePage } from '@inertiajs/vue3';
import PublicLayout from '@/Layouts/PublicLayout.vue';
import { MapPinIcon, PhoneIcon, EnvelopeIcon, ClockIcon } from '@heroicons/vue/24/outline';

defineProps({
  pengurus: Array,
  map: Object,
});

const page = usePage();
const profile = computed(() => page.props.mosqueProfile);
const socialLinks = computed(() => [
  { key: 'facebook', label: 'Facebook' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'tiktok', label: 'TikTok' },
].filter(({ key }) => profile.value[key]));

const form = useForm({
  nama: '',
  email: '',
  subjek: '',
  pesan: '',
});

const submitContact = () => {
  form.post(route('public.contact.store'), {
    onSuccess: () => {
      form.reset();
    },
  });
};
</script>

<template>
  <PublicLayout>
    <Head title="Kontak Kami" />

    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-primary to-primary-light text-white py-16">
      <div class="max-w-7xl mx-auto px-4 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">Hubungi Kami</h1>
        <p class="text-lg opacity-90 max-w-2xl mx-auto">Kami siap melayani pertanyaan dan kebutuhan Anda</p>
      </div>
    </section>

    <div class="max-w-7xl mx-auto px-4 -mt-10 relative z-10 pb-16">
      
      <div class="grid md:grid-cols-2 gap-8">
        
        <!-- Contact Information -->
        <div class="min-w-0 bg-white rounded-xl shadow-lg p-5 sm:p-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Informasi Kontak</h2>
          
          <div class="space-y-6">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPinIcon class="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 class="font-semibold text-gray-800 mb-1">Alamat</h3>
                <p class="text-gray-600 [overflow-wrap:anywhere]">{{ profile.alamat || '-' }}</p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <PhoneIcon class="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 class="font-semibold text-gray-800 mb-1">Telepon / WhatsApp</h3>
                <component :is="profile.whatsapp_url ? 'a' : 'span'" :href="profile.whatsapp_url"
                           class="text-gray-600 [overflow-wrap:anywhere] hover:underline">
                  {{ profile.no_telepon || '-' }}
                </component>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <EnvelopeIcon class="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 class="font-semibold text-gray-800 mb-1">Email</h3>
                <component :is="profile.email_url ? 'a' : 'span'" :href="profile.email_url"
                           class="text-gray-600 [overflow-wrap:anywhere] hover:underline">
                  {{ profile.email || '-' }}
                </component>
              </div>
            </div>
          </div>

          <!-- Pengurus -->
          <div v-if="pengurus.length" class="mt-8 pt-8 border-t">
            <h3 class="font-semibold text-gray-800 mb-4">Pengurus Ta'mir</h3>
            <div class="space-y-3">
              <div v-for="p in pengurus" :key="p.jabatan" class="flex justify-between items-center pb-2 border-b last:border-0">
                <div>
                  <p class="font-medium text-gray-800">{{ p.jabatan }}</p>
                  <p v-if="p.nama" class="text-sm text-gray-600">{{ p.nama }}</p>
                </div>
                <a v-if="p.no_hp" :href="'https://wa.me/' + p.no_hp" target="_blank" rel="noopener noreferrer" class="text-primary hover:text-primary-light text-sm font-medium">Hubungi</a>
              </div>
            </div>
          </div>

          <!-- Social Media -->
          <div v-if="socialLinks.length" class="mt-8 border-t pt-8">
            <h3 class="mb-4 font-semibold text-gray-800">Ikuti Kami di Media Sosial</h3>
            <div class="flex flex-wrap gap-3">
              <a v-for="{ key, label } in socialLinks" :key="key" :href="profile[key]" :aria-label="label" :title="label"
                 target="_blank" rel="noopener noreferrer"
                 class="flex h-11 w-11 items-center justify-center rounded-full bg-primary transition hover:bg-primary-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <img :src="`/assets/social/${key}.svg`" alt="" class="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="min-w-0 bg-white rounded-xl shadow-lg p-5 sm:p-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Kirim Pesan</h2>
          
          <form @submit.prevent="submitContact" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap *</label>
              <input 
                v-model="form.nama" 
                type="text" 
                required 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="Masukkan nama Anda"
              />
              <span v-if="form.errors.nama" class="text-red-500 text-xs">{{ form.errors.nama }}</span>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input 
                v-model="form.email" 
                type="email" 
                required 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="nama@email.com"
              />
              <span v-if="form.errors.email" class="text-red-500 text-xs">{{ form.errors.email }}</span>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Subjek *</label>
              <input 
                v-model="form.subjek" 
                type="text" 
                required 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="Subjek pesan Anda"
              />
              <span v-if="form.errors.subjek" class="text-red-500 text-xs">{{ form.errors.subjek }}</span>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Pesan *</label>
              <textarea 
                v-model="form.pesan" 
                rows="5" 
                required 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-none"
                placeholder="Tulis pesan Anda di sini..."
              ></textarea>
              <span v-if="form.errors.pesan" class="text-red-500 text-xs">{{ form.errors.pesan }}</span>
            </div>

            <button 
              type="submit" 
              :disabled="form.processing" 
              class="w-full bg-primary hover:bg-primary-light text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50"
            >
              {{ form.processing ? 'Mengirim...' : 'Kirim Pesan' }}
            </button>
          </form>
        </div>

      </div>

      <section v-if="map?.embed || map?.directions" class="mt-12 overflow-hidden rounded-xl bg-white shadow-lg">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b p-5 sm:p-6">
          <h2 class="text-xl font-bold text-gray-800 sm:text-2xl">Lokasi Kami</h2>
          <a v-if="map.directions" :href="map.directions" target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            <MapPinIcon class="h-5 w-5" /> Buka di Google Maps
          </a>
        </div>
        <iframe v-if="map.embed" :src="map.embed" title="Peta lokasi masjid" loading="lazy" allowfullscreen
                referrerpolicy="strict-origin-when-cross-origin" class="block h-72 w-full border-0 sm:h-96"></iframe>
      </section>

    </div>
  </PublicLayout>
</template>