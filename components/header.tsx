import { Clapperboard, ScanQrCode } from 'lucide-react'
import React from 'react'
import { ThemeChanger } from './theme'

export const HeaderLay= () => {
  return (
     <header  className=' flex flex-row  justify-between items-center' >
            <div className=' flex flex-row gap-0.5 items-center '>
              <div className="h-9.5 w-9.5 flex justify-center items-center rounded-[10px] bg-[#9F0712]">
                <Clapperboard className="w-5 text-[#FFFFFF]" />
              </div>
              <div className='text-[24px]  font-black'>Box office</div>
            </div>
            <div  className=' flex flex-row gap-4 justify-center items-center'>
              <div className=' text-[14px]'>Now showing</div>
              <div className='h-8 w-8 flex justify-center items-center'><ScanQrCode className=' h-5'/></div>
              <div>
                <ThemeChanger />
              </div>
            </div>
          </header>
  )
}
