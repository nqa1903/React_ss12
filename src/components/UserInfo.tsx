import { Component } from 'react'

export default class UserInfo extends Component {
  render() {
    const user = {
        name : "Ngo quang anh",
        sex : "nam",
        date : "19/03/2025",
        email : "nqa@gmail.com",
        address : "Ha Noi",
    }
    return (
      <>
       <h1>Thông tin cá nhân</h1>
       <ul>
            <li>Họ và tên {user.name}</li>
            <li>Giới tính {user.sex}</li>
            <li>Ngày sinh {user.date}</li>
            <li>Email {user.email}</li>
            <li>Địa chỉ {user.address}</li>
        </ul> 
      </>
    )
  }
}
