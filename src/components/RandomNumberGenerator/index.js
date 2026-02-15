// Write your code here
import {Component} from 'react'
import './index.css'

class RandomNumberGenerator extends Component {
  state = {count: 0}

  onClick1 = () => {
    const {count} = this.state
    const random = Math.ceil(Math.random() * 100)
    this.setState(prevState => ({count: random}))
  }

  render() {
    const {count} = this.state
    return (
      <div className="div1">
        <div className="div2">
          <h1 className="h1">Random number</h1>
          <p className="p1">
            Generate a random number in the range of 0 to 100
          </p>
          <button className="btn" onClick={this.onClick1}>
            Generate
          </button>
          <p className="p2">{count}</p>
        </div>
      </div>
    )
  }
}
export default RandomNumberGenerator
