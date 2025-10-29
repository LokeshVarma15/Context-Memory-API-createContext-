import { useImperativeHandle, useRef } from "react";

export function SpecialInput({placeholder, ref}) {
    const inputRef = useRef();

    useImperativeHandle(ref, () =>( {
        focus: () => {
            console.log("frm focus");
            console.log(ref);
            inputRef.current?.focus();
        },
        clear: () => {
             console.log("frm clear");
            inputRef.current.value = '';
        },
        setDefaultValue() {
            inputRef.current.value = 'This is def value';
        },
        doAddition(a1, a2) {
            var result = a1 + a2;
            console.log("the sum is " + result);
        }
    }), []);

    return (
        <input type="text" placeholder={placeholder} ref={inputRef}/>
    )
}