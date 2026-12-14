<script setup>
import { computed, ref, watch } from 'vue';

const props = defineProps({
    id: { type: String, required: true },
    modelValue: Object,
    accept: String,
    required: Boolean,
    helpId: String,
    savedPath: String,
    error: String,
});
const emit = defineEmits(['update:modelValue']);
const input = ref(null);
const camera = ref(null);
const cameraAccept = computed(() => props.accept?.split(',')
    .map(type => type.trim())
    .filter(type => type.startsWith('image/'))
    .join(','));

function selectPhoto(event) {
    const file = event.target.files[0];
    if (!file) return;
    input.value.value = '';
    event.target.value = '';
    emit('update:modelValue', file);
}

const selectedUrl = ref(null);

watch(() => props.modelValue, (file, _, onCleanup) => {
    if (!file) {
        if (input.value) input.value.value = '';
        return;
    }

    const url = URL.createObjectURL(file);
    selectedUrl.value = url;
    onCleanup(() => {
        URL.revokeObjectURL(url);
        selectedUrl.value = null;
    });
});

const savedUrl = computed(() => {
    if (!props.savedPath) return null;
    if (/^https?:\/\//i.test(props.savedPath) || /^\/(?!\/)/.test(props.savedPath)) return props.savedPath;
    return '/storage/' + props.savedPath;
});
const previewUrl = computed(() => selectedUrl.value || savedUrl.value);
const isImage = computed(() => {
    const file = props.modelValue;
    const imageExtension = /\.(avif|gif|jpe?g|png|webp|bmp|heic|heif)$/i;
    return file
        ? file.type.startsWith('image/') || imageExtension.test(file.name)
        : imageExtension.test((props.savedPath || '').split(/[?#]/, 1)[0]);
});
</script>

<template>
    <div class="mt-1 space-y-2">
        <input :id="id" ref="input" type="file" :accept="accept" :required="required && !modelValue"
               :aria-describedby="[helpId, error && id + '-error'].filter(Boolean).join(' ') || undefined"
               @change="emit('update:modelValue', $event.target.files[0] ?? null)"
               class="block w-full text-sm text-gray-600 file:mr-3 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-2 file:font-medium hover:file:bg-gray-200" />
        <template v-if="cameraAccept">
            <input ref="camera" type="file" :accept="cameraAccept" capture="environment" hidden @change="selectPhoto" />
            <button type="button" class="camera-button rounded-md bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700"
                    @click="camera.click()">Ambil Foto</button>
        </template>
        <div v-if="previewUrl">
            <a :href="previewUrl" target="_blank" rel="noopener noreferrer" class="inline-block text-sm font-medium text-primary hover:underline">
                <img v-if="isImage" :src="previewUrl" :alt="modelValue ? 'Pratinjau gambar baru' : 'Gambar tersimpan'"
                     class="max-h-40 max-w-full rounded-md border object-contain" />
                <span v-else>{{ modelValue ? 'Buka ' + modelValue.name : 'Buka lampiran tersimpan' }}</span>
            </a>
        </div>
        <p v-if="error" :id="id + '-error'" class="text-sm text-red-600">{{ error }}</p>
    </div>
</template>

<style scoped>
.camera-button {
    display: none;
}

@media (max-width: 767px), (any-pointer: coarse) {
    .camera-button {
        display: inline-block;
    }
}
</style>
