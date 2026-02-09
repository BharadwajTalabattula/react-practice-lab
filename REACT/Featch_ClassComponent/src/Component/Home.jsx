import { Component } from "react";

export class Home extends Component {
  constructor(props) {
    super(props);
 
   
  }




  render() {

    return (
      <>
        <div className="container-fluid mt-3">
          <div className="d-flex flex-wrap ">
            {this.props.data.map((obj) => {
              let { id, title, image, description } = obj;
              return (
                <>
                  <div key={id} className="card w-25">
                    <div className="card-header">
                      <img
                        src={image}
                        className="card-image w-100 h-100"
                      />
                    </div>
                    <div className="card-body">
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </div>
                </>
              );
            })}
          </div>
        </div>
      </>
    );
  }
}
