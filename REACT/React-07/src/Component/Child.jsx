


export function Child({tname, course}){

    let c1 = {course : "MERN"}

    function handleClick(n1){
        course(n1)
    }



    return(
        <>
        <h1 >Child</h1>

        <h3>course is : {c1.course}</h3>
        <span>{tname}</span>




        <button onClick = {()=>handleClick(c1.course)}>Click me</button>
        </>
    )
}