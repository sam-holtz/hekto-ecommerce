import React from 'react' 
import Button from '../../../components/Button/Button'

const Hero = () => {
    return (
        <section className='relative overflow-hidden bg-gradient-to-br from-my-lightpink via-white to-indigo-50/50'> 
            <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(251,46,134,0.08)_0%,_transparent_50%)] pointer-events-none' />
            <div className='container mx-auto relative flex flex-col md:flex-row items-center p-6 md:p-8 py-16 md:py-24'>
                <div className='flex-1 text-center md:text-left max-w-xl'>
                    <span className='inline-block px-4 py-1.5 rounded-full bg-my-pink/10 text-my-pink font-semibold text-sm mb-6'>Best Furniture For Your Castle</span>
                    <h1 className='fnt font-bold text-4xl sm:text-5xl lg:text-6xl text-sectionTitle leading-tight py-4'>
                        New Furniture Collection <br />
                        <span className='text-transparent bg-clip-text bg-gradient-to-r from-my-pink to-my-purple'>Trends in 2025</span>
                    </h1>
                    <p className='text-my-subText text-base md:text-lg mb-8 max-w-md'>Discover premium furniture that transforms your space. Curated collections for modern living.</p>
                    <Button
                        className="inline-flex items-center justify-center bg-gradient-to-r from-my-pink to-my-purple hover:opacity-95 px-8 py-4 rounded-xl text-white fnt font-semibold shadow-soft transition-all duration-250 hover:shadow-card-hover"
                        title="Shop Now"
                        link="/products" />
                </div>
                <div className='flex-1 flex justify-center mt-8 md:mt-0'>
                    <img src="/images/hero.png" className='w-full max-w-[500px] lg:max-w-[600px] h-auto object-cover rounded-2xl shadow-card-hover' alt="Furniture collection" />
                </div>
            </div>
        </section>
    )
}

export default Hero