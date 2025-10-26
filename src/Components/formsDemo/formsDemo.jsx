import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import './forms.css';

    async function handleForSubmit(prevState, formData){
        console.log('Form Submitted Successfully');   ////  if you want u can put this function inside the AccountSignupForm function it' sjust to understand the action button
        var accountId = formData.get('accountId');
        await new Promise((r) => setTimeout(r, 2000));
        return{msg: `Hello ${accountId} , Form Submitted Successfully`};
    } 

export function AccountSignupForm(){
    const [state, formAction] = useActionState(handleForSubmit, {msg : ''});
    return(
        <>
            <h3>User SignUp Form</h3>
            <form action = {formAction}>
                <ul>
                    <li>
                        <input className='form-control' type = 'text' placeholder='Enter Account ID'
                        name='accountId'></input>
                    </li>
                    <li>
                        <input className='form-control' type = 'password' placeholder='Enter Password'
                        name='accountPwd'></input>
                    </li>
                    <li>
                        <input className='form-control' type = 'password' placeholder='Re-Enter Password'
                        name='r_accountPwd'></input>
                    </li>
                    <li>
                        <input className='form-control' type = 'text' placeholder='Enter Mail ID'
                        name='mailId'></input>
                    </li>
                    <li>
                        <SubmitButton/>
                    </li>
                    <li>
                        {state.msg}
                    </li>
                </ul>
            </form>
        </>
    )
}

function SubmitButton(){
    var {pending} = useFormStatus();
    return(
        <button disabled = {pending}>{pending ? 'submmiting...' : 'submit'}</button>
    )
}