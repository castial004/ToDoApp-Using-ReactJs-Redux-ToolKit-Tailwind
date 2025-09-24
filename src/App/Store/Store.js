import {configureStore} from '@reduxjs/toolkit'
import todosReducer from '../Features/TodoSlice.js'
const store = configureStore({
    reducer:{
        todos:todosReducer
    }
})
export default store