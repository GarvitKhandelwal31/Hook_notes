import { createContext,useContext,useReducer } from "react";
import { taskReducer } from "../reducers/taskReducer";
const TaskContext=createContext();

const TaskProvider=({children})=>{

    const initialState={
        task:[]
    }


    const[{task},dispatch]=useReducer(taskReducer,initialState) ;
      return(
        <TaskContext.Provider value={{task,dispatch}}>
            {children}
        </TaskContext.Provider>
      )
}

const useTask=()=> useContext(TaskContext);

export {useTask,TaskProvider};