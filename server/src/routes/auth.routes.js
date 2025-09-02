import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db.js';


const router = Router();


router.post(
'/login',
body('email').isEmail(),
body('password').isString().isLength({ min: 3 }),
(req, res) => {
const errors = validationResult(req);
if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });


const { email, password } = req.body;
const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
if (!user) return res.status(401).json({ error: 'Invalid credentials' });


const ok = bcrypt.compareSync(password, user.password_hash);
if (!ok) return res.status(401).json({ error: 'Invalid credentials' });


const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
return res.json({ token, role: user.role, email: user.email });
}
);


export default router;