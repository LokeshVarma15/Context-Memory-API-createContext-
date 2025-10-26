import {useAppCounter} from '../common/incrementDecrement';

export function CustomHookDemo() {
    
    const {counter, increment, decrement} = useAppCounter(10);
    return(
        <>
            Counter is <b>{counter}</b>
            <div>
                <button onClick={increment}> + </button>
                <button onClick={decrement}> - </button>
            </div>
            <hr />
            <Sample />
        </>
    )
}


function Sample(){
    const {counter, increment, decrement} = useAppCounter(5);
    return(
        <>
            counter - {counter}
            <div>
                <button onClick={increment}> INC </button>
                <button onClick={decrement}> Dec </button>
            </div>
        </>
    )
}