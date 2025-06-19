import { useTask } from "../../context/task.context";
export const Bin = () => {
    const { task, dispatch } = useTask();
    return (
        <>
            <h2>All Deleted Tasks Here</h2>
            {
                task.filter(t => t.inbin).map(({ id, description, title }) => (
                    <div key={id} className="bin-card">
                        <h3>{title}</h3>
                        <p>{description}</p>
                        <button onClick={() => {
                            dispatch({
                                type: 'Restore',
                                payload: { curid: id }
                            })

                        }}>Restore</button>

                        <button onClick={() => {
                            dispatch({
                                type: "DeletePermanently",
                                payload: {curid: id }   
                            })
                        }}>Delete Permanently</button>
                    </div >
                ))
            }
        </>
    )
}