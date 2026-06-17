<template>
  <div class="stock-card">
  	<span :class="flashClass">{{ symbol }} — ₹{{ price }}</span>
		<button @click="handleClick">Remove</button>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
	symbol: String,
	price: Number,
	flash: String
})

const emit = defineEmits(['removeStock'])

const flashClass = ref('')
let timer = null

watch(() => props.flash, (newVal, oldVal) => {
  flashClass.value = props.flash === 'up' ? 'flash-up' : props.flash === 'down' ? 'flash-down' : ''
  clearTimeout(timer)
  timer = setTimeout(() => {
    flashClass.value = ''
  }, 800)
})

function handleClick() {
  emit('removeStock', props.symbol)
}

</script>
<style scoped>
.stock-card {
	display: flex;
	margin: 10px;
	padding: 5px;
	justify-content: space-between;
	border-bottom: solid 1px gray;
}
.flash-up { background: lightgreen; }
.flash-down { background: lightcoral; }
</style>