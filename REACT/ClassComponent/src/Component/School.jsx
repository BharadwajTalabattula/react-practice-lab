import { Component } from "react";


export class School extends Component{

    constructor(props){
        super(props)
        this.studentDetails = this.studentDetails.bind(this)
        this.state = {msg: 'hello'}
    }

    studentDetails(){
        this.setState({msg: 'Good Evening'})
    }


    render(){
        return (
            <>
            <h1>
            This student says : {this.state.msg}
            </h1>
            <button className="btn" onClick={this.studentDetails}>submit</button>
            </>
        )
    }
}