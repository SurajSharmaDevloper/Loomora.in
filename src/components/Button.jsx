import React from 'react'

function funct3() {
  return console.log('please add onclick event')
}

const Button = ({children = 'Button' , funct=funct3}) => {
  return (
    <button onClick={funct} className='py-2 px-3 bg-neutral-900 rounded-lg text-neutral-300 hover:bg-neutral-800 active:bg-neutral-700 active:text-bg-neutral-50 hover:text-neutral-100 max-[920px]:text-sm max-[920px]:px-1 max-[920px]:py-2'>
    {children}
    </button>
  )
}

const TransparentButton = ({children = 'Button' , funct=funct3}) =>{
  return (
    <button className='py-2 px-3 bg-transparent border-2 border-neutral-900 text-neutral-900 rounded-lg hover:bg-neutral-800 hover:text-neutral-100 active:bg-neutral-700 active:text-neutral-200 max-[920px]:text-sm max-[920px]:px-2 max-[920px]:py-1.5'>
        {children}
    </button>
  )
}

export default Button;
export {TransparentButton}