const http = require('http');
const fs = require('fs'); // <-- add this

const server = http.createServer((req, res) => {
    fs.readFile('index.html', (err, data) => { // read the HTML file
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Error loading HTML file');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data); // send HTML content to the user
        }
    });
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});

