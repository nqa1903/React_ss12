import { Component } from 'react';
import './UserTable.css';

export default class UserTable extends Component {
  render() {
    const users = [
      { stt: 1, name: 'Malcolm Lockyer', dob: '21/03/1961', gender: 'Nam', address: 'New york' },
      { stt: 2, name: 'Maria', dob: '11/02/1990', gender: 'Nữ', address: 'London' },
    ];

    return (
      <table className="user-table">
        <thead>
          <tr>
            <th>STT</th>
            <th>Họ và tên</th>
            <th>Ngày sinh</th>
            <th>Giới tính</th>
            <th>Địa chỉ</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.stt}>
              <td>{user.stt}</td>
              <td>{user.name}</td>
              <td>{user.dob}</td>
              <td>{user.gender}</td>
              <td>{user.address}</td>
              <td>
                <button className="action-btn">Sửa</button>
                <button className="action-btn delete">Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
}