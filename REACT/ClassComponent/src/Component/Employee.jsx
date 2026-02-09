import { Component } from "react";

export class Employee extends Component{

    constructor(props){

        super(props)

        this.state ={
            emp :{
                name : "Anil", age: 22
        }
        }
    }



    render(){
        return (
            <>
            <h1>EMployee name is : {this.state.emp.name}</h1>
            <h1>EMployee name is : {this.state.emp.age}</h1>
            </>
        )
    }
}