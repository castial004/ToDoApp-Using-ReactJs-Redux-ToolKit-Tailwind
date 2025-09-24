import { useState } from 'react'
import {useDispatch} from 'react-redux'
import { addTodo } from '../App/Features/TodoSlice'
function Input(){
    const dispatch = useDispatch()
    const [todo,setTodo] = useState('')
    const handleClick=()=>{
        if(todo.trim() === ''){
            alert('Empty value not allowed')
            return
        }
        dispatch(addTodo(todo.trim()))
        setTodo('')
    }
    return(
        <div className='rounded-xl container mx-auto bg-gray-700 flex'>
            <input type='text' placeholder='Enter A Todo' value={todo} onChange={(e)=>setTodo(e.target.value)}
            className='my-5 mx-3 py-3 px-2 rounded-xl w-full bg-white text-black'/>
            <div>
                <button 
                className='bg-green-600 rounded-xl my-5 mx-2 py-3 px-5 hover:bg-green-400 transition'
                onClick={handleClick}>Add</button>
            </div>
        </div>
    )
}
export default Input;