import React, { useState } from 'react'

const Button = ({ name, value, setColor }) => {

    
  return (
    <div> <button 
        onClick={()=>{setColor(value) }}
    className={`${value}  text-white rounded px-4 py-1 active:scale-95`}>{name}</button></div>
  )
}

export default Button