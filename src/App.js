import React, { useState, useEffect } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Load tasks
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) {
      setTasks(saved);
    }
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // add task

  const addTask = () => {
    if (task === "") return;

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex].text = task;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, { text: task, completed: false }]);
    }

    setTask("");
  };

// delete task

  const deleteTask = (index) => {
    const newTasks = tasks.filter((t, i) => i !== index);
    setTasks(newTasks);
  };

  // toggle task

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };


  // edit task

  const editTask = (index) => {
    setTask(tasks[index].text);
    setEditIndex(index);
  };

  return (
  <div className="container">

    <h1>Task Manager</h1>

   <div className="input-box">

  <input
    type="text"
    placeholder="Enter task..."
    value={task}
    onChange={(e)=>setTask(e.target.value)}
    onKeyDown={(e)=>{
      if(e.key==="Enter"){
        addTask();
      }
    }}
  />

  <button onClick={addTask}>
    {editIndex !== null ? <FaEdit /> : <FaPlus />}
  </button>

</div>

   <ul>
  {tasks.map((t,index)=>(
    <li key={index}>

      <span
        className={t.completed ? "completed" : ""}
        onClick={()=>toggleTask(index)}
      >
        {t.text}
      </span>

      <div className="task-buttons">

        <button onClick={()=>editTask(index)}>
          <FaEdit />
        </button>

        <button onClick={()=>deleteTask(index)}>
          <FaTrash />
        </button>

      </div>

    </li>
  ))}
</ul>

  </div>
);
}

export default App;