import { Component } from 'react'
import Header from './Header'
import Menu from './Menu'
import Main from './Main'
import Footer from './Footer'

export default class AdminIndex extends Component {
  render() {
    return (
      <div>
            <Header></Header>
            <div style={{display:"flex"}}>
                <Menu></Menu>
                <div style={{backgroundColor:"#f3f4f6" , padding:"20px" , width:"100%"}}>
                    <Main></Main>
                    <Footer></Footer>
                </div>
            </div>
      </div>
    )
  }
}
