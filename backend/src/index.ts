import express, { Request, Response } from 'express';
import cors from 'cors';
import WantsDatabase from './database';

const app = express();
const PORT = process.env.PORT || 3001;
const db = new WantsDatabase();

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

// Get all wants
app.get('/api/wants', (req: Request, res: Response) => {
  try {
    const wants = db.getAllWants();
    res.json(wants);
  } catch (error) {
    console.error('Error fetching wants:', error);
    res.status(500).json({ error: 'Failed to fetch wants' });
  }
});

// Add a new want
app.post('/api/wants', (req: Request, res: Response) => {
  try {
    const { phrase } = req.body;

    if (!phrase || typeof phrase !== 'string' || phrase.trim().length === 0) {
      res.status(400).json({ error: 'Phrase is required and must be a non-empty string' });
      return;
    }

    const want = db.addOrUpdateWant(phrase);
    res.status(201).json(want);
  } catch (error) {
    console.error('Error adding want:', error);
    res.status(500).json({ error: 'Failed to add want' });
  }
});

// Delete a want
app.delete('/api/wants/:id', (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({ error: 'Invalid ID' });
      return;
    }

    const deleted = db.deleteWant(id);

    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Want not found' });
    }
  } catch (error) {
    console.error('Error deleting want:', error);
    res.status(500).json({ error: 'Failed to delete want' });
  }
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...');
  db.close();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nShutting down gracefully...');
  db.close();
  process.exit(0);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
