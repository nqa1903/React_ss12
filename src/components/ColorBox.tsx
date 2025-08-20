import { Component } from 'react'

export default class ColorBox extends Component {
  render() {
    return (
      <>
        <div style={{display:"flex", gap:"20px"}}>
            <div style={{width :"200px" , height:"200px", backgroundColor:"red" , textAlign:"center" , color:"white" , lineHeight:"200px"}}>box 1</div>
            <div style={{width :"200px" , height:"200px", backgroundColor:"blue" , textAlign:"center" , color:"white", lineHeight:"200px"}}>box 2</div>
            <div style={{width :"200px" , height:"200px", backgroundColor:"green", textAlign:"center" , color:"white", lineHeight:"200px"}}>box 3</div>
        </div> 
      </>
    )
  }
}
