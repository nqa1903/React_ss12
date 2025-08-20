import { Component } from 'react';
import TaskItem from './TaskItem';

export default class TaskList extends Component {
  render() {
    const tasks = [
      { id: 1, text: 'Cras justo odio', completed: true },
      { id: 2, text: 'Cras justo odio', completed: false },
    ];

    return (
      <div className="tab-content">
        <div className="tab-pane fade show active">
          <ul className="list-group mb-0">
            {tasks.map(task => (
              <TaskItem key={task.id} completed={task.completed} text={task.text} />
            ))}
          </ul>
        </div>
      </div>
    );
  }
}