import React from 'react'

const ContactForm = () => {
    return (
        <div className='bg-white p-6 md:p-8 rounded-2xl shadow-card border border-gray-100'>
            <h2 className='fnt text-2xl md:text-3xl font-bold text-textBlue pb-3'>Send a Message</h2>
            <p className='text-base text-my-subText pb-8'>Fill out the form below and I'll get back to you as soon as possible.</p>
            <form className='flex flex-col gap-6'>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                    <input type="text" placeholder='Your Name*' className='w-full px-4 py-3 outline-none border border-gray-200 rounded-xl focus:ring-2 focus:ring-my-pink/30 focus:border-my-pink transition-all' />
                    <input type="email" placeholder='Your Email*' className='w-full px-4 py-3 outline-none border border-gray-200 rounded-xl focus:ring-2 focus:ring-my-pink/30 focus:border-my-pink transition-all' />
                </div>
                <input type="text" placeholder='Subject*' className='w-full px-4 py-3 outline-none border border-gray-200 rounded-xl focus:ring-2 focus:ring-my-pink/30 focus:border-my-pink transition-all' />
                <textarea placeholder='Your Message' rows={5} className='w-full leading-relaxed resize-none px-4 py-3 outline-none border border-gray-200 rounded-xl focus:ring-2 focus:ring-my-pink/30 focus:border-my-pink transition-all'></textarea>
                <button
                    type="submit"
                    className="inline-flex justify-center bg-gradient-to-r from-my-pink to-my-purple hover:opacity-95 px-10 py-3.5 text-white rounded-xl font-semibold shadow-soft transition-all duration-250 fnt"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
};

export default ContactForm;
