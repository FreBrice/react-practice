import Counter from "./counter";

function Counters(){
    return(
        <div className="counters">
            <Counter startAt={2} max={3}/>
            <Counter startAt={4} max={10}/>
            <Counter startAt={6} max={2}/>
        </div>
    )
}

export default Counters;