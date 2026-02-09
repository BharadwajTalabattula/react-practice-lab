import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Navbar } from "./Component/Navbar";
import { Home } from "./Component/Home";
import { Component } from "react";

// immer library

export class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      allProducts: [],
      products: [],
    };

    this.handleData = this.handleData.bind(this);
  }
  componentDidMount() {
    try {
      fetch("https://fakestoreapi.com/products")
        .then((res) => res.json())
        .then((data) =>
          this.setState({
            allProducts: data,
            products: data,
          })
        )

        .catch((error) => console.log(error.message));
    } catch (error) {
      console.log(error);
    }
  }

  handleData(inputVal) {
    const value = inputVal.toLowerCase();

    const filtered = this.state.allProducts.filter((obj) =>
      obj.title.toLowerCase().includes(value) || obj.title.toLowerCase().startsWith(value)
    );

    this.setState({ products: filtered });
  }

  render() {
    return (
      <>
        <Navbar handleData={this.handleData} />
        <Home data={this.state.products} />
      </>
    );
  }
}
