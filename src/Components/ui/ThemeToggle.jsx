import { useTheme } from "next-themes"
import { IoMoonOutline, IoSunnyOutline } from "react-icons/io5"

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <button onClick={toggleTheme} className={`size-7 flex justify-center items-center rounded ${theme === "dark" ? "hover:bg-secondaryLime hover:text-mutedMint" : "hover:bg-secondaryLime hover:text-white text-secondaryLightGray"}`}>
      

      {theme === "dark" 
        ? <IoSunnyOutline className="text-5 font-bold" /> 
        : <IoMoonOutline className="text-5 font-bold" />
      }
    </button>
  )
}



