
import { useState } from 'react'
import './App.css'

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Audio',
    price: 4500,
    oldPrice: 6000,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    tag: 'BESTSELLER',
    description: 'Enjoy immersive sound and comfortable listening with these modern wireless headphones.',
  },
  {
    id: 2,
    name: 'Smart Watch Pro',
    category: 'Wearables',
    price: 8500,
    oldPrice: 10500,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    tag: 'NEW',
    description: 'A stylish smartwatch designed to keep your everyday activities organized.',
  },
  {
    id: 3,
    name: 'Premium Camera',
    category: 'Electronics',
    price: 18500,
    oldPrice: 22000,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600',
    tag: 'POPULAR',
    description: 'Capture your favorite moments with this premium camera.',
  },
  {
    id: 4,
    name: 'Modern Backpack',
    category: 'Lifestyle',
    price: 3200,
    oldPrice: 4000,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
    tag: 'SALE',
    description: 'A practical everyday backpack with a clean modern design.',
  },
  {
    id: 5,
    name: 'Wireless Speaker',
    category: 'Audio',
    price: 5500,
    oldPrice: 7000,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600',
    tag: 'POPULAR',
    description: 'Bring your music to life with a portable wireless speaker.',
  },
  {
    id: 6,
    name: 'Classic Sunglasses',
    category: 'Lifestyle',
    price: 2800,
    oldPrice: 3500,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600',
    tag: 'NEW',
    description: 'Complete your everyday look with these classic sunglasses.',
  },
]

function App() {
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [showCart, setShowCart] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const categories = ['All', 'Audio', 'Wearables', 'Electronics', 'Lifestyle']

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory =
      category === 'All' || product.category === category

    return matchesSearch && matchesCategory
  })

  const addToCart = (product) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id)

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previous, { ...product, quantity: 1 }]
    })
  }

  const updateQuantity = (id, change) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const toggleWishlist = (product) => {
    setWishlist((previous) =>
      previous.some((item) => item.id === product.id)
        ? previous.filter((item) => item.id !== product.id)
        : [...previous, product]
    )
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div className="app">
      <div className="announcement">
        Free delivery on orders above Rs. 5,000
      </div>

      <header className="navbar">
        <a className="logo" href="#home">
          NOVA<span>STORE.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Shop</a>
        </nav>

        <div className="nav-actions">
          <input
            className="search-input"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            className="cart-button"
            onClick={() => setShowCart(!showCart)}
          >
            Bag ({cartCount})
          </button>
        </div>
      </header>

      {showCart && (
        <section className="cart-panel">
          <div className="cart-heading">
            <h2>Your Shopping Bag</h2>
            <button onClick={() => setShowCart(false)}>Close ✕</button>
          </div>

          {cart.length === 0 ? (
            <p>Your shopping bag is empty.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <p>Rs. {item.price.toLocaleString()}</p>
                  </div>

                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, -1)}>
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))}

              <h3>Total: Rs. {total.toLocaleString()}</h3>
              <p className="cart-note">Checkout functionality will be added later.</p>
            </>
          )}
        </section>
      )}

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">THE FUTURE OF SHOPPING</p>
            <h1>
              Upgrade Your
              <br />
              Everyday Life.
            </h1>
            <p className="hero-description">
              Discover thoughtfully selected technology and lifestyle
              essentials made for modern living.
            </p>
            <a href="#products" className="primary-button">
              Explore Collection →
            </a>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000"
              alt="Modern electronics collection"
            />
          </div>
        </section>

        <section className="benefits">
          <div><strong>✦</strong><span>Quality Products</span></div>
          <div><strong>↗</strong><span>Fast Delivery</span></div>
          <div><strong>✓</strong><span>Secure Shopping</span></div>
          <div><strong>♡</strong><span>Customer Support</span></div>
        </section>

        <section className="categories" id="categories">
          <div className="section-heading">
            <div>
              <p className="eyebrow">EXPLORE OUR STORE</p>
              <h2>Shop by Category</h2>
            </div>
          </div>

          <div className="category-list">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item ? 'category active' : 'category'
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="products" id="products">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR SELECTION</p>
              <h2>Featured Products</h2>
            </div>
            <span>{filteredProducts.length} products</span>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <span className="product-tag">{product.tag}</span>

                  <button
                    className="wishlist-button"
                    onClick={() => toggleWishlist(product)}
                    aria-label="Toggle wishlist"
                  >
                    {wishlist.some((item) => item.id === product.id)
                      ? '♥'
                      : '♡'}
                  </button>

                  <img src={product.image} alt={product.name} />
                </div>

                <div className="product-info">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>

                  <div className="price-row">
                    <strong>Rs. {product.price.toLocaleString()}</strong>
                    <del>Rs. {product.oldPrice.toLocaleString()}</del>
                  </div>

                  <button
                    className="details-button"
                    onClick={() => setSelectedProduct(product)}
                  >
                    View Details
                  </button>

                  <button
                    className="add-button"
                    onClick={() => addToCart(product)}
                  >
                    Add to Bag +
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="empty-message">No products found.</p>
          )}
        </section>

        <section className="newsletter">
          <p className="eyebrow">STAY IN THE LOOP</p>
          <h2>Good things come to your inbox.</h2>
          <p>Discover new arrivals and special offers from NovaStore.</p>

          <a href="#home" className="primary-button">
            Explore NovaStore
          </a>
        </section>
      </main>

      {selectedProduct && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="modal-info">
              <p className="product-category">
                {selectedProduct.category}
              </p>
              <h2>{selectedProduct.name}</h2>
              <h3>Rs. {selectedProduct.price.toLocaleString()}</h3>
              <p>{selectedProduct.description}</p>

              <button
                className="add-button"
                onClick={() => {
                  addToCart(selectedProduct)
                  setSelectedProduct(null)
                }}
              >
                Add to Bag +
              </button>
            </div>
          </div>
        </div>
      )}

      <footer>
        <a className="logo" href="#home">
          NOVA<span>STORE.</span>
        </a>
        <p>Modern essentials. Better everyday living.</p>
        <p>© 2026 NovaStore. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
