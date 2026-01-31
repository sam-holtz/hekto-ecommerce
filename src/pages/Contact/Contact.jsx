import React from 'react'
import { HiOutlineMail } from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'
import HeaderBar from '../../components/HeaderBar/HeaderBar'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer' 
import Breadcrumbs from '../../components/breadcrumbs/Breadcrumbs'
import ContactForm from '../../components/ContactForm/ContactForm'

const Contact = () => {
    const contactMethods = [
        {
            icon: <HiOutlineMail className="w-6 h-6" />,
            bg: 'bg-my-purple',
            title: 'Email',
            primary: 'samholtz1205@gmail.com',
            secondary: 'Reach out anytime',
        },
        {
            icon: <FaGithub className="w-6 h-6" />,
            bg: 'bg-my-pink',
            title: 'GitHub',
            primary: 'github.com/sam-holtz',
            secondary: 'View projects & code',
            link: 'https://github.com/sam-holtz',
        },
    ]

    return (
        <div className="min-h-screen bg-surface">
            <HeaderBar />
            <Header />
            <Breadcrumbs title="Contact Us" />
            <div className='container mx-auto px-4 py-12 md:py-20'>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-16'>
                    <div>
                        <h2 className='text-textBlue fnt text-3xl md:text-4xl font-bold pb-4'>Get in Touch</h2>
                        <p className='text-my-subText text-base md:text-lg leading-relaxed pb-8'>
                            Have a question or want to work together? I'd love to hear from you. Send me an email or connect on GitHub.
                        </p>
                        <div className='flex gap-3'>
                            <span className="bg-my-purple rounded-full h-3 w-3"></span>
                            <span className="bg-my-pink rounded-full h-3 w-3"></span>
                            <span className="bg-[#37DAF3] rounded-full h-3 w-3"></span>
                        </div>
                    </div>
                    <div className='space-y-6'>
                        <h2 className='text-textBlue fnt text-2xl md:text-3xl font-bold'>Contact</h2>
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                            {contactMethods.map((method, i) => (
                                <a
                                    key={i}
                                    href={method.link || `mailto:${method.primary}`}
                                    target={method.link ? '_blank' : undefined}
                                    rel={method.link ? 'noopener noreferrer' : undefined}
                                    className='flex items-start gap-4 p-6 rounded-xl bg-white shadow-card hover:shadow-card-hover border border-gray-100 transition-all duration-250 group'
                                >
                                    <span className={`${method.bg} text-white p-3 rounded-xl group-hover:scale-105 transition-transform`}>
                                        {method.icon}
                                    </span>
                                    <div>
                                        <p className='text-sectionTitle font-semibold'>{method.title}</p>
                                        <p className='text-my-pink font-medium'>{method.primary}</p>
                                        <p className='text-my-subText text-sm'>{method.secondary}</p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                <div className='flex flex-col-reverse lg:flex-row justify-center gap-12 lg:gap-20 items-start py-12'>
                    <div className='flex-1 w-full max-w-xl'>
                        <ContactForm />
                    </div>
                    <div className='flex-1 flex justify-center'>
                        <img src="/images/contact/contact.png" className='w-full max-w-md rounded-2xl shadow-card object-cover' alt="Contact" />
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Contact