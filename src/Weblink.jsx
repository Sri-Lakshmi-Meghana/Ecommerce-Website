import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { Data } from './Service'

function Weblink() {
  const { cart } = useContext(Data)

  const linkStyle = ({ isActive }) => ({
    padding: '10px 18px',
    borderRadius: '8px',
    textDecoration: 'none',
    color: isActive ? 'white' : '#25204a',
    backgroundColor: isActive ? '#7553e8' : 'transparent'
  })

  return (
    <nav style={{ display: 'flex', gap: '8px' }}>
      <NavLink to="/" style={linkStyle}>Home</NavLink>
      <NavLink to="/fashion" style={linkStyle}>Fashion</NavLink>
      <NavLink to="/electronics" style={linkStyle}>Electronics</NavLink>
      <NavLink to="/grocery" style={linkStyle}>Grocery</NavLink>
      <NavLink to="/cart" style={linkStyle}>Cart ({cart.length})</NavLink>
    </nav>
  )
}

export default Weblink