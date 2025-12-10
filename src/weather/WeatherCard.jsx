import { useNavigate } from "react-router-dom";

export default function WeatherCard({ datas }) {
    const navigate = useNavigate();

    const icons = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Smoke': '🌫️',
        'Haze': '🌫️',
        'Dust': '🌫️',
        'Fog': '🌫️',
    };

    return (
        <div className="w-full rounded-xl shadow-lg cursor-pointer 
                        transition-all overflow-hidden hover:-translate-y-2 
                        duration-500 max-w-48" onClick={() => navigate(`/detail/${datas.name}`)}>
            <div className="bg-blue-400 py-4">
                <div className="text-3xl mb-2">{icons[datas.weather[0].main]}</div>
                <div className="text-white text-lg font-bold">{datas.main.temp}°C</div>
            </div>
            <div className="py-2 px-4">
                <div className="font-bold text-left mb-3">{datas.nameKr} 
                    <span className="font-normal text-sm">({datas.weather[0].description})</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-gray-300">
                    <div className="text-xs text-gray-600">체감온도</div>
                    <div className="text-sm font-bold">{datas.main.feels_like}°C</div>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-gray-300">
                    <div className="text-xs text-gray-600">습도</div>
                    <div className="text-sm font-bold">{datas.main.humidity}%</div>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-gray-300">
                    <div className="text-xs text-gray-600">풍속</div>
                    <div className="text-sm font-bold">{datas.wind.speed}m/s</div>
                </div>
            </div>
        </div>
    )
}
