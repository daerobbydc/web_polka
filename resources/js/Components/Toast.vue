<script setup>
import { ref, watch } from 'vue';
import { usePage } from '@inertiajs/vue3';

const page = usePage();
const visible = ref(false);
const message = ref('');
const type = ref('success');
let timeoutId = null;

const showToast = (msg, msgType = 'success') => {
    message.value = msg;
    type.value = msgType;
    visible.value = true;

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
        visible.value = false;
    }, 4000);
};

watch(
    () => page.props.flash,
    (flash) => {
        if (flash?.success) {
            showToast(flash.success, 'success');
        } else if (flash?.error) {
            showToast(flash.error, 'error');
        } else if (flash?.status) {
            showToast(flash.status, 'info');
        }
    },
    { deep: true, immediate: true }
);
</script>

<template>
    <div
        v-if="visible"
        class="fixed top-24 right-6 z-[1070] max-w-sm rounded-2xl p-4 shadow-2xl border backdrop-blur-xl transition-all duration-300 flex items-start gap-3"
        :class="type === 'success'
            ? 'bg-emerald-500/90 text-white border-emerald-400'
            : type === 'error'
            ? 'bg-rose-500/90 text-white border-rose-400'
            : 'bg-blue-500/90 text-white border-blue-400'"
    >
        <span class="text-xl">
            {{ type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ' }}
        </span>
        <div class="flex-1 text-sm font-medium leading-relaxed">
            {{ message }}
        </div>
        <button @click="visible = false" class="text-white/70 hover:text-white text-lg leading-none" type="button">
            &times;
        </button>
    </div>
</template>
