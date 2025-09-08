const fs = require('fs').promises;
const path = require('path');

class TodoController {
    constructor(todoDatabase) {
        this.db = todoDatabase;
    }

    async renderHomePage(req, res) {
        try {
            const templatePath = path.join(__dirname, '..', 'views', 'template.html');
            const template = await fs.readFile(templatePath, 'utf8');
            res.send(template);
        } catch (error) {
            console.error('Error loading template:', error);
            res.status(500).send('Error loading page');
        }
    }

    async getStats(req, res) {
        try {
            const stats = this.db.getStats();
            res.json(stats);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch statistics' });
        }
    }
}

module.exports = TodoController;
