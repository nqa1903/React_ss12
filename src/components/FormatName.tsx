import { Component } from "react";

interface User {
  firstName: string;
  lastName: string;
}

export default class FormatName extends Component {
  user: User = {
    firstName: "Anh",
    lastName: "Quang",
  };

  formatName(user: User): string {
    return `${user.firstName} ${user.lastName}`;
  }

  render() {
    return (
      <div>
        Họ và tên : {this.formatName(this.user)}
      </div>
    );
  }
}
