const http = require("http");
const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello! Welcome to my DevOps CI/CD project!");
});
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
// Updated by DhristiAshiqa - SE241045
// This change is only on the test branch