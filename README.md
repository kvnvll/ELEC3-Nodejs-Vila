
@'
# ELEC3-NodeJS-Vila

**Full Name:** Kevin V. Vila  
**Section:** IV-BSIT C  
**Course Code:** ELEC 3 - Node.js  
**Course Title:** Node.js Programming

---

## Set 2 Activities

| Activity | Description | Folder |
|---|---|---|
| N4 | Basic HTTP Server | `set2/n4-server` |
| N5 | REST-style API | `set2/n5-api` |
| N6 | Middleware and API Testing | `set2/n6-middleware` |

---

## N4 - Basic HTTP Server

**Description:**  
This activity demonstrates how to create a basic HTTP server using Node.js. It handles incoming HTTP requests and sends HTML responses to the browser.

**How to Run:**

```powershell
cd set2/n4-server
node index.js
```

**Access the Server:**

```text
http://localhost:8000/
```

**Example Output:**

The browser displays the home page containing:

- Welcome to My Home Page
- Kevin V. Vila
- Section: IV-BSIT C

**Screenshot:**

![N4 Output](set2/n4-server/screenshots/n4_screenshots.png)

---

## N5 - REST-style API

**Description:**  
This activity demonstrates how to develop a REST-style API using Node.js and the HTTP module. It performs CRUD operations (Create, Read, Update, and Delete) on student records.

**How to Run:**

```powershell
cd set2/n5-api
node index.js
```

The server runs at:

```text
http://localhost:8001
```

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| POST | `/api/students` | Add a new student |
| GET | `/api/students/:id` | Retrieve a student by ID |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

**Example Requests:**

**1. Get all students:**

```text
GET http://localhost:8001/api/students
```

**2. Add a student:**

```text
POST http://localhost:8001/api/students
```

JSON Body:

```json
{
  "name": "Adrian Romeo",
  "course": "BSIT"
}
```

**3. Update a student:**

```text
PUT http://localhost:8001/api/students/1
```

JSON Body:

```json
{
  "name": "Kevin Vila Updated",
  "course": "BSIT"
}
```

**4. Delete a student:**

```text
DELETE http://localhost:8001/api/students/4
```

**Screenshots:**

![N5 Screenshot 1](set2/n5-api/screenshots/n5_screenshot1.png)

![N5 Screenshot 2](set2/n5-api/screenshots/n5_screenshot2.png)

![N5 Screenshot 3](set2/n5-api/screenshots/n5_screenshot3.png)

---

## N6 - Middleware and API Testing

**Description:**  
This activity demonstrates the implementation of middleware in a Node.js application. It uses logger middleware to display incoming requests in the terminal and JSON middleware to set the response content type. It also performs CRUD operations on student records.

**How to Run:**

```powershell
cd set2/n6-middleware
node index.js
```

The server runs at:

```text
http://localhost:8002
```

**Middleware Used:**

- **Logger Middleware:** Displays the request date, HTTP method, and URL in the terminal.
- **JSON Middleware:** Sets the response content type to application/json.
- **Next Function:** Allows the request to continue to the next middleware or route handler.

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| POST | `/api/students` | Add a new student |
| GET | `/api/students/:id` | Retrieve a student by ID |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

**Example Requests:**

**1. Get all students:**

```text
GET http://localhost:8002/api/students
```

**2. Add a student:**

```text
POST http://localhost:8002/api/students
```

JSON Body:

```json
{
  "name": "Adrian Romeo",
  "course": "BSIT"
}
```

**3. Update a student:**

```text
PUT http://localhost:8002/api/students/1
```

JSON Body:

```json
{
  "name": "Kevin Vila Updated",
  "course": "BSIT"
}
```

**4. Delete a student:**

```text
DELETE http://localhost:8002/api/students/3
```

**Screenshots:**

![N6 Screenshot 1](set2/n6-middleware/screenshots/n6_screenshot1.png)

![N6 Screenshot 2](set2/n6-middleware/screenshots/n6_screenshot2.png)

![N6 Screenshot 3](set2/n6-middleware/screenshots/n6_screenshot3.png)

![N6 Screenshot 4](set2/n6-middleware/screenshots/n6_screenshot4.png)

---

## Technologies Used

- Node.js
- JavaScript
- HTTP Module
- Postman
- Visual Studio Code
- PowerShell
- Git
- GitHub

## Repository Organization

The repository contains my Node.js Set 2 activities for ELEC 3. Each activity is organized into its own folder containing the corresponding source code and screenshots.

These activities cover basic HTTP server development, REST-style API creation, CRUD operations, and middleware implementation.

---
'@ | Set-Content README.md -Encoding utf8
