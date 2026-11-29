import './index.css'

import {Component} from 'react'

class FruitsCounter extends Component {
  state = {mangocount: 0, bananacount: 0}
  onIncrementMango = () => {
    this.setState(prevState => ({mangocount: prevState.mangocount + 1}))
  }

  onIncrementBanana = () => {
    this.setState(prevState => ({bananacount: prevState.bananacount + 1}))
  }
  render() {
    const {mangocount, bananacount} = this.state
    return (
      <div className="container">
        <div className="main-card">
          <h1>
            Bob ate {mangocount} mangoes {bananacount} bananas
          </h1>
          <div className="card-container">
            <div className="mangocard">
              <img
                src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
                className="image" alt="mango"
              />
              <button onClick={this.onIncrementMango}>Eat mango</button>
            </div>
            <div className="bananacard">
              <img
                src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
                className="image" alt="banana"
              />
              <button onClick={this.onIncrementBanana}>Eat Banana</button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default FruitsCounter
