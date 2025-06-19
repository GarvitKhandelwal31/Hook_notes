import { useTask } from "../../context/task.context"
export const Archives = () => {
    const { task, dispatch } = useTask();
    const handleDelete = (idod) => {
        dispatch({
            type: 'Delete-task',
            payload: idod
        })
    }
    return (

        <>
            <h2>Your Archives Here</h2>
            {
                task.filter(t => t.archived && !t.inbin).map(({ id, title, description }) => (
                    <div key={id} className="archive-card">
                        <h3>{title}</h3>
                        <p>{description}</p>
                        <button onClick={() => {
                            dispatch({
                                type: 'Unarchive',
                                payload: { curid: id }
                            })

                        }}>Unarchive</button>
                        <button onClick={() => handleDelete(id)}>Delete</button>

                    </div>
                ))
            }
        </>
    )
}