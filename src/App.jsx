import React from 'react'
import Button from './components/Button'
import { useState } from 'react'

const App = () => {

  const [color, setColor] = useState('bg-amber-200')


  const colors = [
    { name: "Red", value: "bg-red-500" },
    { name: "Blue", value: "bg-blue-500" },
    { name: "Green", value: "bg-green-500" },
    { name: "Yellow", value: "bg-yellow-400" },
    { name: "Dark", value: "bg-black" }
  ];

  return (
    <div className={`h-screen w-full ${color}`}>
      <div className='fixed bottom-4 left-1/2 -translate-x-1/2 flex gap-4 bg-white p-4 rounded-xl shadow-lg '>
        <div className='flex flex-wrap justify-center px-3 py-2 rounded-2xl gap-3'>
         {colors.map(function (elem, idx) {
          return <Button key={idx} name={elem.name} value={elem.value} setColor={setColor}/>
         })}                
        </div>
      </div>
    </div>
  )
}

export default App