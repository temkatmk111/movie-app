import { Armchair } from 'lucide-react'
import React from 'react'

export const Disable = () => {
  return (
    <div className='md:w-153 lg:w-flex w-screen flex-col flex justify-center items-center rounded-[18px] border p-10 border-dashed h-70'>
        <div className='mb-2'><Armchair className='w-20'/></div>
        <div className='text-[16px]'>First, choose your showtime.</div>
        <div className='text-[#A1A1A1] text-[14px] '>Then make yourself comfortable.</div>
    </div>
  )
}
