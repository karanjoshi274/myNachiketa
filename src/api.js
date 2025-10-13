const BASE = 'https://nachiketafs.vercel.app'


async function checkRes(res) {
if (!res.ok) {
const text = await res.text()
throw new Error(text || res.statusText)
}
return res.json()
}


export async function getEmployees() {
const res = await fetch(`${BASE}/api/employees`)
return checkRes(res)
}


export async function getEmployeeById(id) {
const res = await fetch(`${BASE}/api/employees/${id}`)
return checkRes(res)
}


export async function createEmployee(payload) {
const res = await fetch(`${BASE}/api/employees`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(payload)
})
return checkRes(res)
}


export async function updateEmployee(id, payload) {
const res = await fetch(`${BASE}/api/employees/${id}`, {
method: 'PUT',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(payload)
})
return checkRes(res)
}