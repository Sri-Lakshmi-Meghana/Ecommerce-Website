import { useContext } from 'react'
import { Data } from './Service'

const products = [
  { id: 101, name: 'Laptop', price: 70000, image: '/Fashion.jpa/laptop.avif' },
  { id: 102, name: 'Fridge', price: 180000, image: 'public/Fashion.jpa/fridge.jpg' },
  { id: 103, name: 'Washing Machine', price: 80000, image: '/Fashion.jpa/washing.webp' },
  { id: 104, name: 'Smart TV', price: 180000, image: '/Fashion.jpa/tv.jpg' },
  { id: 105, name: 'Oven', price: 10000, image: '/Fashion.jpa/oven.avif' },
  { id: 106, name: 'Toaster', price: 8000, image: '/Fashion.jpa/toaster.webp' },
  { id: 107, name: 'Bell Iron Box', price: 6000, image: 'public/Fashion.jpa/iron.jpg' },
  { id: 108, name: 'Camera', price: 5000, image: 'public/Fashion.jpa/cam.webp' },
  { id: 109, name: 'Smart Watch', price: 2000, image: 'public/Fashion.jpa/watch.jpg' },
  { id: 110, name: 'Power Bank', price: 1400, image: 'public/Fashion.jpa/power.jpg' },
  { id: 111, name: 'Celling Fan with Light -42 inch', price: 5500, image: 'public/Fashion.jpa/fan.jpg' },
  { id: 112, name: 'Vacuum Cleaner', price: 9000, image: 'public/Fashion.jpa/vacuum.avif' },
  { id: 113, name: 'Noise Earbuds', price: 3000, image: 'public/Fashion.jpa/buds.jpg' },
  { id: 114, name: 'Boat Bluetooth Speaker', price: 2500, image: 'public/Fashion.jpa/boat.webp' },
  { id: 115, name: '1200 Watt Mixer Griender', price: 5000, image: 'public/Fashion.jpa/mix.jpg' }

]

function Electronics() {
  const { setcount, cart, setcart } = useContext(Data)

  function addToCart(item) {
    const updated = [...cart, item]
    setcart(updated)
    setcount(updated.length)
  }

  return (
    <div className="page">
      <h1>Electronics</h1>
      <div className="product-grid">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price.toLocaleString('en-IN')}</p>
            <button className="add-btn" onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Electronics