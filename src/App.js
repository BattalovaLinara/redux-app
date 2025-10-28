import { useDispatch, useSelector } from 'react-redux';
import './App.css';


function App() {

	const counter = useSelector((state) => state.counter.counter) //достали значение коунтер из стейта приложения не испльзуя пропсы, но тк мы объединили 2 редьюсера, он содержит 2 св-ва юзерс и кунтер, поэтому доступ к стейту тепер такой state.counter.counter

	const users = useSelector((state) => state.users.users);

	const dispatch = useDispatch() //достали функц диспатч из приложения (функц редьюсер)

	const increase = (value) => {
		dispatch({type: 'INCREASE', payload: value})
	};

	const decrease = (value) => {
		dispatch({type: 'DECREASE', payload: value})
	};

	const addUser = (name) => {
		const user = {
			name,
			id: Date.now()
		}
		dispatch({type: 'ADD_USER', payload: user})
	}

	const deleteUser = (id) => {
		dispatch({type: 'DELETE_USER', payload: id})
	}

	const showUsers = () => {
		return users.map((user) => {
			return (
				<div  onClick={() => {deleteUser(user.id)}} className='user' key={user.id}>
					{user.name}
				</div>
			)
		})
	}

	return (
		<div className='App'>
			<h1>{counter}</h1>
			<button onClick={() => decrease(Number(prompt()))}>Уменьшить</button>
			<button onClick={() => increase(Number(prompt()))}>Увеличить</button>
			<hr />
			<button onClick={() => addUser(prompt())}>Добавить пользователя</button>
			{users.length > 0 ? showUsers() : <h3>Нет пользователей</h3>}
		</div>
	);
}

export default App;
