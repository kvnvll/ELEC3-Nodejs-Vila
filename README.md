# ELEC3-NodeJS-Vila

**Full Name:** Kevin V. Vila  
**Section:** IV-BSIT C  
**Course Code:** ELEC 3 - Node.js  
**Course Title:** Node.js Programming

---

## Set 1 Activities

| Activity | Description | Folder |
|---|---|---|
| N1 | Node.js Setup | `set1/n1-setup` |
| N2 | Modular Calculator | `set1/n2-calculator` |
| N3 | File Manager | `set1/n3-file-manager` |

## Set 2 Activities

| Activity | Description | Folder |
|---|---|---|
| N4 | Basic HTTP Server | `set2/n4-server` |
| N5 | REST API and CRUD Operations | `set2/n5-api` |
| N6 | Middleware Implementation | `set2/n6-middleware` |

---

## N1 - Node.js Setup

**Description:**  
This activity demonstrates how to set up and run a basic Node.js project using npm. It also displays the student's personal information and course details in the terminal.

**How to Run:**

```powershell
cd set1/n1-setup
npm start
```

**Example Output:**

```text
Node.js Project Successfully Started!
Name: VILA, KEVIN V.
Section: IV-BSIT C
ELEC 3 - Node.js Programming
```

**Screenshot:**

![N1 Output](set1/n1-setup/screenshots/screenshot_n1.png)

---

## N2 - Modular Calculator

**Description:**  
This activity demonstrates modular programming in Node.js by separating calculator operations, formatting, and the main program into different JavaScript files.

**How to Run:**

```powershell
cd set1/n2-calculator
node index.js add 12 8
```

**Example Output:**

```text
12 + 8 = 20
```

**Other Examples:**

```powershell
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 8
```

**Screenshot:**

![N2 Output](set1/n2-calculator/screenshots/screenshot_n2.png)

---

## N3 - File Manager

**Description:**  
This activity demonstrates file management operations using Node.js. It allows users to create, read, update, list, and delete text files through the command line.

**How to Run:**

```powershell
cd set1/n3-file-manager
```

**Examples:**

**1. Create a file:**

```powershell
node index.js create test.txt This is my N3 test file
```

**2. Read a file:**

```powershell
node index.js read test.txt
```

**3. Update a file:**

```powershell
node index.js update test.txt This is the updated version
```

**4. List all files:**

```powershell
node index.js list
```

**5. Delete a file:**

```powershell
node index.js delete test.txt
```

**Screenshot:**

![N3 Output](set1/n3-file-manager/Screenshots/screenshot_n3.png)

---

## N4 - Basic HTTP Server

**Description:**  
This activity demonstrates how to create a basic HTTP server using Node.js. The server listens on port 8000 and displays a simple HTML home page containing the student's information.

**How to Run:**

```powershell
cd set2/n4-server
node index.js
```

**Test URL:**

```text
http://localhost:8000/
```

**Screenshot:**

![N4 Output](set2/n4-server/screenshots/n4_screenshots.png)

---

## N5 - REST API and CRUD Operations

**Description:**  
This activity demonstrates how to build a REST-style API using Node.js. It performs Create, Read, Update, and Delete (CRUD) operations on student records using HTTP requests.

**How to Run:**

```powershell
cd set2/n5-api
node index.js
```

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| POST | `/api/students` | Add a student |
| GET | `/api/students/:id` | Retrieve a student by ID |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

**Example POST Body:**

```json
{
  "name": "Kevin Vila",
  "course": "BSIT"
}
```

**Screenshots:**

![N5 Screenshot 1](set2/n5-api/screenshots/n5_screenshot1.png)

![N5 Screenshot 2](set2/n5-api/screenshots/n5_screenshot2.png)

![N5 Screenshot 3](set2/n5-api/screenshots/n5_screenshot3.png)

---

## N6 - Middleware Implementation

**Description:**  
This activity demonstrates middleware implementation in Node.js. It uses logger middleware and JSON middleware to process incoming requests before passing them to the appropriate API routes.

**How to Run:**

```powershell
cd set2/n6-middleware
node index.js
```

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| POST | `/api/students` | Add a student |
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

The repository contains my Node.js programming activities and exercises for ELEC 3. Each activity is organized into its own folder with the corresponding source code and screenshots.

**Set 1** covers Node.js setup, modular programming, calculator operations, and file management.

**Set 2** covers basic HTTP server development, REST-style API creation, CRUD operations, and middleware implementation.

---

**ELEC 3 - Node.js Programming | IV-BSIT C**