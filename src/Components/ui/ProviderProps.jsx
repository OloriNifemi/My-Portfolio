import { ChakraProvider } from "@chakra-ui/react";
import { ThemeProvider } from "next-themes";

export function Provider({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" >
      <ChakraProvider>
        {children}
      </ChakraProvider>
    </ThemeProvider>
  )
}
