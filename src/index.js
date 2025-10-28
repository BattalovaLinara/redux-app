import React from 'react';
import ReactDOM from 'react-dom/client';
import {Provider} from 'react-redux'; //связывает редакс с реактом 
import App from './App';
import { store } from './store'; //почему так?? у меня же нет такого файла, он же в индекс.js описан




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <Provider  store={store}>
        <App />
    </Provider>
);
