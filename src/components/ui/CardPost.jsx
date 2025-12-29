import React, { useEffect, useState } from 'react'

const CardPost = () => {
    // menyimpan API di useState = useState Array
    const [data, setData] = useState([]);

    // mengambil api = res (parameter)
    // .then(e => setData(e)) = Menyimpan data API ke dalam state
    const fetchApi = async () => {
        try {
            await fetch(`https://jsonplaceholder.typicode.com/posts`)
                .then(res => res.json())
                .then(e => setData(e))
        } catch (error) {
            console.error(error.message)
        }
    }

    // menggunakan [] dependency array untuk dijalankan saat pertama kali di render
    useEffect(() => {
        fetchApi()
    }, [data])

    return (
        <div className='w-full h-full grid grid-cols-3 justify-between p-20 gap-20 text-start'>
            {
                // buat mapping
                data.map((data) => (
                    <div className='w-[350px] p-5 space-y-5 border border-gray-400 rounded-md shadow-md hover:shadow-xl transition duration-300'>
                        <h1 className='text-xl text-gray-600 font-bold'>{data.title}</h1>
                        <p className='text-base text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                        <a className='text-blue-600' href="">Read more →</a>
                    </div>))
            }
        </div>
    )
}

export default CardPost