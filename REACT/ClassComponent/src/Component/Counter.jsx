import { Component } from "react";



export class Counter extends Component{

    constructor(props){
        super(props)
        this.increment = this.increment.bind(this);
        this.decrement = this.decrement.bind(this);
        this.reset = this.reset.bind(this);
        this.state = {count : 0}
    }

    increment(){
        this.setState({count : this.state.count + 1 })
    }

    decrement(){
        this.setState({count : this.state.count > 0? this.state.count - 1 : 0 })
    }

    reset(){
        this.setState({count : 0 })
    }

    render(){
        return(
            <>
            <div className="container">
            <div className="card w-25">
                <div className="card-header">
                    Count : {this.state.count}
                </div>
                <div className="card-body d-flex gap-1">
                    <button className="btn btn-secondary" onClick = {this.increment}>
                        INC
                    </button>
                    <button className="btn btn-secondary" onClick = {this.decrement}>
                        DEC
                    </button>
                    <button className="btn btn-secondary" onClick = {this.reset}>
                        RESET
                    </button>
                </div>
            </div>
            </div>
            </>
        )
    }
}
