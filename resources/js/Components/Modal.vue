<script setup>
import { computed, watch, onUnmounted } from 'vue';
import { XMarkIcon } from '@heroicons/vue/24/outline';

const props = defineProps({
  show: Boolean,
  title: String,
  maxWidth: { type: String, default: 'lg' },
});

const widths = {
  sm: 'sm:max-w-sm',
  md: 'sm:max-w-md',
  lg: 'sm:max-w-lg',
  xl: 'sm:max-w-xl',
  '2xl': 'sm:max-w-2xl',
  '3xl': 'sm:max-w-3xl',
  '4xl': 'sm:max-w-4xl',
};
const maxWidthClass = computed(() => widths[props.maxWidth] ?? widths.lg);

const emit = defineEmits(['close']);

const close = () => emit('close');

watch(() => props.show, (val) => {
  if (val) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
});

onUnmounted(() => {
  document.body.style.overflow = '';
});
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="ease-out duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="show" class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex min-h-full items-center justify-center p-4">
          <!-- Backdrop -->
          <div class="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" @click="close"></div>

          <!-- Modal -->
          <Transition
            enter-active-class="ease-out duration-300"
            enter-from-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            enter-to-class="opacity-100 translate-y-0 sm:scale-100"
            leave-active-class="ease-in duration-200"
            leave-from-class="opacity-100 translate-y-0 sm:scale-100"
            leave-to-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          >
            <div v-if="show" class="relative w-full rounded-xl bg-white shadow-2xl" :class="maxWidthClass">
              <!-- Header -->
              <div class="bg-primary px-6 py-4 rounded-t-xl flex justify-between items-center">
                <h3 class="text-white font-bold text-lg">{{ title }}</h3>
                <button @click="close" class="text-white hover:text-accent transition">
                  <XMarkIcon class="w-6 h-6" />
                </button>
              </div>

              <!-- Content -->
              <div class="p-6">
                <slot />
              </div>

              <!-- Footer (optional) -->
              <div v-if="$slots.footer" class="bg-gray-50 px-6 py-4 rounded-b-xl border-t flex justify-end gap-3">
                <slot name="footer" />
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
