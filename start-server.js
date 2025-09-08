// Alternative server starter with port detection
const http = require('http');

// Function to find an available port
function findAvailablePort(startPort = 3000) {
    return new Promise((resolve, reject) => {
        const server = http.createServer();

        server.listen(startPort, () => {
            const port = server.address().port;
            server.close(() => resolve(port));
        });

        server.on('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                findAvailablePort(startPort + 1).then(resolve).catch(reject);
            } else {
                reject(err);
            }
        });
    });
}

// Start the main server
async function startServer() {
    try {
        const port = await findAvailablePort(3000);
        console.log(`🚀 Starting server on port ${port}`);

        // Import and start the main server
        require('./server.js');
    } catch (error) {
        console.error('❌ Failed to start server:', error.message);
    }
}

startServer();

