import React, { createContext, useContext, useState } from 'react'
    //createContext()-create a 'box' to hol the data 
    //AuthContext is user defined variable that stores the box
    const AuthContext=createContext();
    //AuthProvider=person who fills the box and let others  to use
    export function AuthProvider({children})
    {
        const[user,setUser]=useState(null);
        //login(name) put user's name inside the box 
        const login=(name) =>setUser(name);
        //logout  clears the user's name inside the box
        const logout=()=>setUser(null);
        return (
        <AuthContext.Provider value={{user,login,logout}}>
            {children}
        </AuthContext.Provider>
  )
}
     export function useAuth(){
        return useContext(AuthContext);
     }