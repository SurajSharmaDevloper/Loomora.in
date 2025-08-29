import React from 'react'
import Button from '../components/Button'
import { NavLink } from 'react-router-dom'

const Nopage = () => {
  return (
    <section className='w-full h-[400px] grid place-content-center'>
      <div className=' flex justify-center items-center flex-col gap-5'>
        <div>
            <h1 className='text-6xl'>404 Page Not Found</h1>
        </div>
        <div>
          <p>The Page you are looking for doesn't exists or has been removed. please go back to hompage.</p>
        </div>
        <div>
          <NavLink to='/'>
            <Button>Back to homepage</Button>
          </NavLink>
            
        </div>
      </div>
    </section>
  )
}

export default Nopage