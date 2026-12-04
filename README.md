# ELEC3-Nodejs-Vila

**Full Name:** Kevin V. Vila  
**Section:** IV-BSIT C  
**Course Code:** ELEC 3  
**Course Title:** Node.js

---

## Activities Overview

### Set 1

| Activity | Description | Folder |
|---|---|---|
| N1 | Project Setup and Package Management | [set1/n1-setup](set1/n1-setup) |
| N2 | Modular Calculator | [set1/n2-calculator](set1/n2-calculator) |
| N3 | File Manager with fs and path | [set1/n3-file-manager](set1/n3-file-manager) |

### Set 2

| Activity | Description | Folder |
|---|---|---|
| N4 | Basic HTTP Server | [set2/n4-server](set2/n4-server) |
| N5 | REST-style API | [set2/n5-api](set2/n5-api) |
| N6 | Middleware and API Testing | [set2/n6-middleware](set2/n6-middleware) |

---

# Set 1

## N1 - Project Setup and Package Management

**Description:**  
Project initialized with npm, with a regular dependency, a development dependency, and a start script that prints a message with my name.

**How to Run:**

```powershell
cd set1/n1-setup
npm install
npm start
```

**Screenshot:**

![N1 Output](set1/n1-setup/screenshots/n1_screenshot.png)

---

## N2 - Modular Calculator

**Description:**  
A command-line calculator split into custom modules (`operations.js` and `formatter.js`), using `process.argv` and a built-in module. It shows clear errors for division by zero and unknown operations.

**How to Run:**

```powershell
cd set1/n2-calculator
node index.js add 12 8
```

**Screenshot:**

![N2 Output](set1/n2-calculator/screenshots/n2_screenshot.png)

---

## N3 - File Manager with fs and path

**Description:**  
A command-line file manager that creates, reads, updates, deletes, and lists text files stored in the `files` folder, using the `fs` and `path` modules.

**How to Run:**

```powershell
cd set1/n3-file-manager
node index.js create notes.txt "Hello"
node index.js read notes.txt
node index.js list
```

**Screenshot:**

![N3 Output](set1/n3-file-manager/screenshots/n3_screenshot.png)

---

# Set 2

## N4 - Basic HTTP Server

**Description:**  
A basic HTTP server built with Node.js. It listens on port 8000, shows a home page with my name and section, and returns a 404 page for unknown URLs.

**How to Run:**

```powershell
cd set2/n4-server
node index.js
```

**Access the Server:**

```text
http://localhost:8000/
```

**Screenshot:**

![N4 Output](set2/n4-server/screenshots/n4_screenshots.png)

---

## N5 - REST-style API

**Description:**  
A REST-style API built with Node.js and the HTTP module. It performs CRUD operations (Create, Read, Update, Delete) on student records.

**How to Run:**

```powershell
cd set2/n5-api
node index.js
```

The server runs at `http://localhost:8001`.

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| POST | `/api/students` | Add a new student |
| GET | `/api/students/:id` | Retrieve a student by ID |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

**Example POST Body:**

```json
{
  "name": "Adrian Romeo",
  "course": "BSIT"
}
```

**Screenshots:**

![N5 Screenshot 1](set2/n5-api/screenshots/n5_screenshot1.png)

![N5 Screenshot 2](set2/n5-api/screenshots/n5_screenshot2.png)

![N5 Screenshot 3](set2/n5-api/screenshots/n5_screenshot3.png)

---

## N6 - Middleware and API Testing

**Description:**  
The N5 API extended with middleware. The logger middleware prints the date, HTTP method, and URL of each request in the terminal, and the JSON middleware sets the `Content-Type: application/json` header for all API responses. Both call `next()`.

**How to Run:**

```powershell
cd set2/n6-middleware
node index.js
```

The server runs at `http://localhost:8002`.

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| POST | `/api/students` | Add a new student |
| GET | `/api/students/:id` | Retrieve a student by ID |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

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
- File System Module
- Postman
- Visual Studio Code
- PowerShell
- Git
- GitHub

---

## Repository Organization

The repository contains my Node.js programming activities for ELEC 3. Each activity has its own folder with the source code and screenshots.

**Set 1** covers Node.js setup, modular programming, calculator operations, and file management.

**Set 2** covers basic HTTP server development, REST-style API creation, CRUD operations, and middleware implementation.

---

**ELEC 3 - Node.js | IV-BSIT C**