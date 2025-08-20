// import React from 'react'

import AdminIndex from "./components/Admin/AdminIndex";
import Caculation from "./components/Caculation";
import ColorBox from "./components/ColorBox";
import FormatName from "./components/FormatName";
import Header from "./components/Header";
import ListCourse from "./components/ListCourse";
import TodoListIndex from "./components/TodoList/TodoListIndex";
import UserInfo from "./components/UserInfo";
import UserLayout from "./components/UserLayout/UserLayout";
import UserTable from "./components/UserTable/UserTable";

export default function App() {
  const fullName:string = "Ngo Quang Anh";
  const age:number = 20;
  const isLogin:boolean = false;
  const users:string[] = ["Anh" , "Minh" , "Quy" , "An"];
  const obj = {
    id:1,
    name:"anh",
  };
  const scores = [
    {math : 9},
    {physic : 10}
  ]
  return (
    <>
      <Header></Header>
      <p>Full Name : {fullName} - {age}</p>
      <p>{isLogin ? "ban da dang nhap" : "ban chua dang nhap"}</p>
      <p>danh sach nguoi dung : {users.join(" ")}</p>
      <p>Hien thi obj : {JSON.stringify(obj)}</p>
      <ul>Danh sach sinh vien dung bang map : 
          {users.map((item , index) => <li key={index}>{item}</li>)}
      </ul>
      <ul>Danh sach diem so
          {scores.map((item , index) => {
            for(let key in item){
              return <li key={index}>{key} : {item[key as keyof typeof item]}</li>
            }
          })}
      </ul>
      <ListCourse></ListCourse>
      <Caculation></Caculation>
      <UserInfo></UserInfo>
      <ColorBox></ColorBox>
      <FormatName></FormatName>
      <AdminIndex></AdminIndex>
      <UserLayout></UserLayout>
      <UserTable></UserTable>
      <TodoListIndex></TodoListIndex>
    </>
  )
}
