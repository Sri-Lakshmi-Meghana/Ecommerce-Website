import { useContext } from 'react'
import { Data } from './Service'

const products = [
  { id: 201, name: 'Carrots', price: 60, image: '/Fashion.jpa/carrots.png' },
  { id: 202, name: 'Tomatoes', price: 80, image: '/Fashion.jpa/tomatoes.jpg' },
  { id: 203, name: 'Orange', price: 80, image: '/Fashion.jpa/Orange.jpg' },
  { id: 204, name: 'Cheese', price: 90, image: '/Fashion.jpa/cheese.webp' },
  { id: 205, name: 'Bread', price: 150, image: '/Fashion.jpa/bread.jpg' },
  { id: 206, name: 'Sunflower Oil', price: 280, image: '/Fashion.jpa/oil.jpg' },
  { id: 207, name: 'Brown-Eggs', price: 180, image: 'public/Fashion.jpa/egg.webp' },
  { id: 208, name: 'White Sugar (1Kg)', price: 60, image: 'public/Fashion.jpa/sugar.jpg' },
  { id: 209, name: 'Onons', price: 45, image: 'public/Fashion.jpa/onions.jfif' },
  { id: 210, name: 'Apples (4)', price: 100, image: 'public/Fashion.jpa/apple.webp' },
  { id: 211, name: 'Potatoes (1/2 Kg)', price: 80, image: 'public/Fashion.jpa/potato.jpg' },
  { id: 212, name: 'Coffee Beans (350g)', price: 350, image: 'public/Fashion.jpa/coffee.jpg' },
  { id: 213, name: 'Burbon Biscuits', price: 60, image: 'public/Fashion.jpa/brown.avif' },
  { id: 214, name: 'Black Grapes (1/2 Kg)', price: 120, image: 'public/Fashion.jpa/grapes.jpg' },
  { id: 215, name: 'Beetroot (1Kg)', price: 80, image: 'public/Fashion.jpa/beetroot.jpg' }
]

function Grocery() {
  const { setcount, cart, setcart } = useContext(Data)

  function addToCart(item) {
    const updated = [...cart, item]
    setcart(updated)
    setcount(updated.length)
  }

  return (
    <div className="page">
      <h1>Grocery</h1>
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

export default Grocery