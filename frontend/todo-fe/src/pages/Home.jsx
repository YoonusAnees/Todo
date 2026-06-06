import { useState, useEffect } from 'react';
import '../App.css';

export default function Home() {
    const apiUrl = 'http://localhost:8080/api/todos';
    const [title, setTask] = useState('');
    const [editTitle, setEditTask] = useState('');
    const [description, setDescription] = useState('');
    const [editDescription, setEditDescription] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [tasks, setTasks] = useState([]);
    const [editId, setEditId] = useState(-1);

    const getTasks = () => {
        fetch(`${apiUrl}/get-all-todos`)
            .then((response) => response.json())
            .then((data) => setTasks(data));
    };

    const statusCounts = tasks.reduce((accumulator, task) => {
    const status = task.status || 'unknown';
    accumulator[status] = (accumulator[status] || 0) + 1;
    return accumulator;
  }, {});

    useEffect(() => {
        getTasks();
    }, [{tasks}]);

    const handleAddTask = () => {
        setErrorMessage('');

        if (!title.trim() || !description.trim()) {
            setErrorMessage('Please fill in all fields');
            setTimeout(() => setErrorMessage(''), 3000);
            return;
        }

        const addTask = {
            title: title.trim(),
            description: description.trim(),
        };

        fetch(`${apiUrl}/create-todo`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(addTask),
        })
            .then((response) => {
                if (response.ok) {
                    setSuccessMessage('Task added successfully');
                    setTasks((prevTasks) => [...prevTasks, addTask]);
                    setTask('');
                    setDescription('');
                    setTimeout(() => setSuccessMessage(''), 3000);
                } else {
                    setErrorMessage('Failed to add task');
                    setTimeout(() => setErrorMessage(''), 3000);
                }
            });
    };

    const handleDeleteTask = (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            fetch(`${apiUrl}/delete-todo/${id}`, {
                method: 'DELETE',
            }).then((response) => {
                if (response.ok) {
                    setSuccessMessage('Task deleted successfully');
                    setTasks((prevTasks) => prevTasks.filter((task) => task._id !== id));
                    setTimeout(() => setSuccessMessage(''), 3000);
                } else {
                    setErrorMessage('Failed to delete task');
                    setTimeout(() => setErrorMessage(''), 3000);
                }
            });
        }
    };



    const handleEditTask = (t) => {
        setEditId(t._id);
        setEditTask(t.title);
        setEditDescription(t.description);
    };

    const handleUpdateTask = () => {
        setErrorMessage('');

        if (!editTitle.trim() || !editDescription.trim()) {
            setErrorMessage('Please fill in all fields');
            setTimeout(() => setErrorMessage(''), 3000);
            return;
        }

        const editTask = {
            title: editTitle.trim(),
            description: editDescription.trim(),
        };

        fetch(`${apiUrl}/update-todo/${editId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(editTask),
        }).then((response) => {
            if (response.ok) {
                setTasks((prevTasks) =>
                    prevTasks.map((task) =>
                        task._id === editId
                            ? { ...task, title: editTask.title, description: editTask.description }
                            : task
                    )
                );
                setSuccessMessage('Task updated successfully');
                setTask('');
                setDescription('');
                setTimeout(() => setSuccessMessage(''), 3000);
                setEditId(-1);
            } else {
                setErrorMessage('Failed to update task');
                setTimeout(() => setErrorMessage(''), 3000);
            }
        });
    };

    const handleCancel = () => {
        setEditId(-1);
        setEditTask('');
        setEditDescription('');
    };

    const handleCompleteTask = (t) => {
        fetch(`${apiUrl}/update-todo/${t._id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...t, status: 'completed' }),
        }).then((response) => {
            if (response.ok) {
                setTasks((prevTasks) =>
                    prevTasks.map((task) =>
                        task._id === t._id ? { ...task, status: 'completed' } : task
                    )
                );
                setSuccessMessage('Task marked as completed');
                setTimeout(() => setSuccessMessage(''), 3000);
            } else {
                setErrorMessage('Failed to update task status');
                setTimeout(() => setErrorMessage(''), 3000);
            }
        });
    };


    const handleInprogressTask = (t) => {
        fetch(`${apiUrl}/update-todo/${t._id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...t, status: 'in progress' }),
        }).then((response) => {
            if (response.ok) {
                setTasks((prevTasks) =>
                    prevTasks.map((task) =>
                        task._id === t._id ? { ...task, status: 'in progress' } : task
                    )
                );
                setSuccessMessage('Task marked as in progress');
                setTimeout(() => setSuccessMessage(''), 3000);
            } else {
                setErrorMessage('Failed to update task status');
                setTimeout(() => setErrorMessage(''), 3000);
            }
        });
    };

  

     

       
  return (
    <div className="home-page">
      <div className="home-shell">
        <section className="home-hero">
          <div>
            <p className="eyebrow">Todo Board</p>
            <h2>Keep your tasks Clean</h2>
          </div>
          <div className="d-flex flex-wrap gap-3">
            <div className="stat-chip">  Pending Task {statusCounts['pending'] || 0}</div>
            <div className="stat-chip">  Completed Task {statusCounts['completed'] || 0}</div>    
            <div className="stat-chip">  In Progress Task {statusCounts['in progress'] || 0}</div>      
  
          </div>
          
        </section>

        <section className="task-form-card">
          <h3 className="mb-3">Add a new task</h3>
          <p className="text-success alert-box">{successMessage}</p>
          <p className="text-danger alert-box">{errorMessage}</p>
          <div className="row g-3 align-items-end">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control task-input"
                placeholder="Enter Task Name"
                value={title}
                onChange={(e) => setTask(e.target.value)}
              />
            </div>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control task-input"
                placeholder="Enter Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <button className="btn btn-dark w-100 task-btn" onClick={handleAddTask} type="button">
                Add Task
              </button>
            </div>
          </div>
        </section>

        <section className="task-form-card">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="mb-0">All Tasks</h3>
          </div>
          <ul className="task-list">
            {!tasks.length ? (
              <li className="empty-state">No tasks found. Add one above to get started.</li>
            ) : (
              tasks.map((t, index) => (
                <li key={(t._id , index )} className={`task-card ${editId === t._id ? 'editing' : ''}`}>
                  <div className="task-main">
                    <div className="task-copy">
                      {editId === t._id ? (
                        <>
                          <input
                            type="text"
                            className="form-control task-input"
                            placeholder="Enter Task Name"
                            value={editTitle}
                            onChange={(e) => setEditTask(e.target.value)}
                          />
                          <input
                            type="text"
                            className="form-control task-input"
                            placeholder="Enter Description"
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                          />
                        </>
                      ) : (
                        <>
                          <h5>{t.title}</h5>
                          <p>{t.description}</p>
                        </>
                      )}
                    </div>

                    <div className="d-flex flex-column align-items-end gap-2">
                      <span className={`task-status status-${(t.status || 'pending').toLowerCase().replace(/\s+/g, '-')}`}>
                        {t.status || 'pending'}
                      </span>
                    <div className="task-actions">
  {editId === t._id ? (
    <>
      <button
        className="btn btn-sm btn-success action-btn"
        onClick={handleUpdateTask}
        type="button"
      >
        Update
      </button>

      <button
        className="btn btn-sm btn-outline-secondary action-btn"
        onClick={handleCancel}
        type="button"
      >
        Cancel
      </button>
    </>
  ) : (
    <>
      {t.status === "pending" && (
        <>
          <button
            className="btn btn-sm btn-outline-success action-btn"
            onClick={() => handleCompleteTask(t)}
            type="button"
          >
            Complete
          </button>

          <button
            className="btn btn-sm btn-outline-info action-btn"
            onClick={() => handleInprogressTask(t)}
            type="button"
          >
            In Progress
          </button>

          <button
            className="btn btn-sm btn-outline-primary action-btn"
            onClick={() => handleEditTask(t)}
            type="button"
          >
            Edit
          </button>

          <button
            className="btn btn-sm btn-outline-danger action-btn"
            onClick={() => handleDeleteTask(t._id)}
            type="button"
          >
            Delete
          </button>
        </>
      )}

      {t.status === "in progress" && (
        <>
          <button
            className="btn btn-sm btn-outline-success action-btn"
            onClick={() => handleCompleteTask(t)}
            type="button"
          >
            Complete
          </button>

          <button
            className="btn btn-sm btn-outline-danger action-btn"
            onClick={() => handleDeleteTask(t._id)}
            type="button"
          >
            Delete
          </button>
        </>
      )}

      {t.status === "completed" && (
        <button
          className="btn btn-sm btn-outline-danger action-btn"
          onClick={() => handleDeleteTask(t._id)}
          type="button"
        >
          Delete
        </button>
      )}
    </>
  )}
</div>
 </div>
    </div>
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}

