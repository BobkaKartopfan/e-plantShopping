import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './CartSlice'
import { plantById } from './plants'

const cartKey = 'paradise-nursery-cart'

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey) || '{}')
    return Object.entries(saved)
      .filter(([id, quantity]) => Object.hasOwn(plantById, id) && Number.isSafeInteger(quantity) && quantity > 0)
      .map(([id, quantity]) => ({ ...plantById[id], quantity }))
  } catch {
    return []
  }
}

const store = configureStore({
  reducer: { cart: cartReducer },
  preloadedState: { cart: { items: loadCart() } },
})

store.subscribe(() => {
  // Only persist quantities. Look up current prices and details on reload.
  const quantities = Object.fromEntries(store.getState().cart.items.map(item => [item.id, item.quantity]))
  try {
    localStorage.setItem(cartKey, JSON.stringify(quantities))
  } catch {
    // The cart still works in memory when the browser blocks storage.
  }
})

export default store
