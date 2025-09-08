// Import required modules
const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');

// Create Express app
const app = express();
const PORT = process.env.PORT || 3002;

// Data file path
const DATA_FILE = path.join(__dirname, 'todos.json');

// Middleware setup
app.use(bodyParser.json()); // Parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(express.static('public')); // Serve static files from 'public' directory

// Initialize todos array
let todos = [];

// Load todos from file on startup
async function loadTodos() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf8');
        todos = JSON.parse(data);
        console.log(`📝 Loaded ${todos.length} todos from file`);
    } catch (error) {
        // File doesn't exist or is empty, start with empty array
        todos = [];
        console.log('📝 Starting with empty todo list');
    }
}

// Save todos to file
async function saveTodos() {
    try {
        await fs.writeFile(DATA_FILE, JSON.stringify(todos, null, 2));
        console.log('💾 Todos saved to file');
    } catch (error) {
        console.error('❌ Error saving todos:', error);
    }
}

// Routes

// GET / - Serve the main page
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>To-Do List App</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    padding: 20px;
                }
                
                .container {
                    max-width: 800px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: 20px;
                    padding: 30px;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
                    backdrop-filter: blur(10px);
                }
                
                h1 {
                    text-align: center;
                    color: #333;
                    margin-bottom: 30px;
                    font-size: 2.5rem;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
                }
                
                .input-section {
                    display: flex;
                    gap: 10px;
                    margin-bottom: 30px;
                    flex-wrap: wrap;
                }
                
                input[type="text"] {
                    flex: 1;
                    padding: 15px;
                    border: 2px solid #e1e5e9;
                    border-radius: 10px;
                    font-size: 16px;
                    transition: border-color 0.3s ease;
                    min-width: 200px;
                }
                
                input[type="text"]:focus {
                    outline: none;
                    border-color: #667eea;
                    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
                }
                
                button {
                    padding: 15px 25px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    border-radius: 10px;
                    cursor: pointer;
                    font-size: 16px;
                    font-weight: 600;
                    transition: transform 0.2s ease, box-shadow 0.2s ease;
                    min-width: 120px;
                }
                
                button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
                }
                
                button:active {
                    transform: translateY(0);
                }
                
                .todo-list {
                    margin-top: 20px;
                }
                
                .todo-item {
                    background: #f8f9fa;
                    margin: 10px 0;
                    padding: 20px;
                    border-radius: 10px;
                    border-left: 4px solid #667eea;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    transition: all 0.3s ease;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
                }
                
                .todo-item:hover {
                    transform: translateX(5px);
                    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                }
                
                .todo-item.completed {
                    opacity: 0.6;
                    text-decoration: line-through;
                    background: #e8f5e8;
                    border-left-color: #28a745;
                }
                
                .todo-content {
                    flex: 1;
                    font-size: 16px;
                    color: #333;
                }
                
                .todo-actions {
                    display: flex;
                    gap: 10px;
                }
                
                .btn-small {
                    padding: 8px 15px;
                    font-size: 14px;
                    min-width: auto;
                }
                
                .btn-complete {
                    background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                }
                
                .btn-delete {
                    background: linear-gradient(135deg, #dc3545 0%, #fd7e14 100%);
                }
                
                .btn-edit {
                    background: linear-gradient(135deg, #ffc107 0%, #fd7e14 100%);
                }
                
                .empty-state {
                    text-align: center;
                    color: #666;
                    font-style: italic;
                    padding: 40px;
                    font-size: 18px;
                }
                
                .stats {
                    display: flex;
                    justify-content: space-around;
                    margin-top: 20px;
                    padding: 20px;
                    background: #f8f9fa;
                    border-radius: 10px;
                    text-align: center;
                }
                
                .stat-item {
                    flex: 1;
                }
                
                .stat-number {
                    font-size: 2rem;
                    font-weight: bold;
                    color: #667eea;
                }
                
                .stat-label {
                    color: #666;
                    font-size: 0.9rem;
                }
                
                @media (max-width: 600px) {
                    .input-section {
                        flex-direction: column;
                    }
                    
                    .todo-item {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 15px;
                    }
                    
                    .todo-actions {
                        width: 100%;
                        justify-content: space-between;
                    }
                    
                    .stats {
                        flex-direction: column;
                        gap: 15px;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>📝 To-Do List App</h1>
                
                <div class="input-section">
                    <input type="text" id="todoInput" placeholder="Add a new task..." maxlength="200">
                    <button onclick="addTodo()">Add Task</button>
                </div>
                
                <div id="todoList" class="todo-list">
                    <div class="empty-state">No tasks yet. Add one above! 🚀</div>
                </div>
                
                <div class="stats">
                    <div class="stat-item">
                        <div class="stat-number" id="totalTasks">0</div>
                        <div class="stat-label">Total Tasks</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number" id="completedTasks">0</div>
                        <div class="stat-label">Completed</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number" id="pendingTasks">0</div>
                        <div class="stat-label">Pending</div>
                    </div>
                </div>
            </div>

            <script>
                let todos = [];
                let editingId = null;

                // Load todos on page load
                async function loadTodos() {
                    try {
                        const response = await fetch('/api/todos');
                        todos = await response.json();
                        renderTodos();
                        updateStats();
                    } catch (error) {
                        console.error('Error loading todos:', error);
                    }
                }

                // Add new todo
                async function addTodo() {
                    const input = document.getElementById('todoInput');
                    const text = input.value.trim();
                    
                    if (!text) {
                        alert('Please enter a task!');
                        return;
                    }

                    try {
                        const response = await fetch('/api/todos', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({ text })
                        });

                        if (response.ok) {
                            input.value = '';
                            loadTodos();
                        } else {
                            alert('Error adding task');
                        }
                    } catch (error) {
                        console.error('Error adding todo:', error);
                        alert('Error adding task');
                    }
                }

                // Toggle todo completion
                async function toggleTodo(id) {
                    try {
                        const response = await fetch(\`/api/todos/\${id}/toggle\`, {
                            method: 'PUT'
                        });

                        if (response.ok) {
                            loadTodos();
                        } else {
                            alert('Error updating task');
                        }
                    } catch (error) {
                        console.error('Error toggling todo:', error);
                        alert('Error updating task');
                    }
                }

                // Delete todo
                async function deleteTodo(id) {
                    if (!confirm('Are you sure you want to delete this task?')) {
                        return;
                    }

                    try {
                        const response = await fetch(\`/api/todos/\${id}\`, {
                            method: 'DELETE'
                        });

                        if (response.ok) {
                            loadTodos();
                        } else {
                            alert('Error deleting task');
                        }
                    } catch (error) {
                        console.error('Error deleting todo:', error);
                        alert('Error deleting task');
                    }
                }

                // Edit todo
                function editTodo(id) {
                    const todo = todos.find(t => t.id === id);
                    if (!todo) return;

                    const newText = prompt('Edit task:', todo.text);
                    if (newText && newText.trim() !== todo.text) {
                        updateTodo(id, newText.trim());
                    }
                }

                // Update todo
                async function updateTodo(id, text) {
                    try {
                        const response = await fetch(\`/api/todos/\${id}\`, {
                            method: 'PUT',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({ text })
                        });

                        if (response.ok) {
                            loadTodos();
                        } else {
                            alert('Error updating task');
                        }
                    } catch (error) {
                        console.error('Error updating todo:', error);
                        alert('Error updating task');
                    }
                }

                // Render todos
                function renderTodos() {
                    const todoList = document.getElementById('todoList');
                    
                    if (todos.length === 0) {
                        todoList.innerHTML = '<div class="empty-state">No tasks yet. Add one above! 🚀</div>';
                        return;
                    }

                    todoList.innerHTML = todos.map(todo => \`
                        <div class="todo-item \${todo.completed ? 'completed' : ''}">
                            <div class="todo-content">\${todo.text}</div>
                            <div class="todo-actions">
                                <button class="btn-small btn-complete" onclick="toggleTodo(\${todo.id})">
                                    \${todo.completed ? 'Undo' : 'Complete'}
                                </button>
                                <button class="btn-small btn-edit" onclick="editTodo(\${todo.id})">Edit</button>
                                <button class="btn-small btn-delete" onclick="deleteTodo(\${todo.id})">Delete</button>
                            </div>
                        </div>
                    \`).join('');
                }

                // Update statistics
                function updateStats() {
                    const total = todos.length;
                    const completed = todos.filter(t => t.completed).length;
                    const pending = total - completed;

                    document.getElementById('totalTasks').textContent = total;
                    document.getElementById('completedTasks').textContent = completed;
                    document.getElementById('pendingTasks').textContent = pending;
                }

                // Handle Enter key in input
                document.getElementById('todoInput').addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        addTodo();
                    }
                });

                // Load todos when page loads
                loadTodos();
            </script>
        </body>
        </html>
    `);
});

// API Routes

// GET /api/todos - Get all todos
app.get('/api/todos', (req, res) => {
    res.json(todos);
});

// POST /api/todos - Create a new todo
app.post('/api/todos', (req, res) => {
    const { text } = req.body;

    if (!text || text.trim() === '') {
        return res.status(400).json({ error: 'Task text is required' });
    }

    const newTodo = {
        id: Date.now(), // Simple ID generation
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString()
    };

    todos.push(newTodo);
    saveTodos(); // Save to file

    res.status(201).json(newTodo);
});

// PUT /api/todos/:id - Update a todo
app.put('/api/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { text } = req.body;

    const todoIndex = todos.findIndex(todo => todo.id === id);

    if (todoIndex === -1) {
        return res.status(404).json({ error: 'Todo not found' });
    }

    if (text !== undefined) {
        if (!text || text.trim() === '') {
            return res.status(400).json({ error: 'Task text is required' });
        }
        todos[todoIndex].text = text.trim();
        todos[todoIndex].updatedAt = new Date().toISOString();
    }

    saveTodos(); // Save to file
    res.json(todos[todoIndex]);
});

// PUT /api/todos/:id/toggle - Toggle todo completion
app.put('/api/todos/:id/toggle', (req, res) => {
    const id = parseInt(req.params.id);
    const todoIndex = todos.findIndex(todo => todo.id === id);

    if (todoIndex === -1) {
        return res.status(404).json({ error: 'Todo not found' });
    }

    todos[todoIndex].completed = !todos[todoIndex].completed;
    todos[todoIndex].updatedAt = new Date().toISOString();

    saveTodos(); // Save to file
    res.json(todos[todoIndex]);
});

// DELETE /api/todos/:id - Delete a todo
app.delete('/api/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todoIndex = todos.findIndex(todo => todo.id === id);

    if (todoIndex === -1) {
        return res.status(404).json({ error: 'Todo not found' });
    }

    const deletedTodo = todos.splice(todoIndex, 1)[0];
    saveTodos(); // Save to file

    res.json({ message: 'Todo deleted successfully', todo: deletedTodo });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Start server
async function startServer() {
    await loadTodos();

    app.listen(PORT, () => {
        console.log(`🚀 To-Do List App running at http://localhost:${PORT}`);
        console.log(`📝 API endpoints available at http://localhost:${PORT}/api/todos`);
        console.log(`🛑 Press Ctrl+C to stop the server`);
    });
}

// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n🛑 Shutting down server gracefully...');
    await saveTodos();
    console.log('✅ Todos saved, server closed');
    process.exit(0);
});

// Start the server
startServer().catch(console.error);

