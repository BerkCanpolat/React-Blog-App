import { useLayoutEffect, useState, type ReactNode } from "react";
import { ThemeContext, type Theme } from "./ThemeContext";

const storageKey = "gameblog-theme";

function readTheme(): Theme {

    try {
        const saved = localStorage.getItem(storageKey);
    
        if(
            saved === "light" ||
            saved === "dark" ||
            saved === "system"
        ) {
            return saved;
        }
        
    } catch (error) {
        
    }

    return "system";
};

type ThemeChildrenProps = {
    children: ReactNode;
};

export const ThemeProvider = ({
    children
}: ThemeChildrenProps) => {
    const [ theme, setTheme ] = useState<Theme>(readTheme);

    useLayoutEffect(() => {
      const root = document.documentElement;

      const system = window.matchMedia("(prefers-color-scheme: dark)");

      const applyTheme = () => {
          let isDark: boolean;
    
          if(theme === "system") {
            isDark = system.matches;
          } else {
            isDark = theme === "dark";
          }

          root.classList.toggle("dark", isDark);
      };

      applyTheme();

      try {
        localStorage.setItem(storageKey, theme);
      } catch (error) {
        
      };

      if(theme === "system") {
        system.addEventListener("change", applyTheme);

        return () => {
            system.removeEventListener("change", applyTheme);
        }
      }

    }, [theme]);

    return(
        <ThemeContext.Provider value={{ theme, setTheme }}>
            { children }
        </ThemeContext.Provider>
    )
}