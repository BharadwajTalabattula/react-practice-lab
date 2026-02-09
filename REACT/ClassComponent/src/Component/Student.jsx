import { Component } from "react";

export class Student extends Component{
  
  constructor(props)
  {
    super(props)
  }


  render(){
   return (
   <>
    <h1>Student Name is : {this.props.name}</h1>
    <h1>Student Name is : {this.props.age}</h1>
    </>
   )
  }
}