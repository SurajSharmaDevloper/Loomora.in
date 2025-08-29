import React from 'react'
import { TransparentButton } from '../components/Button'

const Contact = () => {
  return (
    <section className='h-auto min-h-[100dvh] flex justify-center pb-8 bg-neutral-200'>
      <div className=' w-full flex flex-col justify-center items-center gap-5 rounded-xl'>
        <div className='w-full'>
             {/* map  */}
            <div className='w-full h-[300px]'>
              <iframe className='w-full z-6 h-full border border-neutral-500' style={{filter: 'invert(20%)'}} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7012.147520744249!2d77.3649827926307!3d28.507428452932835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce62ef362c7b7%3A0x61fb09efe0e909e2!2sJAYPEE%20KENSINGTON%20PARK%2C%20Noida%2C%20Uttar%20Pradesh%20201304!5e0!3m2!1sen!2sin!4v1756446332582!5m2!1sen!2sin"></iframe>
            </div>
        </div>
        <div>
            <div className='w-full mb-5'>
              <h1 className='text-3xl text-neutral-900 font-semibold'>Contact us :</h1>
              <p className='text-sm text-neutral-700 mt-2'>Talk a Member of our team</p>
            </div>
            
            <form className='flex flex-col justify-center items-center gap-5' action="https://formspree.io/f/mrbaeyna"  method="POST">
                <input className='w-[400px] p-2 bg-neutral-100 border rounded-xl border-neutral-500 outline-0 placeholder:text-neutral-700 max-[420px]:w-[320px] max-[300px]:w-[200px]' required autoComplete='off' type="text" name='Name' placeholder='Your name' />
                <input className='w-[400px] p-2 bg-neutral-100 border rounded-xl border-neutral-500 outline-0 placeholder:text-neutral-700 max-[420px]:w-[320px] [300px]:w-[200px]' required autoComplete='off' type="text" name='E-mail' placeholder='Your E-mail' />
                <textarea className='w-[400px] p-2 bg-neutral-100 border rounded-xl border-neutral-500 outline-0 placeholder:text-neutral-700 max-[420px]:w-[320px] [300px]:w-[200px]' id="w3review" name="Messages" rows="4" cols="50" placeholder='Messages '></textarea>
                <input type="Submit" className='w-[400px] p-3 bg-neutral-900 border-2 rounded-xl border-neutral-100 text-neutral-100  outline-0 hover:bg-neutral-800 active:bg-neutral-700 max-[420px]:w-[320px] [300px]:w-[200px]'  />
            </form>
        </div>
      </div>
    </section>
  )
}

export default Contact