import { Component } from 'react'
import Header from './Header'
import Nav from './Nav'
import Menu from './Menu'
import Cart from './Cart'
import Article from './Article'

export default class UserLayout extends Component {
  render() {
    return (
      <div style={{display:"flex" , flexDirection:"column" , height:"100%"}}>
          <Header></Header>
          <Nav></Nav>
          <div style={{display:"flex" , flex:1}}>
            <Menu></Menu>
            <div style={{flex:1 , display:"grid" , gridTemplateColumns:"repeat(4,1fr)" , gap:"10px" , backgroundColor:"#fef2f2" , padding:"20px"}}>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
              <Cart></Cart>
            </div>
            <Article></Article>
          </div>
      </div>
    )
  }
}
