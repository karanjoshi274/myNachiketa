import React, {useEffect, useState} from 'react'
import { getEmployees } from '../api'
import EmployeeCard from './EmployeeCard'


const EmployeeList = () => {
const [emps, setEmps] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


useEffect(() => {
setLoading(true)
getEmployees()
.then(data => setEmps(data))
.catch(err => setError(err.message || 'Failed to fetch'))
.finally(() => setLoading(false))
}, [])


return (
<section>
<h2>All Employees</h2>
{loading && <p>Loading...</p>}
{error && <p className="error">{error}</p>}
<div className="grid">
{emps.length === 0 && !loading && <p>No employees found.</p>}
{emps.map(e => <EmployeeCard key={e.id} emp={e} />)}
</div>
</section>
)
}


export default EmployeeList