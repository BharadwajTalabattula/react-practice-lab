import {useState} from 'react';

export function Home(){

let[input, setInput] =useState(0);
let [output, setOutput] = useState([])


function handleInput(e){
    setInput(e.target.value);
}

// 9*9 --> 81 --> 8+1 -->9

function Neon(){
    let num = input;
    let sqrt = num * num;
    let sum = 0;

    while(sqrt > 0){
        let res = sqrt%10;
        sum =  sum + res;
         sqrt = Math.trunc(sqrt/10);
    }

    if (sum == num){
        setOutput('It is Neon');
    }
    else{
        setOutput('It is not Neon');
    }
}

// Palindrome --> 2552 <--> 2552

function Palindrom(){
    let num = input;
    let temp = num;
    let rev  =0;
     
    while(num > 0){
        let rem = num % 10;
        rev = rev * 10 + rem;

        num = Math.trunc(num /10);
    }

    if(rev == temp){
        setOutput('It is Palindrome');
    }else{
        setOutput('It is not Palindrome');
    }

}

// Armstrong number --> 153 --> 1 cube + 5 cube + 3 cube = 153


function Armstrong(){
    let num = input;
    let temp1 = num;
    let temp2 = num;
    let count = 0;
    let sum = 0;


    while(num > 0){
        count++;
        num = Math.trunc(num /10);
    }

    while(temp1 > 0){
        let rem = temp1 % 10;
         sum = sum + Math.pow(rem, count);

         temp1 = Math.trunc(temp1/10);
    }

    if(sum == temp2){
        setOutput("It is Armstrong");
    }
    else{
        setOutput("It is not Armstrong");
    }


}

// Strong number --> 145 --> 1! + 4! + 5! = 145

function Strong(){
    let num = input;
    let temp = num;
    let sum =0;

    while(num > 0){
        let rem = num % 10;

        let fact = 1;
        for(let i = 1; i <= rem; i++){
            fact = fact * i;
        }

        sum = sum + fact;

        num = Math.trunc(num/10);
    }

    if(sum == temp){
        setOutput("It is Strong");
    }else{
        setOutput("It is Not Strong");
    }
}

// Automporphic --> 5^2 -->> 25 --> 5 is present
function Automorphic(){
    let num = input;
    let temp = num;
    let sqr = num * num;
    let i = 1;
    while(num > 0){
        i = i * 10;
        num = Math.trunc(num/10);
    }

    if((sqr%i) == temp){
        setOutput("It is Automorphic");
    }
    else{
        setOutput("It is not Automorphic");
    }

}

// Perfect --> 6 divisers --> 1+2+3 = 6;

function Perfect(){
    let num = input;
    let sum = 0;

    for(let i = 1; i< num; i++){
        if(num % i == 0){
            sum = sum + i;
        }
    }
    if(sum == num){
        setOutput("It is Perfect");
    }else{
        setOutput("It is not perfect");
    }
}

// Factorial

function Factorial(){
    let num = input;
    let fact = 1;

    for(let i =1; i <= num; i++){
        fact = fact * i;
    }

    setOutput(`The factorial is ${fact}`)
}

// Fibnooci under 10

function Fibnooci(){
    let num = input;
    let a = 0;
    let b = 1;
    let sum = 0;
    let result = []

    while(a <= num){
        result.push(a + ',');
        sum = a +b;

        a = b;
        b = sum;
    
    }

    setOutput(result);


}

// Prime number --> under 100

 function Prime(){
    let num = input;

    let result = []


    for(let i = 1; i<= num; i++){
        let n= i;
        let flag = false;

        if(n <=1) continue;

        for(let j = 2; j < n/2; j++){
            if(n % j == 0){
                flag = true;
                break;
            }
        }


        if(!flag){
   result.push(i)
         
        }

       
    }

    let res = result.slice(-3);
    console.log(res);
   
 }

// First and last number

function First(){
    let num = input;

    let str = String(num);

    let fst = str[0];
    let last  = str[(str.length) - 1 ];

    console.log(fst, last)
}



// Largest and smallest number

(function (){

    let num= input;

    let large = -Infinity;
    let small = Infinity;

    if(num == 0){
        console.log(0, 0);
        return;
    }


    while(num > 0){
        let rem = num % 10;

        if(rem > large){
            large = rem;
        }
        if(rem < small){
            small = rem;
        }

        num = Math.trunc(num/10);
    }

    console.log(small,large)
})()




    return(
        <>
      <div  className="container mt-5">
        <h1>Programs</h1>
        <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consectetur, distinctio nihil. Vel velit ipsa quia maxime nostrum veritatis labore. Quam, dicta error. Recusandae corporis atque tenetur eos officia corrupti natus pariatur nihil aperiam, porro maxime est repellat cumque quos esse in dolorem odit illo unde provident, modi autem labore earum! Facilis repellat blanditiis omnis delectus odio rerum, nam quod autem alias, a quam id modi, accusantium libero consequatur ducimus assumenda amet aut suscipit sapiente neque perspiciatis error nesciunt. Vitae ad molestias dolore veniam delectus blanditiis, expedita laborum, quod dignissimos pariatur exercitationem quia modi animi in inventore! Ipsa, maiores delectus. Quod!
        </p>
        <div>
            <button>
                view
            </button>
        </div>
        <div className="container mt-5">
            <div className="row">
                <div className="col-3 m-auto">
                    <div className="card">
                        <div className="card-header">
                            <input className="w-100" value={input} onChange = {(e)=>handleInput(e)}  />
                        </div>
                        <div className="card-body row gap-2">
                            <button className="btn btn-secondary " onClick = {()=>Neon()}>
                                Neon
                            </button>
                            <button className="btn btn-secondary " onClick = {()=>Palindrom()}>
                                Palindrom
                            </button>
                            <button className="btn btn-secondary " onClick={()=>Armstrong()}>
                                armstrong
                            </button>
                            <button className="btn btn-secondary " onClick={()=>Strong()} >
                                strong 
                            </button>
                            <button className="btn btn-secondary " onClick ={()=>Automorphic()}  >
                                Automorphic
                            </button>
                            <button className="btn btn-secondary " onClick = {()=>Perfect()} >
                                perfect 
                            </button>
                            <button className="btn btn-secondary " onClick = {()=> Prime()} >
                                prime number
                            </button>
                            <button className="btn btn-secondary "  onClick={()=>Factorial()} >
                               Factorial
                            </button>
                            <button className="btn btn-secondary "  onClick={()=>Fibnooci()} >
                               Fibnooci
                            </button>




                        </div>
                        <div className='card-footer'>
                            <span>{output}</span>
                        </div>
                    </div>

                </div>

            </div>

        </div>


      </div>
        </>
    )
}