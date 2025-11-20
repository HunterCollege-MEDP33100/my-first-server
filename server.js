const http = require('http');
const fs = require('fs');

const server = http.createServer(function (request, response) {
    // Return the index.html if somebody hits localhost:3000 or /index.html
    if (request.url === '/' || request.url === '/index.html') {
        // Use fs to read our file system and serve index.html
        fs.readFile('index.html', function (error, data) {
            if (error) {
                response.writeHead(500);
                response.end('Something went wrong on our end.');
            } else {
                response.writeHead(200, { 'Content-Type': 'text/html' });
                response.end(data);
            }
        });
    }
});

server.listen(3000, function () {
    console.log('Server is running at localhost:3000');
});
