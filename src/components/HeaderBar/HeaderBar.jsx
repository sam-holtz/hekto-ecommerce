import React from 'react'
import { HiOutlineMail } from 'react-icons/hi'

const HeaderBar = () => {
    return (
        <div className='bg-gradient-to-r from-my-purple to-indigo-600 py-2.5'>
            <div className="container mx-auto px-4 flex flex-wrap items-center justify-center md:justify-between gap-2 text-white/95 text-sm">
                <span className="flex items-center gap-2">
                    <HiOutlineMail className="w-4 h-4" />
                    <a href="mailto:samholtz1205@gmail.com" className="hover:text-white transition-colors">samholtz1205@gmail.com</a>
                </span>
                <div className="flex items-center gap-4">
                    <span className="hidden sm:inline">Free shipping on orders over $50</span>
                    <a href="https://github.com/sam-holtz" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-medium">
                        GitHub
                    </a>
                </div>
            </div>
        </div>
    )
}

export default HeaderBar