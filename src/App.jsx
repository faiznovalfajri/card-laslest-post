import React from 'react'
import CardPost from './components/CardPost'

const App = () => {
  return (
    <div className='w-screen h-screen py-10 text-center'>
      <h1 className='text-4xl text-gray-600 font-bold'>Lastest Post</h1>
      <CardPost/>
    </div>
  )
}

export default App