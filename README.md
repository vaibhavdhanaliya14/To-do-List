# To-Do List App

A comprehensive To-Do List application built with Express.js that demonstrates modern web development concepts including CRUD operations, JSON data storage, and RESTful API design.

## 🎯 Learning Objectives

This project helps you understand:
- **Express.js Framework**: Modern web framework for Node.js
- **RESTful API Design**: Creating clean, predictable API endpoints
- **CRUD Operations**: Create, Read, Update, Delete functionality
- **JSON Data Storage**: File-based persistence with JSON format
- **Body-Parser Middleware**: Handling form data and JSON requests
- **Frontend Integration**: Building interactive web interfaces
- **Error Handling**: Proper error management and user feedback

## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Application**
   ```bash
   npm start
   # or
   node app.js
   ```

3. **Access the App**
   - **Web Interface**: http://localhost:3002
   - **API Endpoints**: http://localhost:3002/api/todos
   - **Hello World Server**: http://localhost:3001 (run `npm run hello`)

## 🎨 Features

- ✅ **Add Tasks**: Create new todo items with validation
- ✅ **Mark Complete**: Toggle task completion status
- ✅ **Edit Tasks**: Update existing task text
- ✅ **Delete Tasks**: Remove tasks with confirmation
- ✅ **Real-time Stats**: Live count of total, completed, and pending tasks
- ✅ **Persistent Storage**: Data saved to JSON file automatically
- ✅ **Responsive Design**: Works on desktop and mobile devices
- ✅ **Modern UI**: Beautiful gradient design with smooth animations

## 📁 Project Structure

```
project/
├── package.json        # Project configuration and dependencies
├── app.js             # Main Express.js application
├── server.js          # Hello World server (basic Node.js)
├── start-server.js    # Alternative server starter with port detection
├── todos.json         # JSON data storage (created automatically)
└── README.md          # This documentation
```

## 🔧 Key Concepts Explained

### 1. Express.js Framework
```javascript
const express = require('express');
const app = express();
```
- **Express.js**: Fast, unopinionated web framework for Node.js
- **Middleware**: Functions that execute during request/response cycle
- **Routing**: Define how app responds to client requests at different URLs

### 2. Body-Parser Middleware
```javascript
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
```
- **JSON Parsing**: Automatically parse JSON request bodies
- **URL-encoded**: Parse form data from HTML forms
- **Middleware Stack**: Process requests before they reach route handlers

### 3. RESTful API Design
```javascript
GET    /api/todos        // Get all todos
POST   /api/todos        // Create new todo
PUT    /api/todos/:id    // Update specific todo
DELETE /api/todos/:id    // Delete specific todo
```
- **REST**: Representational State Transfer architectural style
- **HTTP Methods**: Use appropriate methods for different operations
- **Resource-based URLs**: Clear, predictable endpoint structure

### 4. CRUD Operations

#### Create (POST)
```javascript
app.post('/api/todos', (req, res) => {
    const { text } = req.body;
    const newTodo = { id: Date.now(), text, completed: false };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});
```

#### Read (GET)
```javascript
app.get('/api/todos', (req, res) => {
    res.json(todos);
});
```

#### Update (PUT)
```javascript
app.put('/api/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todoIndex = todos.findIndex(todo => todo.id === id);
    // Update logic...
});
```

#### Delete (DELETE)
```javascript
app.delete('/api/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todoIndex = todos.findIndex(todo => todo.id === id);
    todos.splice(todoIndex, 1);
    res.json({ message: 'Todo deleted' });
});
```

### 5. JSON Data Storage
```javascript
// Load data from file
const data = await fs.readFile(DATA_FILE, 'utf8');
todos = JSON.parse(data);

// Save data to file
await fs.writeFile(DATA_FILE, JSON.stringify(todos, null, 2));
```
- **File Persistence**: Data survives server restarts
- **JSON Format**: Human-readable data storage
- **Async Operations**: Non-blocking file I/O operations

## 📚 API Documentation

### Endpoints

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/api/todos` | Get all todos | - | Array of todos |
| POST | `/api/todos` | Create new todo | `{text: string}` | Created todo |
| PUT | `/api/todos/:id` | Update todo text | `{text: string}` | Updated todo |
| PUT | `/api/todos/:id/toggle` | Toggle completion | - | Updated todo |
| DELETE | `/api/todos/:id` | Delete todo | - | Deletion message |

### Example API Calls

#### Get All Todos
```bash
curl http://localhost:3002/api/todos
```

#### Create New Todo
```bash
curl -X POST http://localhost:3002/api/todos \
  -H "Content-Type: application/json" \
  -d '{"text":"Learn Express.js"}'
```

#### Update Todo
```bash
curl -X PUT http://localhost:3002/api/todos/1234567890 \
  -H "Content-Type: application/json" \
  -d '{"text":"Learn Express.js and Node.js"}'
```

#### Toggle Todo Completion
```bash
curl -X PUT http://localhost:3002/api/todos/1234567890/toggle
```

#### Delete Todo
```bash
curl -X DELETE http://localhost:3002/api/todos/1234567890
```

## 🧪 Testing Your Application

### 1. Web Interface Testing
1. **Start the server**: `npm start`
2. **Open browser**: Visit `http://localhost:3002`
3. **Add tasks**: Type and press Enter or click "Add Task"
4. **Test features**: Complete, edit, and delete tasks
5. **Check stats**: Verify the statistics update correctly

### 2. API Testing
```bash
# Test all CRUD operations
npm start

# In another terminal:
# Get all todos
curl http://localhost:3002/api/todos

# Add a todo
curl -X POST http://localhost:3002/api/todos \
  -H "Content-Type: application/json" \
  -d '{"text":"Test API"}'

# Update the todo (replace ID with actual ID)
curl -X PUT http://localhost:3002/api/todos/REPLACE_WITH_ID \
  -H "Content-Type: application/json" \
  -d '{"text":"Updated test API"}'

# Toggle completion
curl -X PUT http://localhost:3002/api/todos/REPLACE_WITH_ID/toggle

# Delete the todo
curl -X DELETE http://localhost:3002/api/todos/REPLACE_WITH_ID
```

## 🛠️ Available Scripts

```bash
# Start the To-Do List App
npm start
# or
node app.js

# Start Hello World server
npm run hello
# or
node server.js

# Development mode with auto-restart
npm run dev
```

## 🔍 Understanding the Code

### Express.js Setup
```javascript
const express = require('express');
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
```

### Route Handlers
```javascript
app.get('/api/todos', (req, res) => {
    res.json(todos);
});

app.post('/api/todos', (req, res) => {
    const { text } = req.body;
    // Create new todo logic
});
```

### Middleware Usage
```javascript
// Parse JSON bodies
app.use(bodyParser.json());

// Parse URL-encoded bodies
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files
app.use(express.static('public'));
```

### Error Handling
```javascript
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});
```

## 🚨 Common Issues

### Port Already in Use
```
Error: listen EADDRINUSE :::3002
```
**Solution**: Change the PORT variable in `app.js` or stop the process using port 3002

### Dependencies Not Found
```
Error: Cannot find module 'express'
```
**Solution**: Run `npm install` to install all dependencies

### Data Not Persisting
- Check if `todos.json` file is being created
- Ensure the app has write permissions in the directory
- Check console for file operation errors

## 🔄 Next Steps

Once you understand this To-Do List app, you can explore:
- **Database Integration**: Replace JSON file with MongoDB or PostgreSQL
- **User Authentication**: Add user accounts and sessions
- **Real-time Updates**: Use WebSockets for live collaboration
- **Advanced UI**: Implement drag-and-drop, filters, and sorting
- **API Security**: Add authentication tokens and rate limiting
- **Testing**: Write unit and integration tests
- **Deployment**: Deploy to cloud platforms like Heroku or AWS

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [REST API Design Guide](https://restfulapi.net/)
- [JSON.org](https://www.json.org/)
- [MDN Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)

---

**Happy Coding! 🎉**
