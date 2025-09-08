// Import required modules
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

// Import custom modules
const TodoDatabase = require('./src/config/database');
const TodoRoutes = require('./src/routes/todoRoutes');
const TodoController = require('./src/controllers/todoController');
const ErrorHandler = require('./src/middleware/errorHandler');

class TodoApp {
    constructor() {
        this.app = express();
        this.port = process.env.PORT || 3002;
        this.todoDatabase = new TodoDatabase();
        this.todoRoutes = new TodoRoutes(this.todoDatabase);
        this.todoController = new TodoController(this.todoDatabase);

        this.setupMiddleware();
        this.setupRoutes();
        this.setupErrorHandling();
    }

    setupMiddleware() {
        // Parse JSON bodies
        this.app.use(bodyParser.json());

        // Parse URL-encoded bodies
        this.app.use(bodyParser.urlencoded({ extended: true }));

        // Serve static files from 'public' directory (if it exists)
        this.app.use(express.static('public'));

        // Request logging middleware
        this.app.use((req, res, next) => {
            console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
            next();
        });
    }

    setupRoutes() {
        // Home page route
        this.app.get('/', (req, res) => {
            this.todoController.renderHomePage(req, res);
        });

        // API routes
        this.app.use('/api/todos', this.todoRoutes.getRouter());
    }

    setupErrorHandling() {
        // 404 handler
        this.app.use(ErrorHandler.handle404);

        // Error handling middleware
        this.app.use(ErrorHandler.handleError);
    }

    async start() {
        try {
            // Load todos from file
            await this.todoDatabase.loadTodos();

            // Start the server
            this.server = this.app.listen(this.port, () => {
                console.log(`🚀 To-Do List App running at http://localhost:${this.port}`);
                console.log(`📝 API endpoints available at http://localhost:${this.port}/api/todos`);
                console.log(`🛑 Press Ctrl+C to stop the server`);
            });

            // Setup graceful shutdown
            process.on('SIGINT', await ErrorHandler.handleGracefulShutdown(this.server, this.todoDatabase));

        } catch (error) {
            console.error('❌ Failed to start server:', error);
            process.exit(1);
        }
    }
}

// Create and start the application
const todoApp = new TodoApp();
todoApp.start().catch(console.error);

module.exports = TodoApp;
