import './CSS/App.css';
import moviesData from './data.js';
import Table from './components/Table.js';
import Chart from './components/Chart.js';
import { useState } from 'react';

function App() {
    const [filteredData, setFilteredData] = useState(moviesData);

    return (
        <div className="App">
            <h1 align="center">Кинематограф 21 века — лучшие фильмы</h1>
            <hr width="100%" size="3" color="gray" />

            <Chart data={filteredData} />

            <Table data={moviesData} amountRows="10" paginate={true} onFilter={setFilteredData} />

            <hr width="100%" size="3" color="gray" />

            <p align="center">
                Группа: Б9123-09.03.04(3)<br />
                Разработчик: Коряковцев М. В.
            </p>
        </div>
    );
}

export default App;