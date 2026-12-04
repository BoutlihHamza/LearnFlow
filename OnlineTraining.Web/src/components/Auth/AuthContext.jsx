import { useState, useContext, createContext, useEffect } from "react"
import axios from "axios";


const AuthContext= createContext();

export const AuthProvider = ({children}) => {
  const [isAuthenticated, setIsAuthenticated]= useState(false);
    const [user, setUser]= useState(null);
    const [coursesAuth, setCoursesAuth]=useState([]);
    
    

    const login=(userData)=>{
        setUser(userData);
        setIsAuthenticated(true);
    }

    const logout=()=>{
        setIsAuthenticated(false);
        setUser(null);
        

    }

    const setUserData=(userData)=>{
      console.log("Setting user data in context:", userData);
      setUser(userData)
    }


  return (
    <AuthContext.Provider value={{isAuthenticated, user,coursesAuth, setUser, login, logout, setUserData, setCoursesAuth}}>
        {children}
    </AuthContext.Provider>
  )
}

export const useAuth= ()=>useContext(AuthContext);
