import { useState } from 'react';

const INITIAL_FILTERS = {
    title: '',
    genre: '',
    country: '',
    director: '',
    year_from: '',
    year_to: '',
    duration_from: '',
    duration_to: '',
    budget_from: '',
    budget_to: '',
    boxoffice_from: '',
    boxoffice_to: '',
    rating_from: '',
    rating_to: '',
};

const Filter = (props) => {
    const { fullData, filtering, onReset, onClear } = props;
    const [filters, setFilters] = useState(INITIAL_FILTERS);

    const genres = [...new Set(fullData.map(m => m['Жанр']))].sort((a, b) =>
        a.localeCompare(b, 'ru', { sensitivity: 'base' }));
    
    const countries = [...new Set(fullData.map(m => m['Страна']))].sort((a, b) =>
        a.localeCompare(b, 'ru', { sensitivity: 'base' }));

    const handleChange = (e) => {
        setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const f = filters;
        
        const yearFrom     = f.year_from     !== '' ? Number(f.year_from)     : -Infinity;
        const yearTo       = f.year_to       !== '' ? Number(f.year_to)       :  Infinity;
        const durationFrom = f.duration_from !== '' ? Number(f.duration_from) : -Infinity;
        const durationTo   = f.duration_to   !== '' ? Number(f.duration_to)   :  Infinity;
        const budgetFrom   = f.budget_from   !== '' ? Number(f.budget_from)   : -Infinity;
        const budgetTo     = f.budget_to     !== '' ? Number(f.budget_to)     :  Infinity;
        const boxofficeFrom= f.boxoffice_from!== '' ? Number(f.boxoffice_from) : -Infinity;
        const boxofficeTo  = f.boxoffice_to  !== '' ? Number(f.boxoffice_to)   :  Infinity;
        const ratingFrom   = f.rating_from   !== '' ? Number(f.rating_from)   : -Infinity;
        const ratingTo     = f.rating_to     !== '' ? Number(f.rating_to)     :  Infinity;

        const result = fullData.filter(item => {
            const budgetVal = item['Бюджет (млн $)'] === "—" ? -Infinity : item['Бюджет (млн $)'];
            const boxofficeVal = item['Сборы (млн $)'] === "—" ? -Infinity : item['Сборы (млн $)'];
            
            return item['Название'].toLowerCase().includes(f.title.toLowerCase()) &&
                (f.genre === '' || item['Жанр'].toLowerCase() === f.genre.toLowerCase()) &&
                (f.country === '' || item['Страна'].toLowerCase() === f.country.toLowerCase()) &&
                item['Режиссёр'].toLowerCase().includes(f.director.toLowerCase()) &&
                item['Год'] >= yearFrom && item['Год'] <= yearTo &&
                item['Длительность (мин)'] >= durationFrom && item['Длительность (мин)'] <= durationTo &&
                budgetVal >= budgetFrom && budgetVal <= budgetTo &&
                boxofficeVal >= boxofficeFrom && boxofficeVal <= boxofficeTo &&
                item['Рейтинг'] >= ratingFrom && item['Рейтинг'] <= ratingTo;
        });

        filtering(result);
        onReset();
    };

    const handleClear = () => {
        setFilters(INITIAL_FILTERS);
        filtering([...fullData]);
        onReset();
        onClear();
    };

    return (
        <details open>
            <summary><b>Фильтр</b></summary>
            <form id="filterForm" onSubmit={handleSubmit}>
                <label htmlFor="title">Название:</label><br />
                <input type="text" id="title" name="title" value={filters.title} onChange={handleChange} /><br /><br />

                <label htmlFor="genre">Жанр:</label><br />
                <select id="genre" name="genre" value={filters.genre} onChange={handleChange}>
                    <option value="">Все</option>
                    {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select><br /><br />

                <label htmlFor="country">Страна:</label><br />
                <select id="country" name="country" value={filters.country} onChange={handleChange}>
                    <option value="">Все</option>
                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                </select><br /><br />

                <label htmlFor="director">Режиссёр:</label><br />
                <input type="text" id="director" name="director" value={filters.director} onChange={handleChange} /><br /><br />

                Год:<br />
                <label>от <input type="number" id="year_from" name="year_from" value={filters.year_from} onChange={handleChange} min="1990" max="2025" /></label>
                <label>до <input type="number" id="year_to" name="year_to" value={filters.year_to} onChange={handleChange} min="1990" max="2025" /></label><br /><br />

                Длительность (мин):<br />
                <label>от <input type="number" id="duration_from" name="duration_from" value={filters.duration_from} onChange={handleChange} min="0" max="300" /></label>
                <label>до <input type="number" id="duration_to" name="duration_to" value={filters.duration_to} onChange={handleChange} min="0" max="300" /></label><br /><br />

                Бюджет (млн $):<br />
                <label>от <input type="number" id="budget_from" name="budget_from" value={filters.budget_from} onChange={handleChange} min="0" max="500" /></label>
                <label>до <input type="number" id="budget_to" name="budget_to" value={filters.budget_to} onChange={handleChange} min="0" max="500" /></label><br /><br />

                Сборы (млн $):<br />
                <label>от <input type="number" id="boxoffice_from" name="boxoffice_from" value={filters.boxoffice_from} onChange={handleChange} min="0" max="3000" /></label>
                <label>до <input type="number" id="boxoffice_to" name="boxoffice_to" value={filters.boxoffice_to} onChange={handleChange} min="0" max="3000" /></label><br /><br />

                Рейтинг:<br />
                <label>от <input type="number" id="rating_from" name="rating_from" value={filters.rating_from} onChange={handleChange} step="0.1" min="0" max="5" /></label>
                <label>до <input type="number" id="rating_to" name="rating_to" value={filters.rating_to} onChange={handleChange} step="0.1" min="0" max="5" /></label><br /><br />

                <input type="submit" id="findBtn" value="Найти" />
                <input type="button" id="clearFilterBtn" value="Очистить фильтр" onClick={handleClear} />
            </form>
        </details>
    );
};

export default Filter;