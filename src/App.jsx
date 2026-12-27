import { useEffect, useState } from 'react'
import AboutUs from './AboutUs'
import ProductList, { Navbar } from './ProductList'
import CartItem from './CartItem'
import './App.css'

function App() {
  const [page, setPage] = useState(window.location.hash || '#home')

  useEffect(() => {
    function handleNavigation() {
      setPage(window.location.hash || '#home')
      window.scrollTo(0, 0)
    }

    window.addEventListener('hashchange', handleNavigation)
    return () => window.removeEventListener('hashchange', handleNavigation)
  }, [])

  function showPlants() {
    window.location.hash = 'plants'
  }

  return (
    <>
      <Navbar page={page} />
      {page === '#plants' ? (
        <ProductList />
      ) : page === '#cart' ? (
        <CartItem onContinueShopping={showPlants} />
      ) : (
        <main className="landing-page">
          <div className="welcome">
            <h1><span>Welcome to</span> Paradise Nursery</h1>
            <AboutUs />
            <button className="get-started-button" onClick={showPlants}>
              Get Started
            </button>
          </div>
        </main>
      )}
    </>
  )
}

export default App
