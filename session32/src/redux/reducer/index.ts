import { combineReducers } from "redux";
import profileReducer from "./Profile.reducer";
import isRegister from "../reducer/Register.reducer"

const reducers = combineReducers({
    profile: profileReducer,
    registerStatus: isRegister.status,
});
export default reducers;