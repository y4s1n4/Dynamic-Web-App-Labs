var http = require("http"); 
const port = 8000; 

const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sample HTML Page</title>
</head>
<body>
    <h1>Welcome to the Sample HTML Page</h1>
    <p>This is a simple HTML page served by a Node.js server.</p>
    <p>Created by Yasin Ahmed 33796185</p>
</body>
</html>
`;

http.createServer(function(req, res) { 
    console.log(req);
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(htmlContent);
}).listen(port, function() { 
    console.log(`Node server is running on port ${port}...`); 
});