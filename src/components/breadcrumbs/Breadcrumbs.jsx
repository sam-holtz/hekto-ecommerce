import React from 'react'
import { Link } from 'react-router-dom'

const Breadcrumbs = (props) => {
    return (
        <div className='py-24 md:py-28 bg-gradient-to-b from-[#F6F5FF] to-white'>
            <div className="container mx-auto px-4">
                <h1 className='fnt text-3xl md:text-4xl text-textBlue font-bold pb-3'>{props.title}</h1>
                <nav className='flex items-center gap-2 text-base text-my-subText'>
                    <Link to="/" className='hover:text-my-pink transition-colors'>Home</Link>
                    <span>/</span>
                    <span className='text-my-pink font-medium'>{props.title}</span>
                </nav>
            </div>
        </div>
    )
}

export default Breadcrumbs