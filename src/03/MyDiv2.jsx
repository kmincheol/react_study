import MyDiv3 from "./MyDiv3";

export default function MyDiv2(props) {
    return (
        <div className="bg-green-300 p-2 w-full mt-2 border-2 border-red-500">
            {`${props.dn1} > ${props.dn2}`}
            <MyDiv3 d1={props.dn1} d2={props.dn2} d3={props.dn3} />
        </div>
    );
}