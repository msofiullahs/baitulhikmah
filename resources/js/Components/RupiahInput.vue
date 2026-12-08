<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
    modelValue: { type: [String, Number], default: '' },
    wholeRupiah: Boolean,
});

const emit = defineEmits(['update:modelValue']);
const input = ref(null);

function format(value) {
    const [whole, fraction] = String(value ?? '').split('.');
    const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    return fraction === undefined || (props.wholeRupiah && /^0+$/.test(fraction))
        ? grouped
        : grouped + ',' + fraction;
}

const displayValue = computed(() => format(props.modelValue));

function update(event) {
    const field = event.target;
    const raw = field.value;
    const caret = field.selectionStart ?? raw.length;
    const localAmount = raw.replace(/^\s*Rp\s*/i, '').trim().replaceAll('.', '');
    const validAmount = props.wholeRupiah ? /^\d*$/ : /^\d*(?:,\d{0,2})?$/;

    if (!validAmount.test(localAmount)) {
        field.value = displayValue.value;
        const previousCaret = Math.max(0, caret - (event.data?.length ?? 0));
        field.setSelectionRange(previousCaret, previousCaret);
        return;
    }

    const normalized = localAmount.replace(/^0+(?=\d)/, '').replace(/^,/, '0,');
    const value = normalized.replace(',', '.');
    const formatted = format(value);

    // Keep the caret beside the same digits when a thousands separator moves.
    const charactersAfterCaret = raw.slice(caret).replace(/[^\d,]/g, '').length;
    let position = formatted.length;
    let remaining = charactersAfterCaret;
    while (remaining > 0 && position > 0) {
        if (formatted[--position] !== '.') remaining--;
    }
    if (event.inputType === 'deleteContentBackward' && formatted[position - 1] === '.') {
        position--;
    }

    field.value = formatted;
    field.setSelectionRange(position, position);
    emit('update:modelValue', value);
}

defineExpose({ focus: (options) => input.value?.focus(options) });
</script>

<template>
    <input
        ref="input"
        type="text"
        :inputmode="wholeRupiah ? 'numeric' : 'decimal'"
        :value="displayValue"
        @input="update"
    />
</template>
