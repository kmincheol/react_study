export default function Boll({ n }) {
    const colorN = {
        'b0': 'bg-orange-500',
        'b1': 'bg-blue-500',
        'b2': 'bg-red-500',
        'b3': 'bg-green-500',
        'b4': 'bg-purple-500',
    }

    return (
        <div className={`inline-flex w-16 h-16
                        mx-2 justify-center items-center rounded-full text-2xl font-bold
                        ${colorN["b" + Math.floor(n / 10)]} text-white`}>
            {n}
        </div>
    )
}
