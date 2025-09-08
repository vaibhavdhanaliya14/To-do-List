const express = require('express');
const router = express.Router();

class TodoRoutes {
    constructor(todoDatabase) {
        this.db = todoDatabase;
        this.setupRoutes();
    }

    setupRoutes() {
        // GET /api/todos - Get all todos
        router.get('/', (req, res) => {
            try {
                const todos = this.db.getAllTodos();
                res.json(todos);
            } catch (error) {
                res.status(500).json({ error: 'Failed to fetch todos' });
            }
        });

        // POST /api/todos - Create a new todo
        router.post('/', (req, res) => {
            try {
                const { text } = req.body;

                if (!text || text.trim() === '') {
                    return res.status(400).json({ error: 'Task text is required' });
                }

                const newTodo = this.db.addTodo({ text });
                this.db.saveTodos(); // Save to file

                res.status(201).json(newTodo);
            } catch (error) {
                res.status(500).json({ error: 'Failed to create todo' });
            }
        });

        // PUT /api/todos/:id - Update a todo
        router.put('/:id', (req, res) => {
            try {
                const id = parseInt(req.params.id);
                const { text } = req.body;

                if (text !== undefined && (!text || text.trim() === '')) {
                    return res.status(400).json({ error: 'Task text is required' });
                }

                const updatedTodo = this.db.updateTodo(id, { text });

                if (!updatedTodo) {
                    return res.status(404).json({ error: 'Todo not found' });
                }

                this.db.saveTodos(); // Save to file
                res.json(updatedTodo);
            } catch (error) {
                res.status(500).json({ error: 'Failed to update todo' });
            }
        });

        // PUT /api/todos/:id/toggle - Toggle todo completion
        router.put('/:id/toggle', (req, res) => {
            try {
                const id = parseInt(req.params.id);
                const toggledTodo = this.db.toggleTodo(id);

                if (!toggledTodo) {
                    return res.status(404).json({ error: 'Todo not found' });
                }

                this.db.saveTodos(); // Save to file
                res.json(toggledTodo);
            } catch (error) {
                res.status(500).json({ error: 'Failed to toggle todo' });
            }
        });

        // DELETE /api/todos/:id - Delete a todo
        router.delete('/:id', (req, res) => {
            try {
                const id = parseInt(req.params.id);
                const deletedTodo = this.db.deleteTodo(id);

                if (!deletedTodo) {
                    return res.status(404).json({ error: 'Todo not found' });
                }

                this.db.saveTodos(); // Save to file
                res.json({ message: 'Todo deleted successfully', todo: deletedTodo });
            } catch (error) {
                res.status(500).json({ error: 'Failed to delete todo' });
            }
        });

        // GET /api/todos/stats - Get todo statistics
        router.get('/stats', (req, res) => {
            try {
                const stats = this.db.getStats();
                res.json(stats);
            } catch (error) {
                res.status(500).json({ error: 'Failed to fetch stats' });
            }
        });
    }

    getRouter() {
        return router;
    }
}

module.exports = TodoRoutes;
