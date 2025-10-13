import React, {useState} from 'react'
import { getEmployees, updateEmployee } from '../api'


const Update = () => {
const [email, setEmail] = useState('')
const [employee, setEmployee] = useState(null)
const [loading, setLoading] = useState(false)
const [saving, setSaving] = useState(false)
const [error, setError] = useState(null)


async function findByEmail(e) {
e.preventDefault()
setError(null)
setEmployee(null)
setLoading(true)
try {
const emps = await getEmployees()
const found = emps.find(x => x.email.toLowerCase() === email.toLowerCase())
if (!found) throw new Error('Employee not found')
setEmployee(found)
} catch (err) {
setError(err.message || 'Error')
} finally {
setLoading(false)
}
}


function onChange(e) {
const {name, value} = e.target
setEmployee(prev => ({...prev, [name]: value}))
}


async function onSave(e) {
e.preventDefault()
if (!employee) return
setSaving(true)
setError(null)
try {
const updated = await updateEmployee(employee.id, {
name: employee.name,
email: employee.email,
salary: employee.salary,
pos: employee.pos
})
setEmployee(updated)
} catch (err) {
setError(err.message || 'Failed to update')
} finally {
setSaving(false)
}
}


return (
<section>
<h2>Update Employee (search by email)</h2>
<form onSubmit={findByEmail} className="form-inline">
<input placeholder="Enter email" value={email} onChange={e=>setEmail(e.target.value)} />
<button type="submit" disabled={loading}>{loading? 'Searching...':'Search'}</button>
</form>


{error && <p className="error">{error}</p>}


{employee && (
<form className="form" onSubmit={onSave} style={{marginTop:20}}>
<label>Name<input name="name" value={employee.name||''} onChange={onChange} /></label>
<label>Email<input name="email" value={employee.email||''} onChange={onChange} /></label>
<label>Salary<input name="salary" value={employee.salary||''} onChange={onChange} /></label>
<div className="form-actions">
<button type="submit" disabled={saving}>{saving? 'Saving...':'Save'}</button>
</div>
</form>
)}
</section>
)
}
export default Update