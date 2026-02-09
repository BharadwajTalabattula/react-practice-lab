import { Component } from "react";
import { Child } from "./Child";



export class Parent extends Component{

    constructor(){
        super()
        this.state = {
            count : 0, 
            isActive : false
        }
        this.increment = this.increment.bind(this);
        console.log('Constructor');


    }

    componentDidMount(){
        console.log('componentDidMount')
    }

    componentDidUpdate(prevProps, prevState){
        if(prevState.count !== this.state.count){
            this.setState({isActive : !this.state.isActive})
        }
        console.log('componentDidUpdate')
   
    }

    increment(){
        this.setState({...this.state, count : this.state.count + 1})
        console.log('increment')
    }

    render(){

        console.log('Render')

        return(
            <>
            <button onClick = {this.increment}>+</button>
           {
            this.state.isActive && <Child/>
           } 
            </>
        )
    }
}