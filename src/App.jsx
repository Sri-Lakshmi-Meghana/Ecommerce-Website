
import React from 'react'
import Webrouter from './Webrouter'
import Weblink from './Weblink'
import Service from './Service'
import './App.css'

function App() {
  return (
    <Service>
      <div className="app-container">

        {/* Header */}
        <header className="header">
          <h1 className="logo">
            Shop<span>Ease</span>
          </h1>
          <Weblink />
        </header>

        {/* Main Content */}
        <main className="main-content">
          <Webrouter />
        </main>

        {/* Footer */}
        <footer className="footer">
          <p> ShopEase. All rights reserved.</p>
          <p>Happy Shopping!</p>
        </footer>

      </div>
    </Service>
  )
}

export default App
