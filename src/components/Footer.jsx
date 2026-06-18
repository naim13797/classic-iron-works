import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-black text-white p-6">
      <div className="container mx-auto px-6 text-center">
        © {new Date().getFullYear()} Iron & Steel Shop. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer