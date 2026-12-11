import { useState, useEffect, createContext } from 'react'
export const Data = createContext()
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || []
  } catch {
    return []
  }
}

function Server({ children }) {
  const [cart, setcart] = useState(loadCart)
  const [count, setcount] = useState(cart.length)
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  return (
    <Data.Provider value={{ count, setcount, cart, setcart }}>
      {children}
    </Data.Provider>
  )
}
export default Server