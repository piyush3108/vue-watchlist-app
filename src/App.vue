<template>
  <div class="app">
    <h1>Watchlist Dashboard</h1>
    <div class="stock-count">
      <span>count: {{ stockCount }}</span>
    </div>
    <!-- TODO: render <StockCard> for each stock in the store -->
    <div class="stocks-section">
      <div class="stock-list" v-if="stocks.length">
        <StockCard 
          v-for="stock in stocks" :key="stock.symbol"
          :symbol="stock.symbol" 
          :price="stock.price" 
          :flash="stock.flash" 
          @removeStock="removeStockFromList(stock.symbol)"
        />
      </div>
      <span v-else> No Stocks available ... </span>
    </div>
    <!-- TODO: render an "Add stock" form -->
    <div>
      <form class="add-stock-form" @submit.prevent="addStockToList">
        <label for="symbol">Stock</label>
        <input type="text" id="symbol" placeholder="Enter Stock Name:" v-model="stockForm.symbol"/>

        <label for="price">Price</label>
        <input type="number" id="price" placeholder="Enter Stock Price:" v-model="stockForm.price"/>

        <button type="submit">Submit</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useWatchListStore } from './stores/watchlist.js'
import { storeToRefs } from 'pinia'
import StockCard from './components/StockCard.vue'

const watchListStore = useWatchListStore()

// storeToRefs preserves reactivity for state + getters
const { stocks, stockCount } = storeToRefs(watchListStore)

// Actions destructure directly — no storeToRefs needed
const { addStock, removeStock, updatePrice } = watchListStore

const stockForm = reactive({
  symbol: '',
  price: 0
})

function addStockToList() {
  addStock(stockForm.symbol, stockForm.price)
}

function removeStockFromList(symbol) {
  removeStock(symbol)
}

</script>
<style scoped>
.app {
  max-width: 480px;
  margin: 0 auto;
  padding: 24px;
  font-family: sans-serif;
}

.stock-count {
  border-bottom: solid 1px grey;
  span {
    font-weight: bold;
    font-size: large;
  }
}

.stocks-section {
  margin: 10px 0;
  border-bottom: solid 1px grey;
}

.add-stock-form {
  display: flex;
  padding: 5px;

  label, input {
    margin: 5px;
  }
}
</style>