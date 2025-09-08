// Import the built-in HTTP module
const http = require('http');

// Define the port number for our server
const PORT = process.env.PORT || 3001;

// Create the HTTP server
// The createServer method takes a callback function that handles each request
const server = http.createServer((req, res) => {
    // Log the request details to the console
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);

    // Set the response headers
    // Content-Type tells the browser what type of content we're sending
    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    // Set the HTTP status code (200 means OK)
    res.statusCode = 200;

    // Write the response body
    res.write(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Hello World Server</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                }
                .container {
                    text-align: center;
                    padding: 2rem;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                    backdrop-filter: blur(10px);
                }
                h1 {
                    font-size: 3rem;
                    margin-bottom: 1rem;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                }
                p {
                    font-size: 1.2rem;
                    margin-bottom: 0.5rem;
                }
                .info {
                    font-size: 0.9rem;
                    opacity: 0.8;
                    margin-top: 2rem;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🌍 Hello World!</h1>
                <p>Welcome to your Node.js web server!</p>
                <p>Server is running on port ${PORT}</p>
                <div class="info">
                    <p>Request Method: ${req.method}</p>
                    <p>Request URL: ${req.url}</p>
                    <p>Server Time: ${new Date().toLocaleString()}</p>
                </div>
            </div>
        </body>
        </html>
    `);

    // End the response
    res.end();
});

// Start the server and listen on the specified port
server.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
    console.log(`📝 Press Ctrl+C to stop the server`);
    console.log(`🔗 Open your browser and visit: http://localhost:${PORT}`);
});

// Handle server errors
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use. Please try a different port.`);
    } else {
        console.error('❌ Server error:', err);
    }
});

// Graceful shutdown handling
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server gracefully...');
    server.close(() => {
        console.log('✅ Server closed successfully');
        process.exit(0);
    });
});
