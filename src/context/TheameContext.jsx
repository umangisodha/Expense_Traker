import { createContext, useContext, useEffect, useState } from "react";


const TheameProvider = createContext(null);


export default function TheameContext({ children }) {
    const [theame, setTheame] = useState(() => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme === "light" || savedTheme === "dark") {
            return savedTheme;
        }
        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    });

    const toggleTheame =() => {
        setTheame((currentTheame) =>
        currentTheame === "light" ? "dark" : "light" 
    );
    }

    useEffect(() => {
        document.documentElement.dataset.theme = theame;
        document.documentElement.style.colorScheme = theame;
        localStorage.setItem("theme", theame);
    }, [theame]);


  return (
    <TheameProvider.Provider value={{ theame, toggleTheame }}>
         {children}
    </TheameProvider.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
    return useContext(TheameProvider);
}



