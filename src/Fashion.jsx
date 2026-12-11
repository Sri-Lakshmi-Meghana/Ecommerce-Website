import { useContext } from 'react'
import { Data } from './Service'

const products = [
  { id: 1, name: 'Polo Sweater', price: 37000, image: '/Fashion.jpa/polo.webp' },
  { id: 2, name: 'Adidas', price: 12000, image: '/Fashion.jpa/shoes.webp' },
  { id: 3, name: 'Trouser', price: 900, image: '/Fashion.jpa/Trousers.webp' },
  { id: 4, name: 'Rolex Watch', price: 200000, image: '/Fashion.jpa/rolex.webp' },
  { id: 5, name: 'Formal Shirt', price: 1400, image: 'public/Fashion.jpa/shirt.avif' },
  { id: 6, name: 'Saree', price: 3500, image: 'public/Fashion.jpa/saree.jpg' },
  { id: 7, name: 'Jacket', price: 6000, image: '/Fashion.jpa/Jacket.webp' },
  { id: 8, name: 'Lehenga', price: 5000, image: 'public/Fashion.jpa/Lehenga.jpg' },
  { id: 9, name: 'Men Leather Belt', price: 500, image: 'public/Fashion.jpa/belt.jpg' },
  { id: 10, name: 'Garden Muse Scarf', price: 6000, image: 'public/Fashion.jpa/scarf.avif' },
  { id: 11, name: 'Handbag', price: 2000, image: 'public/Fashion.jpa/handbag.jpg' },
  { id: 12, name: 'Wayfarer sunglasses Mens', price: 3500, image: 'public/Fashion.jpa/glasses.jpg' },
  { id: 13, name: 'New Era Mens Cap', price: 4000, image: 'public/Fashion.jpa/cap.jpg' },
  { id: 14, name: 'Party Wear Dress For Women', price: 10000, image: 'public/Fashion.jpa/dress.webp' },
  { id: 15, name: 'Wool Cardigan', price: 30000, image: '/Fashion.jpa/men.webp' },

]

function Fashion() {
  const { setcount, cart, setcart } = useContext(Data)

  function addToCart(item) {
    const updated = [...cart, item]
    setcart(updated)
    setcount(updated.length)
  }

  return (
    <div className="page">
      <h1>Fashion</h1>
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

export default Fashion