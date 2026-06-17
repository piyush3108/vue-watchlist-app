import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useWatchListStore = defineStore('watchlist', () => {

  const stocks = ref([])

  const stockCount = computed(() => stocks.value.length)

  function addStock(symbol, price) {
    const stockExists = stocks.value.some(stock => stock.symbol === symbol)
    if(!stockExists) {
      stocks.value.push({ symbol, price, prevPrice: price, flash: null })
    } else {
      updatePrice(symbol, price)
    }
  }

  function removeStock(symbol) {
    stocks.value = stocks.value.filter(stock => stock.symbol !== symbol)
  }

  function updatePrice(symbol, newPrice) {
    const stock = stocks.value.find(stock => stock.symbol === symbol)
    if (stock) {
      stock.prevPrice = stock.price
      stock.price = newPrice
      stock.flash = stock.prevPrice < newPrice ? 'up' : 'down'
    }
  }

  // must return everything
  return { stocks, stockCount, addStock, removeStock, updatePrice }
})