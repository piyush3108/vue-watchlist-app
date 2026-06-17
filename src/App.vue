<template>
  <span :class="flashClass"> {{ symbol + " " + priceLabel }} </span>
  <button @click="simulatePriceChange"> Simulate Price Change </button>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useWatchListStore } from './stores/watchlist.js'
import { storeToRefs } from 'pinia'

const watchListStore = useWatchListStore()

// storeToRefs preserves reactivity for state + getters
const { stocks, stockCount } = storeToRefs(watchListStore)

// Actions destructure directly — no storeToRefs needed
const { addStock, removeStock, updatePrice } = watchListStore

const props = defineProps({
  symbol: String,
  initialPrice: Number
})

const currentPrice = ref(props.initialPrice)
const previousPrice = ref(0)
const flashClass = ref('')
let timer = null

const priceLabel = computed(() => `₹${currentPrice.value}`)
const priceDirection = computed(() => {
  return currentPrice.value > previousPrice.value 
  ? 'up' 
  : currentPrice.value < previousPrice.value 
  ? 'down' 
  : 'neutral'
})
const trackPrice = watch(currentPrice, (newVal, oldVal) => {
  previousPrice.value = oldVal
  flashClass.value = newVal > oldVal ? 'flash-green' : 'flash-red'
  clearTimeout(timer)
  timer = setTimeout(() => {
    flashClass.value = ''
  }, 800)
})

function simulatePriceChange() {
  currentPrice.value = Math.floor(Math.random() * 900) + 100
}

</script>