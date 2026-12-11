import { useContext } from 'react'
import { Data } from './Service'

function Cart() {
  const { cart, setcart, setcount } = useContext(Data)

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  function removeItem(index) {
    const updated = cart.filter((_, i) => i !== index)
    setcart(updated)
    setcount(updated.length)
  }

  if (cart.length === 0) {
    return <h2 style={{ textAlign: 'center' }}>Your cart is empty</h2>
  }

  return (
    <div className="cart-page">
      <h1>Cart ({cart.length})</h1>

      {cart.map((item, i) => (
        <div key={i} className="cart-row">
          <img src={item.image} alt={item.name} />
          <div className="cart-info">
            <h3>{item.name}</h3>
            <p>₹{item.price.toLocaleString('en-IN')}</p>
          </div>
          <button className="add-btn" onClick={() => removeItem(i)}>
            Remove
          </button>
        </div>
      ))}

      <h2>Total: ₹{total.toLocaleString('en-IN')}</h2>
    </div>
  )
}

export default Cart