import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Draggable } from '@hello-pangea/dnd';

const TaskItem = React.memo(({ task, index }) => {
  const { toggleTask, deleteTask } = useTasks();

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          className={`task-item ${task.completed ? 'completed' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
          <span>{task.text}</span>
          <button className="delete" onClick={() => deleteTask(task.id)}>×</button>
        </div>
      )}
    </Draggable>
  );
});

export default TaskItem;
