import { useTask } from "../../context/task.context";
import { useState } from "react";

export const Home = () => {
    const [ontitle, setTitle] = useState("");
    const [ondesc, setDesc] = useState("");
    const { task, dispatch } = useTask();
    const onAddTask = () => {
        if (!ontitle.trim()) return;
        dispatch({
            type: 'Add-task',
            payload: { ide: Date.now(), ontitle, ondesc }
        });
        setTitle("");
        setDesc("");
    };
    const handleArchive=(idod)=>{
        dispatch({
            type:'Archive-task',
            payload:idod
        })
    }
    const handleDelete=(idod)=>{
        dispatch({
            type:'Delete-task',
            payload:idod
        })
    }

    return (
        <>
            <div className="add-task">
                <input placeholder="Title" type="text" value={ontitle} onChange={(e) => setTitle(e.target.value)} />
                <textarea rows={5} placeholder="Describe your task here..." value={ondesc} onChange={(e) => setDesc(e.target.value)} />
                <button onClick={onAddTask}>Add Task</button>
            </div>
            <div className="pinned-tasks">
                <h2>Pinned Tasks</h2>
                {task
                    .filter(t => t.pinned && !t.inbin && !t.archived)
                    .map(({ title, description, id }) => (   
                        <div key={id} className="task-card">
                            <h3>{title}</h3>
                            <p>{description}</p>
                            <button onClick={()=>{
                                dispatch({
                                    type:'Unpin',
                                    payload:{curid:id}
                                })

                            }}>Unpin</button>
                            <button onClick={()=>handleArchive(id)}>Archive Task</button>
                            <button onClick={()=>handleDelete(id)}>Delete Task</button>
                        </div>                              
                    ))                                    
                }
            </div>
            <div className="other-tasks">
                <h2>Other Tasks</h2>
                {
                    task.filter(t=>!t.pinned && !t.inbin && !t.archived).map(({title,description,id})=>(
                        <div key={id} className="other-card">
                            <h3>{title}</h3>
                            <p>{description}</p>
                            <button onClick={()=>{
                                dispatch({
                                    type:'Pin',
                                    payload:{curid:id}
                                })
                            }}>Pin</button>
                            <button onClick={()=>handleArchive(id)}>Archive Task</button>
                            <button onClick={()=>handleDelete(id)}>Delete Task</button>
                        </div>
                    ))
                }
            </div>
        </>
    )
}