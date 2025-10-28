const defaultState = {
    users: [
        {name: 'John', id: 1},
        {name: 'Bob', id: 2},
        {name: 'Peter', id: 3}
    ],
}

export const usersReducer = (state = defaultState, action) => {
    switch(action.type) {
        case 'ADD_USER':
            return {...state, users: [...state.users, action.payload]}
        case 'DELETE_USER':
            return {...state, users: [...state.users.filter((user)=> user.id !== action.payload)]}
        default:
            return state
    }
}