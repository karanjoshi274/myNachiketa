import React from 'react'
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import EmployeeList from './components/EmployeeList'
import Filter from './components/Filter'
import Create from './components/Create'
import Update from './components/Update'


const App = () => {
return (
<div className="app">
<header className="header">
<h1>Employee Management</h1>
<nav className="nav">
<NavLink to="/" end className={({isActive}) => isActive? 'active':''}>Home</NavLink>
<NavLink to="/filter" className={({isActive}) => isActive? 'active':''}>Filter</NavLink>
<NavLink to="/create" className={({isActive}) => isActive? 'active':''}>Create</NavLink>
<NavLink to="/update" className={({isActive}) => isActive? 'active':''}>Update</NavLink>
</nav>
</header>


<main className="container">
<Routes>
<Route path="/" element={<EmployeeList />} />
<Route path="/filter" element={<Filter />} />
<Route path="/create" element={<Create />} />
<Route path="/update" element={<Update />} />
</Routes>
</main>


<footer className="footer">
<small>Built with ❤️ • Uses API at https://nachiketafs.vercel.app</small>
</footer>
</div>
)
}


export default App