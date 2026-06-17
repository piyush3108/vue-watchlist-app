<template>
  <span>{{ symbol }} — ₹{{ price }}</span>
	<button @click="handleClick">{{ buttonText }}</button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
	symbol: String,
	price: Number,
	isWatchlisted: Boolean
})

const emit = defineEmits(['toggleWatchlist'])

function handleClick() {
  emit('toggleWatchlist', props.symbol)
}

const buttonText = computed(() => props.isWatchlisted ? 'Remove' : 'Add to Watchlist')

</script>