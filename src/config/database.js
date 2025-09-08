const fs = require('fs').promises;
const path = require('path');

class TodoDatabase {
    constructor(dataFile = 'todos.json') {
        this.dataFile = path.join(__dirname, '..', '..', dataFile);
        this.todos = [];
    }

    async loadTodos() {
        try {
            const data = await fs.readFile(this.dataFile, 'utf8');
            this.todos = JSON.parse(data);
            console.log(`📝 Loaded ${this.todos.length} todos from file`);
            return this.todos;
        } catch (error) {
            this.todos = [];
            console.log('📝 Starting with empty todo list');
            return this.todos;
        }
    }

    async saveTodos() {
        try {
            await fs.writeFile(this.dataFile, JSON.stringify(this.todos, null, 2));
            console.log('💾 Todos saved to file');
            return true;
        } catch (error) {
            console.error('❌ Error saving todos:', error);
            throw error;
        }
    }

    getAllTodos() {
        return this.todos;
    }

    getTodoById(id) {
        return this.todos.find(todo => todo.id === id);
    }

    addTodo(todoData) {
        const newTodo = {
            id: Date.now(),
            text: todoData.text.trim(),
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.push(newTodo);
        return newTodo;
    }

    updateTodo(id, updateData) {
        const todoIndex = this.todos.findIndex(todo => todo.id === id);

        if (todoIndex === -1) {
            return null;
        }

        const todo = this.todos[todoIndex];

        if (updateData.text !== undefined) {
            todo.text = updateData.text.trim();
        }

        if (updateData.completed !== undefined) {
            todo.completed = updateData.completed;
        }

        todo.updatedAt = new Date().toISOString();

        return todo;
    }

    toggleTodo(id) {
        const todo = this.getTodoById(id);
        if (!todo) return null;

        todo.completed = !todo.completed;
        todo.updatedAt = new Date().toISOString();

        return todo;
    }

    deleteTodo(id) {
        const todoIndex = this.todos.findIndex(todo => todo.id === id);

        if (todoIndex === -1) {
            return null;
        }

        return this.todos.splice(todoIndex, 1)[0];
    }

    getStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(todo => todo.completed).length;
        const pending = total - completed;

        return { total, completed, pending };
    }
}

module.exports = TodoDatabase;
