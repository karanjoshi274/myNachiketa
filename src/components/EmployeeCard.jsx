import React from 'react'


const EmployeeCard = ({emp}) => {
return (
<div className="card">
<div className="card-row">
<strong>{emp.name}</strong>
<span className="pos">{emp.pos}</span>
</div>
<div className="card-row">Email: {emp.email}</div>
<div className="card-row">Salary: ₹{emp.salary}</div>
<div className="card-row small">ID: {emp.id}</div>
</div>
)
}


export default EmployeeCard