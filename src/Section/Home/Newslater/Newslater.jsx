import React from 'react';
import Button from '../../../components/Button/Button';

const Newslater = () => {
    const divStyle = {
        backgroundImage: `url('/images/newslater/newslater.png')`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition:'center center',
        width: '100%', 
        padding:"75px 0px"
    };

    return (
        <div className="relative" style={divStyle}>
            <div className="absolute inset-0 z-0 bg-gray-300 opacity-50"></div>
            <div className="textDiv relative z-10 flex flex-col justify-center items-center container mx-auto ">
                <h1 className='text-3xl md:text-4xl text-textBlue font-bold fnt text-center mb-12'>Get Latest Updates By Subscribing<br />Our Newsletter</h1>
                <Button
                    className="bg-my-pink hover:bg-my-pink/90 px-8 py-3 rounded-xl text-white font-bold shadow-soft transition-all duration-250"
                    title="Subscribe Now"
                    link="/products" />
            </div>
        </div>
    );
};

export default Newslater;
