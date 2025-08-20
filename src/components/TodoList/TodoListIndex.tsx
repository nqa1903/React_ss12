import { Component } from 'react';
import TaskForm from './TaskForm';
import TabNav from './TaskNav';
import TaskList from './TaskList';
import './todoList.css'

export default class TodoListIndex extends Component {
  render() {
    return (
      <section className="vh-100 gradient-custom">
        <div className="container py-5 h-100">
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col col-xl-10">
              <div className="card">
                <div className="card-body p-5">
                  <h3 style={{ textAlign: "center", marginBottom: 40 }}>Quản lý công việc</h3>
                  <TaskForm />
                  <TabNav />
                  <TaskList />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}