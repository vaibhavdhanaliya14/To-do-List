class ErrorHandler {
    static handleError(err, req, res, next) {
        console.error('Error:', err);

        // Default error response
        const statusCode = err.statusCode || 500;
        const message = err.message || 'Internal server error';

        res.status(statusCode).json({
            error: message,
            ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
        });
    }

    static handle404(req, res) {
        res.status(404).json({
            error: 'Route not found',
            path: req.url,
            method: req.method
        });
    }

    static async handleGracefulShutdown(server, todoDatabase) {
        return async () => {
            console.log('\n🛑 Shutting down server gracefully...');

            try {
                await todoDatabase.saveTodos();
                console.log('✅ Todos saved');
            } catch (error) {
                console.error('❌ Error saving todos during shutdown:', error);
            }

            server.close(() => {
                console.log('✅ Server closed successfully');
                process.exit(0);
            });
        };
    }
}

module.exports = ErrorHandler;
