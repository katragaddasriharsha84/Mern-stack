const http = require('http');


const data = {
  id: 101,
  name: "raghuram",
  role: "Full Stack Developer",
  status: "Active"
};


const server = http.createServer((req, res) => {
 
  res.writeHead(200, {
    'Content-Type': 'application/json', 
    'Access-Control-Allow-Origin': '*'  
  });

  
  res.end(JSON.stringify(data));
});


const PORT = 3001;
server.listen(PORT, () => {
  console.log(`HTTP Server running at http://localhost:${PORT}`);
});