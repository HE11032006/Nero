import express from 'express';
import { authenticateToken } from '../middleware/auth';
import { projects, users } from '../db';

const router = express.Router();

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
    files: [
      { id: '1', name: 'App.tsx', type: 'file', content: '// Welcome to Libra AI\nexport default function App() {\n  return <div>Hello World</div>;\n}', language: 'typescript' },
      { id: '2', name: 'styles.css', type: 'file', content: 'body { background: #000; color: #fff; }', language: 'css' }
    ]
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

// AI Generation Endpoint (Improved Mock with Key Check)
router.post('/:id/generate', authenticateToken, async (req: any, res) => {
  const { prompt, provider } = req.body;
  const user = users.find(u => u.id === req.user.id);

  if (!user) return res.status(404).json({ error: 'User not found' });

  const apiKey = user.apiKeys?.[provider];

  if (!apiKey) {
    return res.status(400).json({ 
      error: `Missing API Key for ${provider}. Please add it in Settings.`,
      requiresKey: true 
    });
  }

  // Simulate AI work using the key
  console.log(`[AI] Generating with ${provider} using key ${apiKey.substring(0, 5)}...`);
  
  setTimeout(() => {
    res.json({
      success: true,
      files: [
        { name: `generated_${Date.now()}.tsx`, content: `// Generated via Libra AI using your ${provider} key\nexport const GeneratedComp = () => <div>Prompt: ${prompt}</div>` }
      ]
    });
  }, 2500);
});

export default router;
