import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import PropTypes from 'prop-types'
import { ShoppingCart } from 'lucide-react'
import { addItem, selectCount } from './CartSlice'
import { plantById } from './plants'
import './ProductList.css'

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: ['snake', 'spider', 'peace', 'fern', 'rubber', 'aloe'],
  },
  {
    category: 'Aromatic Plants',
    plants: ['lavender', 'jasmine', 'rosemary', 'mint', 'balm', 'hyacinth'],
  },
  {
    category: 'Insect Repellent Plants',
    plants: ['oregano', 'marigold', 'geranium', 'basil', 'lavender', 'catnip'],
  },
  {
    category: 'Medicinal Plants',
    plants: ['aloe', 'echinacea', 'peppermint', 'balm', 'chamomile', 'calendula'],
  },
  {
    category: 'Low Maintenance Plants',
    plants: ['zz', 'pothos', 'snake', 'cast-iron', 'succulents', 'aglaonema'],
  },
]

export function Navbar({ page }) {
  const totalQuantity = useSelector(selectCount)

  return (
    <nav className="navbar" aria-label="Main">
      <a href="#home" className="brand">
        <img src="./sprout.svg" alt="" width="40" height="40" />
        Paradise Nursery
      </a>
      <a href="#home" aria-current={page === '#home' ? 'page' : undefined}>Home</a>
      <a href="#plants" aria-current={page === '#plants' ? 'page' : undefined}>Plants</a>
      <a href="#cart" className="cart-link" aria-current={page === '#cart' ? 'page' : undefined}>
        <ShoppingCart size={22} />
        Cart <span className="cart-count" aria-live="polite">{totalQuantity}</span>
      </a>
    </nav>
  )
}

Navbar.propTypes = { page: PropTypes.string.isRequired }

function ProductList() {
  const dispatch = useDispatch()
  const cart = useSelector(state => state.cart.items)
  const [category, setCategory] = useState('')

  // Rebuild the button states when returning from the cart.
  const [addedToCart, setAddedToCart] = useState(() =>
    Object.fromEntries(cart.map(item => [item.name, true]))
  )

  function handleAddToCart(plant) {
    dispatch(addItem(plant))
    setAddedToCart(previous => ({ ...previous, [plant.name]: true }))
  }

  const groups = plantsArray.filter(group => !category || group.category === category)

  return (
    <main className="catalog">
      <div className="catalog-heading">
        <h1>Our Plants</h1>
        <select aria-label="Plant category" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {plantsArray.map(group => <option key={group.category}>{group.category}</option>)}
        </select>
      </div>

      {groups.map(group => (
        <section key={group.category}>
          <h2>{group.category}</h2>
          <div className="product-grid">
            {group.plants.map(id => {
              const plant = plantById[id]
              const added = addedToCart[plant.name]

              return (
                <article className="product-card" key={id}>
                  <img src={plant.image} alt={plant.name} loading="lazy" />
                  <h3>{plant.name} <span>{plant.cost}</span></h3>
                  <p>{plant.description}</p>
                  <button disabled={added} onClick={() => handleAddToCart(plant)}>
                    {added ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </main>
  )
}

export default ProductList
