# N5 - REST-style Student API

Run from the repository root:

```powershell
node set2/n5-api/index.js
```

Base URL: `http://localhost:8001`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | List all students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

POST and PUT JSON body example:

```json
{
  "name": "Maria Santos",
  "course": "BSIT"
}
```

Data is stored in memory and resets when the server restarts.
