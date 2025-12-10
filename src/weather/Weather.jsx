import { useState, useEffect } from "react"
import WeatherCard from "./WeatherCard";

export default function Weather() {
    const [wdata, setWdata] = useState([]);

    const cityNameKr = {
        'Seoul': "서울",
        'Busan': "부산",
        'Incheon': "인천",
        'Jeju City': "제주",
        'Sokcho': "속초",
    };

    const getFetchData = async () => {
        const cities = ["Seoul", "Busan", "Incheon", "Jeju City", "Sokcho"];

        try {
            const results = await Promise.all(
                cities.map(city =>
                    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_APP_WEATHER_API_KEY}&units=metric&lang=kr`)
                        .then(resp => resp.json())
                )
            );

            const formatData = results.map(item => ({
                name: item.name,
                nameKr: cityNameKr[item.name],
                main: item.main,
                weather: item.weather,
                wind: item.wind,
            }));

            console.log(formatData);
            setWdata(formatData);

        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        getFetchData();
    }, []);
    return (
        <div className="w-full flex gap-2 text-center justify-center">
            {wdata.map((city, idx) => (
                <WeatherCard key={idx} datas={city} />
            ))}
        </div>
    )
}
