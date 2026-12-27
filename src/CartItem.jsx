import { useDispatch, useSelector } from 'react-redux'
import PropTypes from 'prop-types'
import { removeItem, updateQuantity, selectCount } from './CartSlice'
import './CartItem.css'

function CartItem({ onContinueShopping }) {
  const cart = useSelector(state => state.cart.items)
  const count = useSelector(selectCount)
  const dispatch = useDispatch()

  function calculateTotalCost(item) {
    return parseFloat(item.cost.substring(1)) * item.quantity
  }

  function calculateTotalAmount() {
    return cart.reduce((total, item) => total + calculateTotalCost(item), 0)
  }

  function handleIncrement(item) {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }))
  }

  function handleDecrement(item) {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }))
    } else {
      handleRemove(item)
    }
  }

  function handleRemove(item) {
    dispatch(removeItem(item.name))
  }

  function handleCheckoutShopping() {
    alert('Checkout is coming soon!')
  }

  return (
    <main className="cart-container">
      <h1>Shopping Cart</h1>
      <div className="cart-summary" aria-live="polite">
        <span>{count} {count === 1 ? 'plant' : 'plants'}</span>
        <strong>Total Cart Amount: ${calculateTotalAmount().toFixed(2)}</strong>
      </div>

      {cart.length === 0 && <p className="empty-cart">Your cart is empty.</p>}

      {cart.map(item => (
        <article className="cart-item" key={item.name}>
          <img src={item.image} alt={item.name} />
          <div>
            <h2>{item.name}</h2>
            <p>{item.cost} each</p>
            <div className="quantity">
              <button aria-label={'Decrease ' + item.name} onClick={() => handleDecrement(item)}>−</button>
              <span>{item.quantity}</span>
              <button aria-label={'Increase ' + item.name} onClick={() => handleIncrement(item)}>+</button>
            </div>
          </div>
          <div className="cart-item-total">
            <strong>${calculateTotalCost(item).toFixed(2)}</strong>
            <button className="delete" onClick={() => handleRemove(item)}>Delete</button>
          </div>
        </article>
      ))}

      <div className="cart-actions">
        <button onClick={onContinueShopping}>Continue Shopping</button>
        <button onClick={handleCheckoutShopping}>Checkout</button>
      </div>
    </main>
  )
}

CartItem.propTypes = { onContinueShopping: PropTypes.func.isRequired }

export default CartItem
