import { Routes, Route } from "react-router-dom";
// import MyClock from "./02/MyClock";
// import MyDiv1 from "./03/MyDiv1";
// import MyList from "./04/MyList";
// import Lotto from "./05/Lotto";
// import Traffic from "./06/Traffic";
import Weather from "./weather/weather";
import WeatherDetail from "./weather/WeatherDetail";

function App() {
    return (
        <div className="flex flex-col w-full h-screen mx-auto">
            <header className="flex justify-center items-center bg-blue-300 p-5 shadow-lg">
                <p>날씨</p>
            </header>

            <main className="grow w-full flex justify-center items-start p-5">
                <Routes>
                    <Route path="/" element={<Weather />} />
                    <Route path="/weather/:city" element={<WeatherDetail />} />
                </Routes>
            </main>

            <footer className="flex justify-center items-center bg-blue-300 p-5">
                푸터
            </footer>
        </div>
    );
}

export default App