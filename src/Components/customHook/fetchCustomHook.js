import { useEffect, useState } from "react";

export function useFetch(url){
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        async function fetchData() {
            try{
                const res = await fetch(url);
                if(!res.ok) throw new Error('Erroe while connecting to the API');
                const result =  await res.json(); 
                if (isMounted) setData(result);
            }
            catch (error) {
                if (isMounted) setError(error.msg);
            }
            finally{
                if (isMounted) setLoading(false);
            }
        }
        fetchData();
        return () => {
            isMounted = false;
        }
    }, [url]);

    return {data, loading, error};
}