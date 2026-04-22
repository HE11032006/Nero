import express from 'express';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Mock database for projects
const projects: any[] = [];

// Get all projects for current user
router.get('/', authenticateToken, (req: any, res) => {
  const userProjects = projects.filter(p => p.userId === req.user.id);
  res.json(userProjects);
});

// Create new project
router.post('/', authenticateToken, (req: any, res) => {
  const { name, templateType } = req.body;
  
  const project = {
    id: Date.now().toString(),
    userId: req.user.id,
    name,
    templateType: templateType || 'react',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  projects.push(project);
  res.status(201).json(project);
});

// Get specific project
router.get('/:id', authenticateToken, (req: any, res) => {
  const project = projects.find(p => p.id === req.params.id && p.userId === req.user.id);
  
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  
  res.json(project);
});

export default router;
