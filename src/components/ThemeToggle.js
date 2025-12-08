import React, { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [mode, setMode] = useState("light");

  const changeTheme = () => {
    if (mode === "light") {
      document.body.style.backgroundColor = "black";
      document.body.style.color = "white";
      setMode("dark");
    } else {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
      setMode("light");
    }
  };
 // for saving theme preference we will use local storage concept
useEffect(() => {
  if (mode === "dark") {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
  } else {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
  }
    localStorage.setItem("theme", mode);
}, [mode]);

 // to load the saved theme preference from local storage
 useEffect(() => {
    const myMode = localStorage.getItem("theme");
    if (myMode) {
        setMode(myMode);
    }
 },[]);
 
  return (
<label className="flex items-center gap-2 cursor-pointer text-gray-200">
  <input
    type="checkbox"
    checked={mode === "dark" ? true : false}
    onChange={changeTheme}
    className="h-4 w-4 rounded border-gray-500 bg-gray-800 text-purple-500 focus:ring-purple-500"
  />
</label>

  );
}
