import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { authenticateToken } from '../middleware/auth';
import { users } from '../db';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-for-dev';

router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      id: Date.now().toString(),
      email,
      name,
      password: hashedPassword,
      apiKeys: {
        openai: '',
        anthropic: '',
        gemini: ''
      }
    };
    
    users.push(user);
    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: { 
        id: user.id, 
        email: user.email, 
        name: user.name,
        apiKeys: user.apiKeys 
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/me', authenticateToken, (req: any, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  
  res.json({ 
    user: { 
      id: user.id, 
      email: user.email, 
      name: user.name,
      apiKeys: user.apiKeys 
    } 
  });
});

// Update API Keys
router.patch('/profile', authenticateToken, async (req: any, res) => {
  try {
    const { name, apiKeys } = req.body;
    const userIndex = users.findIndex(u => u.id === req.user.id);
    
    if (userIndex === -1) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (name) users[userIndex].name = name;
    if (apiKeys) {
      users[userIndex].apiKeys = {
        ...users[userIndex].apiKeys,
        ...apiKeys
      };
    }

    res.json({ 
      message: 'Profile updated', 
      user: { 
        id: users[userIndex].id, 
        name: users[userIndex].name,
        apiKeys: users[userIndex].apiKeys 
      } 
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
