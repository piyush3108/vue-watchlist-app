import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useWatchListStore = defineStore('watchlist', () => {

  const stocks = ref([])

  const stockCount = computed(() => stocks.value.length)

  function addStock(symbol, price) {
    stocks.value.push({ symbol, price })
  }

  function removeStock(symbol) {
    stocks.value = stocks.value.filter(stock => stock.symbol !== symbol)
  }

  function updatePrice(symbol, newPrice) {
    const stock = stocks.value.find(stock => stock.symbol === symbol)
    if (stock) {
      stock.price = newPrice
    }
  }

  // must return everything
  return { stocks, stockCount, addStock, removeStock, updatePrice }
})