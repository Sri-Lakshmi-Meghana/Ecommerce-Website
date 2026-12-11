import { Route,Routes } from 'react-router-dom'
import Fashion from './Fashion'
import Electronics from './Electronics'
import Grocery from './Grocery'
import Cart from './Cart'
import Home from './Home'
function Webrouter() {
  return (
    <div>
      <Routes>
        <Route path='/fashion' element={<Fashion/>}></Route>
        <Route path='/electronics' element={<Electronics/>}></Route>
        <Route path='/grocery' element={<Grocery/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  )
}

export default Webrouter
