import React from 'react'
import { FaGithub } from "react-icons/fa"
import { HiOutlineMail } from "react-icons/hi"

const FooterBar = () => {
    return (
        <div className='bg-gradient-to-r from-[#E7E4F8] to-indigo-50/50 py-5'>
            <div className='container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4'>
                <p className='text-muted text-sm font-medium'>
                    © <a href="https://github.com/sam-holtz" target="_blank" rel="noopener noreferrer" className="text-textBlue hover:text-my-pink transition-colors font-semibold">Sam Holtz</a> — All Rights Reserved
                </p>
                <div className='flex items-center gap-3'>
                    <a href="mailto:samholtz1205@gmail.com" className='bg-textBlue hover:bg-my-pink text-white p-2.5 rounded-full transition-colors' aria-label="Email">
                        <HiOutlineMail className="w-5 h-5" />
                    </a>
                    <a href="https://github.com/sam-holtz" target="_blank" rel="noopener noreferrer" className='bg-textBlue hover:bg-my-pink text-white p-2.5 rounded-full transition-colors' aria-label="GitHub">
                        <FaGithub className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </div>
    )
}

export default FooterBar