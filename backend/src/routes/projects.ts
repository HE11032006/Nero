import express from 'express';
import { authenticateToken } from '../middleware/auth';
import prisma from '../db';

const router = express.Router();

// Get all projects for current user
router.get('/', authenticateToken, async (req: any, res) => {
  try {
    const userProjects = await prisma.project.findMany({
      where: { userId: req.user.id },
      orderBy: { updatedAt: 'desc' }
    });
    res.json(userProjects);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create new project
router.post('/', authenticateToken, async (req: any, res) => {
  try {
    const { name, templateType } = req.body;
    
    const project = await prisma.project.create({
      data: {
        userId: req.user.id,
        name,
        templateType: templateType || 'react',
        files: {
          create: [
            { name: 'App.tsx', type: 'file', content: '// Welcome to Nexo AI\nexport default function App() {\n  return <div>Hello World</div>;\n}', language: 'typescript' },
            { name: 'styles.css', type: 'file', content: 'body { background: #000; color: #fff; }', language: 'css' }
          ]
        }
      },
      include: {
        files: true
      }
    });
    
    res.status(201).json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get specific project
router.get('/:id', authenticateToken, async (req: any, res) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id },
      include: { files: true }
    });
    
    if (!project || project.userId !== req.user.id) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// AI Generation Endpoint
router.post('/:id/generate', authenticateToken, async (req: any, res) => {
  try {
    const { prompt, provider } = req.body;
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });

    if (!user) return res.status(404).json({ error: 'User not found' });

    const apiKeys = JSON.parse(user.apiKeys);
    const apiKey = apiKeys[provider];

    if (!apiKey) {
      return res.status(400).json({ 
        error: `Missing API Key for ${provider}. Please add it in Settings.`,
        requiresKey: true 
      });
    }

    // Simulate AI work
    console.log(`[AI] Generating with ${provider} using key ${apiKey.substring(0, 5)}...`);
    
    setTimeout(async () => {
      const newFile = await prisma.file.create({
        data: {
          projectId: req.params.id,
          name: `generated_${Date.now()}.tsx`,
          content: `// Generated via Nexo AI using your ${provider} key\nexport const GeneratedComp = () => <div>Prompt: ${prompt}</div>`,
          language: 'typescript'
        }
      });

      res.json({
        success: true,
        files: [newFile]
      });
    }, 2500);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
