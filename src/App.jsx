import './App.css'
//import { ContextMemoryDemo } from './Components/contextMemory/contextMemoryDemo'
//import { DemoUseReducer } from './Components/useReducer/useReducerDemo' 
//import { DemoUseMemoAndUseCallback } from './Components/useCallbackAndMemo/demouseCallbackAndMemo'
//import { AccountSignupForm } from './Components/formsDemo/formsDemo'
//import { CustomHookDemo } from './Components/customHook/customHookDemo' 
//import { FetchCustomHook } from './Components/customHook/fetchCustomHookDemo'
import { ParentComponent } from './Components/useImperativeHook/parent' 

function App() {
  

  return (
    <>
      {/*<ContextMemoryDemo> </ContextMemoryDemo>*/}
      {/*<DemoUseReducer></DemoUseReducer>*/}
      {/*<DemoUseMemoAndUseCallback></DemoUseMemoAndUseCallback>*/}
      {/*<AccountSignupForm></AccountSignupForm>*/}
      {/*<CustomHookDemo></CustomHookDemo>*/}
      {/*<FetchCustomHook></FetchCustomHook>*/}
      <ParentComponent></ParentComponent>
    </>
  )
}

export default App
