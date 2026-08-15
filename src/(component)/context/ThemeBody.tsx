"use client";
import React, { useContext, useEffect } from "react";
import { ThemeContext } from "./ThemeContext";

function ThemeBody() {
  const themeContext=useContext(ThemeContext)
  if(!themeContext){
    throw new Error("ThemeContext must be used inside ThemeProvider")
  }
  const { isDark } =themeContext
  useEffect(() => {
    const body = document.getElementById("body1");
    if(!body)return 
    if (isDark) {
      body.classList.add("dark");
    } else {
      body.classList.remove("dark");
    }
  }, [isDark]);

  return null;
}

export default ThemeBody;
