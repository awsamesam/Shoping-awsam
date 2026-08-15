"use client";
import React, { useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { useState, useContext } from "react";
import styles from "@/(component)/HeaderANDFooter/Button.module.css";
function Button() {
  
  const themeContext = useContext(ThemeContext);
  if(!themeContext){
    throw new Error("asddddddd")
  }
  const { isDark, setIsDark } =themeContext
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setIsDark(true);
    } else {
      setIsDark(false);
    }
  }, [setIsDark]);

  const handleToggle = () => {
    const newTheme = !isDark;

    setIsDark(newTheme);

    // حفظ الاختيار
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };
  return (
    <label className={styles.themeSwitch}>
      <input
        type="checkbox"
        className={styles.input}
        checked={isDark}
        onChange={handleToggle}
      />
      <span className={styles.slider}>
        {/* أيقونة القمر (على اليسار) */}
        <svg
          className={`${styles.icon} ${styles.moonIcon}`}
          viewBox="0 0 24 24"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>

        {/* أيقونة الشمس (على اليمين) */}
        <svg className={`${styles.icon} ${styles.sunIcon}`} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      </span>
    </label>
  );
}

export default Button;
