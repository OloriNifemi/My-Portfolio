import React from 'react'
import { useTheme } from "next-themes"
// import  ThemeToggle  from "../ui/ThemeToggle"

const Hero = () => {
  const { theme } = useTheme()  
  return (
    <div className=''>
        <div className="flex justify-center bg-transparent items-center">
            <div className='bg-transparent mt-10 lg:w-[35%] w-20% text-center '>
              <h1 className=
              {`
                lg:text-[80px] max-sm:text-[20px]  text-[60px] font-bold  lg:leading-[90px] max-sm:leading-[80px] leading-10
                ${ theme === "dark" ? "text- text-primaryWhite" : "text-foregroundGray" }
              `}>

                Frontend Developer</h1>
            </div>
        </div>
    </div>
  )
}

export default Hero