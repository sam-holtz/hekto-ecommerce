import React from 'react'
import { Link } from 'react-router-dom'

const Logo = () => {
  return (
    <Link to="/" className="block">
      <img src="/images/logo.png" className='w-[98px] object-cover hover:opacity-90 transition-opacity' alt="Hekto" />
    </Link>
  )
}

export default Logo