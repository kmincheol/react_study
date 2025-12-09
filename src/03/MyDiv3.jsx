export default function MyDiv3(test) {
    return (
        <div className="bg-purple-300 p-2 w-full mt-2 border-2 border-yellow-500">
            {`${test.d1} > ${test.d2} > ${test.d3}`}
        </div>
    );
}