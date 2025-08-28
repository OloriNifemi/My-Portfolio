import React from 'react'
import  ThemeToggle  from "../ui/ThemeToggle"
import { useState } from "react"
// import { useTheme } from "next-themes"
import { TbAlignRight } from "react-icons/tb";
import { HiX } from "react-icons/hi";



const Header = () => {
  // const { theme } = useTheme()

  const [isSideBarOpen, setIsSideBarOpen] = useState(false)
  const toggleHamburger = () => setIsSideBarOpen(!isSideBarOpen);

  return (
    <div className=''>
      <div className='flex justify-between items-center md:px-20 px-5 h-16'>
        <h2 className='font-bold capitalize font-sans text-2xl text-primaryGreen'>portfolio</h2>
        <nav className='flex items-center gap-7 text-secondaryLightGray dark:text-mutedMint'>
          <ul className='lg:flex hidden gap-12 capitalize text-[16px] cursor-pointer '>
            <li className='hover:text-primaryGreen font-medium'>about</li>
            <li className='hover:text-primaryGreen font-medium'>project</li>
            <li className='hover:text-primaryGreen font-medium'>skills</li>
            <li className='hover:text-primaryGreen font-medium'>experience</li>
            <li className='hover:text-primaryGreen font-medium'>contact</li>
          </ul>
          <button className=' '>
            <span><ThemeToggle /> </span>
          </button>

          {/* sidebar */} 
          <div className=
            {`
              lg:hidden flex py-4 justify-center shadow-[0px_10px_18px_rgba(0,0,0,0.1)] z-10 list-none  bg-black/20 
              transform transition-all duration-500 ease-in-out
              rounded backdrop-blur-md absolute w-1/3 max-sm:w-[80%] top-[80px] right-0  bg-blur mx-2
              ${ isSideBarOpen ? " translate-x-0 " : " opacity-20 translate-x-[500px]"}
            `}
          >

            <ul className='lg:hidden text-right  flex-col w-full rounded flex  gap-5 capitalize text-[16px] cursor-pointer '>
              <li className='hover:bg-primaryGreen/80 hover:scale-[1.02]  hover:text-mutedMint rounded py-2 pr-12 font-medium transform transition-all duration-500 ease-in-out '>about</li>
              <li className='hover:bg-primaryGreen/80 hover:scale-[1.02]  hover:text-mutedMint rounded py-2 pr-12 font-medium transform transition-all duration-500 ease-in-out '>project</li>
              <li className='hover:bg-primaryGreen/80 hover:scale-[1.02]  hover:text-mutedMint rounded py-2 pr-12 font-medium transform transition-all duration-500 ease-in-out '>skills</li>
              <li className='hover:bg-primaryGreen/80 hover:scale-[1.02]  hover:text-mutedMint rounded py-2 pr-12 font-medium transform transition-all duration-500 ease-in-out '>experience</li>
              <li className='hover:bg-primaryGreen/80 hover:scale-[1.02]  hover:text-mutedMint rounded py-2 pr-12 font-medium transform transition-all duration-500 ease-in-out '>contact</li>
            </ul>

          </div>                                                                             
          {/* <button className='relative lg:hidden flex' > <RxTextAlignRight className='size-7'/> */}
          <button onClick={toggleHamburger} className='lg:hidden '> 
            { isSideBarOpen ? (< HiX  className='size-6 text-primaryGreen'/>) : (< TbAlignRight className='size-6 text-foregroundGray dark:text-primaryGreen'/> )}
            
          </button>
        </nav>
      </div>
    </div>
  )
}

export default Header