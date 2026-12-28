import { STATUS, PRIORITY } from './options.jsx';

// Today's date as YYYY-MM-DD, in local time
function getToday() {
  return new Date().toLocaleDateString('en-CA');
}

// Turns a saved date into readable text, such as "Dec 28, 2026"
function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString(undefined, {
    dateStyle: 'medium',
    timeZone: 'UTC',
  });
}

// A task is overdue if it is not done and its due date has passed
function isOverdue(task) {
  return task.status !== 'done' && task.dueDate.slice(0, 10) < getToday();
}

function TaskItem({ task, onEdit, onDelete }) {
  const overdue = isOverdue(task);
  const statusText = STATUS[task.status];
  const priorityText = PRIORITY[task.priority].toLowerCase();

  return (
    <li className={task.priority}>
      <div>
        <h2>{task.title}</h2>
        {task.description && <p>{task.description}</p>}

        <small>{statusText}, {priorityText} priority, </small>
        <small className={overdue ? 'error' : ''}>
          {overdue ? 'overdue since' : 'due'} {formatDate(task.dueDate)}
        </small>
      </div>

      <div className="actions">
        <button onClick={() => onEdit(task)}>Edit</button>
        <button onClick={() => onDelete(task)}>Delete</button>
      </div>
    </li>
  );
}

export default function TaskList({ tasks, onEdit, onDelete }) {
  return (
    <ul className="tasks">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}