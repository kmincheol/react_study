import TailButton from "../UI/TailButton";
import Ball from "./Ball";
import { useState } from "react";

export default function Lotto() {
    const [tags, setTags] = useState();

    const handleOk = () => {
        let arr = [];

        while (arr.length < 7) {
            let n = Math.floor(Math.random() * 45) + 1;
            if (!arr.includes(n)) {
                arr.push(n);
            }
        }

        let bonus = arr.splice(-1);
        arr.sort((a, b) => (a - b));
        console.log(arr, bonus);

        let tm = arr.concat(bonus);
        tm = tm.map(item => <Ball n={item} key={`b${item}`} />)
        tm.splice(6, 0, <span className="text-3xl mx-2" key="sp">+</span>)
        setTags(tm)
    }

    return (
        <div className="w-full flex items-center justify-center flex-col p-4">
            <div className="mb-4">
                {tags}
            </div>
            <div>
                <TailButton caption='로또번호생성' bcolor='orange' handleClick={handleOk} />
            </div>
        </div>
    )
}
