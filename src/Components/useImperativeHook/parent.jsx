import { useRef } from 'react'
import { SpecialInput } from './child'

export function ParentComponent() {
    var userInput = useRef();
    var a1 = 90;
    var a2 = 99;
    return (
        <>
            <SpecialInput placeholder="Enter text...." ref={userInput}></SpecialInput>
            <button 
                onClick={() => {console.log('parent focus'); userInput.current?.focus()}}>
                    Focus Element
            </button>
            <button onClick={() => {console.log('parent clear'); userInput.current?.clear()}}>Clear Data</button>
            <button onClick={() => { userInput.current?.setDefaultValue()}}>Set Default value</button>

             <button onClick={() => { userInput.current?.doAddition(a1, a2)}}>Do addition</button>
        </>
    )
}