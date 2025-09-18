import {createStore} from "redux"
import reducers from "../reducer"
//khởi tạo store
const store = createStore(reducers);
export default store