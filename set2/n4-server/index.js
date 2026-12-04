/*
Name: VILA, KEVIN V.
Section: IV-BSIT C
Activity: N4 - Basic HTTP Server
Date: December 2026
*/

const http = require("http");

const PORT = 8000;

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>Welcome to My Home Page</h1>
            <h2>Kevin V. Vila</h2>
            <p>Section: IV-BSIT C</p>
        `);
    } else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>About Me</h1>
            <p>My name is Kevin V. Vila.</p>
            <p>I am a BSIT student learning Node.js and web development.</p>
        `);
    } else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>Contact Page</h1>
            <p>Section: IV-BSIT C</p>
        `);
    } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Page not found");
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
