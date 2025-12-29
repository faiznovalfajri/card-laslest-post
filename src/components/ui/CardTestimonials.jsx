import React from 'react'

// props lebih dari 1 menggunakan kurung kurawal
const CardTestimonials = ({ img, alt, name, address, desc, bg }) => {
    return (
        <div className={`w-[400px] h-[230px] border border-gray-400 rounded-md p-5 text-start ${bg}`}>
            <div className='flex items-center gap-3'>
                <img src={img} alt={alt} width={80} height={80} className='rounded-full' />
                <div>
                    <h1>{name}</h1>
                    <h3>{address}</h3>
                </div>
            </div>
            <p>{desc}</p>
        </div>
    )
}

export default CardTestimonials