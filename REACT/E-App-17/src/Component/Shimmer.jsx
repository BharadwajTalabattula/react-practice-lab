import {ShimmerTable} from 'react-shimmer-effects';

export function Shimmer(){
    return(
        <>
       <div className='container mt-5'>
       <ShimmerTable row={20} col={6}/>

       </div>
        </>
    )
}