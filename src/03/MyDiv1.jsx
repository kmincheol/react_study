import MyDiv2 from "../04/MyDiv2";

export default function MyDiv1() {
    const d1 = 'div1';
    const d2 = 'div2';
    const d3 = 'div3';

    return (
        <div className="flex flex-col bg-gray-300 p-4 w-full">
            <div className="flex flex-col w-full mb-4 border-2 border-black p-2">
                {d1}
                <MyDiv2 dn1={d1} dn2={d2} dn3={d3} />
            </div>
        </div>
    );
}