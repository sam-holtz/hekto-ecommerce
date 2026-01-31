import React from 'react'
import Logo from './Logo'
import Menu from './Menu' 

const Header = () => {
  return (
    <header className='bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-40 shadow-sm'>
      <div className='container mx-auto px-4'>
        <div className='flex items-center gap-8 md:gap-20 justify-between py-4'>
          <Logo />
          <Menu />
        </div> 
      </div>
    </header>
  )
}

export default Header