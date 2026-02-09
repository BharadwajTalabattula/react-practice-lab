export default function Button(){

    function handleEvent (){
        console.log('Hello world')
    }

    function handleGreet(name){
        console.log(`Hello ${name}`)
    }

    return(
        <>
        <button className='btn btn-primary' onClick = {handleEvent}>Click me</button>
        <button className='btn btn-primary' onClick = {()=> handleGreet('siddharth')}> Greet</button>
        </>
    )
}