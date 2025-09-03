const http = require('http');

const server = http.createServer((req,res) => {
//    console.log(req)
//     res.write('welcome to our home page')
//     res.end()
    if(req.url === '/') {
       return res.end('welcome to our home page');
    }
    if (req.url === '/about') {
       return res.end('here is our short history')
    }

    res.end(`<h1>Oops!</h1><p>we cant seem to find the page you are looking for</p><a href="/">back home</a>`)
 
})

server.listen(5000)

// const http = require('http');

// const server = http.createServer((req, res) => {
//     res.write('Welcome to our home page');
//     res.end();
// });

// server.listen(5000, () => {
//     console.log("Server is running at http://localhost:5000");
// });
