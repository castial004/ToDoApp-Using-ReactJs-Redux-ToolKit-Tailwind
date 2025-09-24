import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = []
const todoSlice = createSlice({
    name:"todo",
    initialState,
    reducers:{
        addTodo:(state,action)=>{
            state.push({id:nanoid(),text:action.payload,completed:false})
            //return [...state,{id:nanoid(),text:action.text,completed:false}]
        },
        deleteTodo:(state,action)=>{
            return state.filter(todo => todo.id!== action.payload)
            /*
            const index = state.findIndex(todo => todo.id === action.payload);
            if (index !== -1) state.splice(index, 1);
            */
        },
    },
})

export const {addTodo,deleteTodo} = todoSlice.actions;
export default todoSlice.reducer;