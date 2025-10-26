import { useReducer } from "react";

var initialStore = {counterValue : 0};//////  store

function reducer(state, action) {
    switch(action){
        case 'add':
            return {counterValue : state.counterValue + 1}/////// reducer or dispatcher
        case 'del':
            return {counterValue : state.counterValue - 1}
    }
}

export function DemoUseReducer(){ 

    const [state, dispatcher] = useReducer(reducer, initialStore);
                              //// useReducer(<dispatcher>, <initialappStore>)

    var handleAdd = () =>{
        dispatcher('add');
    }

    var handleDel = () =>{
        dispatcher('del');
    }
    
    return(
        <>
            count value - {state.counterValue}
            <br/>
            <button className="btn btn-primary" onClick={handleAdd}>+</button> 
            &nbsp;
            <button className="btn btn-secondary" onClick={handleDel}>-</button>
        </>
    )
}