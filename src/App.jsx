import Input from "./Components/Input";
import Display from "./Components/Display";
import { useSelector } from "react-redux";
function App(){
  const todos = useSelector( state => state.todos)
  return(
    <div>
      <Input/>
      { todos.map( todo => <Display key={todo.id}{...todo}/>)}
    </div>
  )
}
export default App;