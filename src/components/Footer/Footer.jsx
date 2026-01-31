import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Header/Logo'
import FooterBar from '../FooterBar/FooterBar'
import { HiOutlineMail } from 'react-icons/hi'

const Footer = () => {
    return (
        <footer>
            <div className='bg-gradient-to-b from-[#EEEFFB] to-white py-16'>
                <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
                    <div className='space-y-6'>
                        <Logo />
                        <form className='flex flex-col sm:flex-row gap-3'>
                            <input type="email"
                                placeholder='Enter your email'
                                className='flex-1 border border-my-gray rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-my-pink/30 focus:border-my-pink transition-all' />
                            <button type="submit" className='bg-my-pink hover:bg-my-pink/90 text-white px-6 py-3 rounded-lg font-medium transition-colors whitespace-nowrap'>Sign Up</button>
                        </form>
                        <div>
                            <h6 className='text-sectionTitle fnt font-semibold text-lg mb-2'>Contact</h6>
                            <a href="mailto:samholtz1205@gmail.com" className='text-my-subText hover:text-my-pink flex items-center gap-2 transition-colors'>
                                <HiOutlineMail className="w-5 h-5" />
                                samholtz1205@gmail.com
                            </a>
                            <a href="https://github.com/sam-holtz" target="_blank" rel="noopener noreferrer" className='text-my-subText hover:text-my-pink block mt-1 transition-colors'>GitHub</a>
                        </div>
                    </div>
                    <div>
                        <h2 className='text-sectionTitle fnt text-xl font-semibold mb-6'>Categories</h2>
                        <ul className='text-my-subText space-y-3'>
                            <li><Link to="/products" className='hover:text-my-pink transition-colors'>Laptops & Computers</Link></li>
                            <li><Link to="/products" className='hover:text-my-pink transition-colors'>Cameras & Photography</Link></li>
                            <li><Link to="/products" className='hover:text-my-pink transition-colors'>Smart Phones & Tablets</Link></li>
                            <li><Link to="/products" className='hover:text-my-pink transition-colors'>Video Games & Consoles</Link></li>
                            <li><Link to="/products" className='hover:text-my-pink transition-colors'>Waterproof Headphones</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h2 className='text-sectionTitle fnt text-xl font-semibold mb-6'>Pages</h2>
                        <ul className='text-my-subText space-y-3'>
                            <li><Link to="/" className='hover:text-my-pink transition-colors'>Home</Link></li>
                            <li><Link to="/about" className='hover:text-my-pink transition-colors'>About</Link></li>
                            <li><Link to="/products" className='hover:text-my-pink transition-colors'>Products</Link></li>
                            <li><Link to="/contact" className='hover:text-my-pink transition-colors'>Contact</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
           <FooterBar />   
        </footer>
    )
}

export default Footer