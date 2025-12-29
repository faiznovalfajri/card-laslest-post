import React from 'react'
import CardTestimonials from '../ui/CardTestimonials'

const TestimonialSection = () => {

    // data dummy menggunakan array
    const dataUser = [
        {
            bg : "bg-red-500 text-white",
            img: "/public/foto.png",
            alt: "user 1",
            name: "Viezh Robert",
            address: "Warsaw, Poland",
            desc: "Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best."
        },
        {
            bg : "bg-green-500 text-white",
            img: "/public/foto.png",
            alt: "user 1",
            name: "Viezh Robert",
            address: "Warsaw, Poland",
            desc: "Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best."
        },
        {
            bg : "bg-blue-500 text-white",
            img: "/public/foto.png",
            alt: "user 1",
            name: "Viezh Robert",
            address: "Warsaw, Poland",
            desc: "Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best."
        },
    ]

    return (
        <div className='text-center w-full space-y-10'>
            <h1 className='text-[#0B132A] text-[35px] font-semibold'>Trusted by Thousands of <br /> Happy Customer</h1>
            <p className='text-[#4F5665]'>These are the stories of our customers who have joined us with great <br /> pleasure when using this crazy feature.</p>

            {/* parent card */}
            <div className='w-full flex items-center justify-between mt-32'>
                {
                    dataUser.map((data) => (
                        <CardTestimonials
                            key={data.name}
                            name={data.name}
                            address={data.address}
                            desc={data.desc}
                            img={data.img}
                            alt={data.alt}
                            bg={data.bg}
                        />
                    ))
                }

            </div>
        </div>
    )
}

export default TestimonialSection