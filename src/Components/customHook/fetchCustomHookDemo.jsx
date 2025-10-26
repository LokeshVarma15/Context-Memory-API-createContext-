import { useFetch } from "./fetchCustomHook";


export function FetchCustomHook(){
    let url = 'https://fakestoreapi.com/products';
    const {data, loading, error} = useFetch(url);

    if (loading) return (<p>Data Loading</p>);
    if (error) return (<p>{error}</p>);
    
    return(
        <div>
            Data Existing
            <ul>
                {
                    data.map((item) => (
                        <li>{JSON.stringify(item)}</li>
                    ))
                }
            </ul>
            <Sample/> 
        </div>
    )
}

function Sample(){
    let url = 'https://jsonplaceholder.typicode.com/todos/1';
    const {data, loading, error} = useFetch(url);
    return(
        <div>
            data : 
            {JSON.stringify(data)}
        </div>
    )
}