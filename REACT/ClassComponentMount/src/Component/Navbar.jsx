import { Component } from "react";


export class Navbar extends Component{

    constructor(props){
        super(props)
        this.state = {input : '' };
        this.handleInput = this.handleInput.bind(this);
    }

    handleInput(e){
        this.setState({...this.state, input : e.target.value})
        this.props.handleData(this.state.input)
       
    }

   


    render(){
        return(

        
            <>
            <nav className="navbar bg-secondary">
                <div className="container-fluid">
                <div className="navbar-brand text-white">
                   <h5> Todo-App</h5>
                </div>
                <div  className="d-flex justify-content-center align-items-center gap-1">
                    <input placeholder="Search" value = {this.state.input} style={{ width: '300px',  height : '35px'}} onChange = {(e)=>this.handleInput(e)  }/>
                    <button className="btn btn-light" >🔍</button>
                </div>
                </div>
            </nav>
            </>
        )
    }
}