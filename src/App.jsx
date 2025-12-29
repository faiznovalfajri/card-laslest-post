import React from 'react'
import TestimonialSection from './components/feature/TestimonialSection'

const App = () => {
  return (
    <div className='w-screen h-screen flex py-20 px-10 flex-col items-center gap-20'>
      {/* untuk menampilkan 1 section yang di panggil bagian feature */}
      <TestimonialSection/>
    </div>
  )
}

export default App