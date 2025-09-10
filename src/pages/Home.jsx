import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";
import SearchForm from "../components/SearchForm";
function Home(){
    const {weather,loading,error} =useContext(WeatherContext);
    return(
        <div style={{textAlign:"center"}}>
            <h2>Home Page</h2>
            <SearchForm />
                {loading &&<p>Loading...</p>}
                {error &&<p style={{color:"red"}}>{error}</p>}
                {weather &&(
                    <div>
                        <h3>{weather.name}</h3>
                        <p>{weather.weather[0].description}</p>
                        <p>Temp:{weather.main.temp}°C</p>
                   </div>    
                )}
                 </div>
    );
}
export default Home;