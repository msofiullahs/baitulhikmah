<script setup>
import { computed, ref, watch } from 'vue';

const props = defineProps({
    id: { type: String, required: true },
    modelValue: Object,
    accept: String,
    required: Boolean,
    maxMb: { type: Number, default: 2 },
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

const processing = ref(false);
const localError = ref('');

async function preparePhoto(file) {
    const limit = props.maxMb * 1024 * 1024;
    const phoneFormat = /\.(heic|heif|avif)$/i.test(file.name) || /^image\/(heic|heif|avif)$/.test(file.type);
    if (!cameraAccept.value || (!phoneFormat && (!file.type.startsWith('image/') || file.size <= limit))) {
        return file;
    }

    const image = new Image();
    image.src = URL.createObjectURL(file);
    try {
        await image.decode();
        const scale = Math.min(1, 2048 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext('2d');
        context.fillStyle = 'white';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        for (const quality of [0.88, 0.75, 0.6, 0.45]) {
            const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));
            if (blob && blob.size <= limit) {
                return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: blob.type });
            }
        }
        throw new Error('Image too large');
    } finally {
        URL.revokeObjectURL(image.src);
    }
}

async function selectPhoto(event) {
    const file = event.target.files[0];
    if (!file || processing.value) return;
    const field = input.value;
    localError.value = '';
    processing.value = true;
    field.setCustomValidity('Tunggu hingga foto selesai diproses.');
    try {
        const prepared = await preparePhoto(file);
        if (field !== input.value) return;
        if (event.target !== field) field.value = '';
        emit('update:modelValue', prepared);
    } catch {
        if (field !== input.value) return;
        field.value = '';
        emit('update:modelValue', null);
        localError.value = 'Foto tidak dapat diproses. Pilih JPG atau PNG hingga ' + props.maxMb + ' MB.';
    } finally {
        if (camera.value) camera.value.value = '';
        field.setCustomValidity('');
        processing.value = false;
    }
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
               @change="selectPhoto" :aria-busy="processing" @click="processing && $event.preventDefault()"
               class="block w-full text-sm text-gray-600 file:mr-3 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-2 file:font-medium hover:file:bg-gray-200" />
        <template v-if="cameraAccept">
            <input ref="camera" type="file" accept="image/*" capture="environment" hidden @change="selectPhoto" />
            <button type="button" class="camera-button rounded-md bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700"
                    :disabled="processing" @click="camera.click()">Ambil Foto</button>
        </template>
        <p v-if="processing" role="status" class="text-sm text-gray-600">Memproses foto…</p>
        <div v-if="previewUrl">
            <a :href="previewUrl" target="_blank" rel="noopener noreferrer" class="inline-block text-sm font-medium text-primary hover:underline">
                <img v-if="isImage" :src="previewUrl" :alt="modelValue ? 'Pratinjau gambar baru' : 'Gambar tersimpan'"
                     class="max-h-40 max-w-full rounded-md border object-contain" />
                <span v-else>{{ modelValue ? 'Buka ' + modelValue.name : 'Buka lampiran tersimpan' }}</span>
            </a>
        </div>
        <p v-if="localError || error" :id="id + '-error'" class="text-sm text-red-600">{{ localError || error }}</p>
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
