import MyClock from "./02/MyClock";
// import MyDiv1 from "./03/MyDiv1";
// import MyList from "./04/MyList";
// import Lotto from "./05/Lotto";

function App() {
    return (
        <div className="flex flex-col w-full h-screen mx-auto">
            <header className="flex justify-center items-center bg-blue-300">
                <p>헤더</p>
            </header>

            <main className="grow w-full flex justify-center items-center">
                <MyClock />
                {/* <MyList /> */}
                {/* <Lotto /> */}
            </main>

            <footer className="flex justify-center items-center bg-yellow-300">
                푸터
            </footer>
        </div>
    );
}

export default App