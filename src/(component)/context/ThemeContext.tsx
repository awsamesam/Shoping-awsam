"use client";
import { createContext, ReactNode, useState } from "react";
type ThemeContextType ={
    isDark:boolean;
    setIsDark:React.Dispatch<React.SetStateAction<boolean>>
}
export const ThemeContext = createContext<ThemeContextType|null>(null);
export function Themprovider({children}:{children:ReactNode}){
const [isDark,setIsDark]=useState(false)
return(
    <ThemeContext.Provider value={{isDark,setIsDark}}>
        {children}
    </ThemeContext.Provider>
)

}