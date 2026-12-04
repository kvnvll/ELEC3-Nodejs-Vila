/*
Name: VILA, KEVIN V.
Section: IV-BSIT C
Activity: N6 - Middleware and API Testing
Date: December 2026
*/

const http = require("http");

const PORT = 8002;

let students = [
    { id: 1, name: "Kevin Vila", course: "BSIT" },
    { id: 2, name: "Aaron Legayo", course: "BSIT" },
    { id: 3, name: "James Cabaluna", course: "BSIT" }
];

const middlewares = [];

function use(middleware) {
    middlewares.push(middleware);
}

function loggerMiddleware(req, res, next) {
    console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.url}`);
    next();
}

function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");
    next();
}

function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode);
    res.end(JSON.stringify(data));
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            try {
                resolve(JSON.parse(body || "{}"));
            } catch (error) {
                reject(error);
            }
        });
        req.on("error", reject);
    });
}

function runMiddleware(req, res, routeHandler) {
    let index = 0;

    function next() {
        if (index < middlewares.length) {
            const middleware = middlewares[index++];
            middleware(req, res, next);
        } else {
            routeHandler(req, res);
        }
    }

    next();
}

async function routes(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;
    const method = req.method;

    if (pathname === "/api/students" && method === "GET") {
        return sendJSON(res, 200, students);
    }

    if (pathname === "/api/students" && method === "POST") {
        try {
            const data = await readBody(req);
            if (!data.name || !data.course) {
                return sendJSON(res, 400, { message: "Name and course are required." });
            }
            const newStudent = {
                id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
                name: data.name,
                course: data.course
            };
            students.push(newStudent);
            return sendJSON(res, 201, newStudent);
        } catch {
            return sendJSON(res, 400, { message: "Invalid JSON body." });
        }
    }

    const match = pathname.match(/^\/api\/students\/(\d+)$/);
    if (match) {
        const id = Number(match[1]);
        const studentIndex = students.findIndex(student => student.id === id);

        if (studentIndex === -1) {
            return sendJSON(res, 404, { message: "Student not found." });
        }

        if (method === "GET") {
            return sendJSON(res, 200, students[studentIndex]);
        }

        if (method === "PUT") {
            try {
                const data = await readBody(req);
                if (!data.name || !data.course) {
                    return sendJSON(res, 400, { message: "Name and course are required." });
                }
                students[studentIndex] = {
                    ...students[studentIndex],
                    name: data.name,
                    course: data.course
                };
                return sendJSON(res, 200, students[studentIndex]);
            } catch {
                return sendJSON(res, 400, { message: "Invalid JSON body." });
            }
        }

        if (method === "DELETE") {
            const deletedStudent = students.splice(studentIndex, 1)[0];
            return sendJSON(res, 200, {
                message: "Student deleted successfully.",
                student: deletedStudent
            });
        }
    }

    return sendJSON(res, 404, { message: "Endpoint not found." });
}

use(loggerMiddleware);
use(jsonMiddleware);

const server = http.createServer((req, res) => {
    runMiddleware(req, res, routes);
});

server.listen(PORT, () => {
    console.log(`Middleware API running at http://localhost:${PORT}`);
});
