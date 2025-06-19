export const taskReducer = (state, action) => {
    switch (action.type) {
        case 'Add-task':
            return {
                ...state, task: [...state.task, {
                    id: action.payload.ide,
                    title: action.payload.ontitle,
                    description: action.payload.ondesc,
                    archived: false,
                    pinned: false,
                    inbin: false
                }]
            };
        case 'Unpin':
            return {
                ...state, task: state.task.map(t => t.id === action.payload.curid ? { ...t, pinned: false } : t)
            };
        case 'Pin':
            return {
                ...state, task: state.task.map(t => t.id === action.payload.curid ? { ...t, pinned: true } : t)
            }
        case "Archive-task":
            return {
                ...state, task: state.task.map(t => t.id === action.payload ? { ...t, archived: true } : t)
            };
        case "Delete-task":
            return {
                ...state, task: state.task.map(t => t.id === action.payload ? { ...t, inbin: true } : t)
            };
        case 'Unarchive':
            return {
                ...state, task: state.task.map(t => t.id === action.payload.curid ? { ...t, archived: false } : t)
            };
        case 'Restore':
            return {
                ...state, task: state.task.map(t => t.id === action.payload.curid ? { ...t, inbin: false } : t)
            };
        case 'DeletePermanently':
            return {
                ...state,
                task: state.task.filter(t => t.id !== action.payload.curid)
            };

        default:
            return state;
    }
}