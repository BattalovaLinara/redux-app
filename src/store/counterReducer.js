//state счетчика
const defaultState = {
    counter: 50
}

//функц редьюсер для изменения стейта
//action = {type: '', pauload: '?'}
export const counterReducer = (state =  defaultState, action) => {
    switch(action.type) {
        case "INCREASE":
            return {...state, counter: state.counter + action.payload}
        case "DECREASE":
            return {...state, counter: state.counter - action.payload}
        default:
            return state
    }
}