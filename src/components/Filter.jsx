import React, { useEffect, useState } from 'react'
import { getEmployees } from '../api'
import EmployeeCard from './EmployeeCard'

const Filter = () => {
  const [posList, setPosList] = useState([])
  const [selected, setSelected] = useState('')
  const [emps, setEmps] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    getEmployees()
      .then(data => {
        setEmps(data)
        const unique = Array.from(new Set(data.map(d => d.pos))).filter(Boolean)
        setPosList(unique)
      })
      .catch(err => setError(err.message || 'Failed'))
  }, [])

  const filtered = selected ? emps.filter(e => e.pos === selected) : emps

  return (
    <section>
      <h2>Filter by Position</h2>
      {error && <p className="error">{error}</p>}
      <div className="form-row">
        <label>Position</label>
        <select value={selected} onChange={e => setSelected(e.target.value)}>
          <option value="">-- All --</option>
          {posList.map((p, i) => <option key={i} value={p}>{p}</option>)}
        </select>
      </div>

      <div className="grid">
        {filtered.map((e, i) => <EmployeeCard key={e.id || e.email || i} emp={e} />)}
      </div>
    </section>
  )
}

export default Filter
