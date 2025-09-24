import { useState } from "react"
import { useDispatch } from "react-redux"
import { deleteTodo } from "../App/Features/TodoSlice"

function Display({ id, text, completed }) {
    const dispatch = useDispatch()
    const [todo, setTodo] = useState(text)
    const [isCompleted, setIsCompleted] = useState(completed)
    const [read, setRead] = useState(true)
    return (
        <div className="container mx-auto flex bg-gray-700 rounded-xl my-5 px-3 py-5">
            <div className="flex gap-2 w-full">
                <input
                    className={`rounded-xl px-2 py-2 flex-1 focus:outline-none ${isCompleted ? 'line-through' : 'no-underline'} ${read ? 'bg-transparent text-white' : 'bg-gray-100 text-black'}`}
                    type="text" value={todo} readOnly={read}
                    onChange={e => setTodo(e.target.value)}
                />
                <div className="flex gap-2 items-center px-3">
                    <input disabled={!read} id={`completed-${id}`} type="checkbox" defaultChecked={isCompleted} onChange={() => setIsCompleted(curr => !curr)} />
                    <label htmlFor={`completed-${id}`}>Completed</label>
                </div>

            </div>
            <div className="flex gap-2 ">

                <button
                    disabled={completed}
                    className={`transition rounded-xl px-5 py-3 ${read ? 'bg-blue-600 hover:bg-blue-400' : 'bg-green-600 hover:bg-green-400'}`}
                    onClick={() => setRead(curr => !curr)}>{read ? 'change' : 'Update'}</button>

                <button
                    disabled={completed}
                    className="rounded-xl bg-red-600 hover:bg-red-400 px-5 py-3"
                    onClick={() => dispatch(deleteTodo(id))}>Delete</button>
            </div>

        </div>
    )
}
export default Display;