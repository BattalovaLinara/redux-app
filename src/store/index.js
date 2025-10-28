import { combineReducers,  createStore } from 'redux';
import {counterReducer} from './counterReducer';
import {usersReducer} from './usersReducer';
import { composeWithDevTools } from '@redux-devtools/extension';

const rootReducer = combineReducers({
    counter: counterReducer,
    users: usersReducer,
})

//библиотека для работы с состоянием не обязат в реакте 
export const store = createStore(rootReducer, composeWithDevTools());