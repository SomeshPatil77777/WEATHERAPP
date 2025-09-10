import React,{Children, createContext,useState} from "react";
export const WeatherContext=createContext();
export const WeatherProvider =({children})=>{
    const[city,setCity]=useState("");
    const[weather,setWeather]=useState(null);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    return(
        <WeatherContext.Provider value={{city,setCity,weather,setWeather,loading,setLoading,error,setError}}>
        {children}
        </WeatherContext.Provider>
        );
};