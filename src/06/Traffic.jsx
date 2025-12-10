import { useState, useEffect } from "react"
import TrafficNav from "./TrafficNav"

export default function Traffic() {
    // 전체데이터
    const [tdata, setTdata] = useState();

    //대분류
    const [c1, setC1] = useState();

    //선택대분류
    const [selC1, setSelC1] = useState();

    //중분류
    const [c2, setC2] = useState();

    //선택중분류
    const [selC2, setSelC2] = useState();

    //상세정보
    const [info, setInfo] = useState();

    const getFetchData = () => {
        let url = `https://api.odcloud.kr/api/15070282/v1/uddi:dce2549b-efb3-4920-b611-c9548590b6f0?page=1&perPage=14&serviceKey=${import.meta.env.VITE_APP_TRAFFIC_API_KEY}`;

        fetch(url)
            .then(resp => resp.json())
            .then(data => setTdata(data.data))
            .catch(err => console.log(err))
    }

    useEffect(() => {
        getFetchData();
    }, [])

    useEffect(() => {
        if (!tdata) return;

        // 대분류 만들기
        let tm = tdata.map(item => item['사고유형대분류']);
        tm = [... new Set(tm)];

        setC1(tm);
    }, [tdata]);

    useEffect(() => {
        if (!tdata || !c1 || !selC1) return;

        let tm = tdata.filter(item => item['사고유형대분류'] === selC1).map(item => item['사고유형']);
        setC2(tm);
    }, [selC1]);

    useEffect(() => {
        if(!selC2) return;

        let tm = tdata.filter(item => item['사고유형대분류'] === selC1 && item['사고유형'] === selC2)[0];
        const infokey = ['사고건수', '사망자수', '중상자수', '경상자수', '부상신고자수'];
        
        tm = infokey.map(item => <div key={item}>
                                    <div>{item}</div>
                                    <div>{tm[item]}</div>
                                </div>);
        setInfo(tm);
    }, [selC2]);

    return (
        <div className="w-full h-full flex flex-col justify-center items-center">
            {c1 && <TrafficNav title='대분류' c={c1} sel={selC1} setSel={setSelC1} />}
            {c2 && <TrafficNav title='사고유형' c={c2} sel={selC2} setSel={setSelC2} />}

            <div className="w-full flex gap-2">
                {info}
            </div>
        </div>
    )
}
