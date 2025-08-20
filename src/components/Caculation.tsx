import { Component } from 'react'

export default class Caculation extends Component {
  render() {
    const number1 = 10;
    const number2 = 10;
    return (
      <div>
        <h1>Danh sách kết quả</h1>
        <ul>
            <li>{number1} + {number2} = {number1 + number2}</li>
            <li>{number1} - {number2} = {number1 - number2}</li>
            <li>{number1} * {number2} = {number1 * number2}</li>
            <li>{number1} / {number2} = {number1 / number2}</li>
        </ul>
      </div>
    )
  }
}
