import { Component } from 'react'

export default class ListCourse extends Component {
  render() {
    const subjects:string[] = ["HTML" , "CSS" , "JS" , "ReactJs"]
    return (
      <>
        <h1>Danh sách khóa học</h1>
        <ol>
            {subjects.map((item , index) => (
                <li key={index}> {item} </li>
            ))}
        </ol>
      </>
    )
  }
}
