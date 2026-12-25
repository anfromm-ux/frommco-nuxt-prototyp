<script setup lang="ts">
defineProps<{ flags: string[], light?: boolean }>()
</script>

<template>
  <span v-if="flags.length" class="flags" :class="{ light }"><i v-for="f in flags" :key="f" :class="{ hot: HOT_FLAGS.includes(f) }">{{ f }}</i></span>
</template>

<style scoped>
.flags{display:flex;flex-wrap:wrap;gap:4px}
i{font-style:normal;font-size:13px;line-height:1;padding:4px 7px;border-radius:20px;border:1px solid #6f9dcb}
i.hot{background:#6e1a2c;border-color:#e0637c;color:#fff}
.light i{border-color:#9aa7ba}.light i.hot{background:#fbe9ea;border-color:#d98089;color:#8d0c10}
</style>
