import { useEffect, useState } from 'react';
import Axios from 'axios';

export function UseFetch(url){

    let[data, setData] = useState(null);
    let[error, setError] = useState(null);

    useEffect(()=>{
        (async function(){
            try{
                let res = await Axios.get(url);
                setData(res.data);
            }catch(error){
                setError(error.message);
            }

        })()
        console.log('hello')
    }, [url])

    return [data, error];

}