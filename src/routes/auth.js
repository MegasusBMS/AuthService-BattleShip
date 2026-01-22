const { Router } = require('express');
const bcrypt = require('bcryptjs');
const { issueJwt, verifyJwt } = require('../utils/jwt');
const { userStore } = require('../store/userStore');

const router = Router();

// GET /auth/users/search?query=AB&limit=10
router.get('/users/search', (req, res) => {
	const query = (req.query.query || '').toString();
	const limit = Math.max(1, Math.min(50, parseInt(req.query.limit, 10) || 10));
	const results = userStore.searchByUsername(query, limit);
	return res.json({ users: results });
});

// POST /auth/signup
// Body: { email, username, password }
router.post('/signup', async (req, res) => {
	const { email, username, password } = req.body || {};
	if (!email || !username || !password) {
		return res.status(400).json({ error: 'email, username, password sunt obligatorii' });
	}

	const existingByEmail = userStore.findByEmail(email);
	if (existingByEmail) {
		return res.status(409).json({ error: 'Email deja folosit' });
	}

	const existingByUsername = userStore.findByUsername(username);
	if (existingByUsername) {
		return res.status(409).json({ error: 'Username deja folosit' });
	}

	const passwordHash = await bcrypt.hash(password, 10);
	const newUser = userStore.create({ email, username, passwordHash });
	const token = issueJwt({ sub: newUser.id, username: newUser.username });
	return res.status(201).json({ token, user: { id: newUser.id, email: newUser.email, username: newUser.username } });
});

// POST /auth/login
// Body: { username, password }
router.post('/login', async (req, res) => {
	const { username, password } = req.body || {};
	if (!username || !password) {
		return res.status(400).json({ error: 'username si password sunt obligatorii' });
	}

	const user = userStore.findByUsername(username);
	if (!user) {
		return res.status(401).json({ error: 'Credentiale invalide' });
	}

	const isValid = await bcrypt.compare(password, user.passwordHash);
	if (!isValid) {
		return res.status(401).json({ error: 'Credentiale invalide' });
	}

	const token = issueJwt({ sub: user.id, username: user.username });
	return res.json({ token, user: { id: user.id, email: user.email, username: user.username } });
});

// POST /auth/introspect
// Body: { token }
router.post('/introspect', (req, res) => {
	const { token } = req.body || {};
	if (!token) {
		const response = { active: false, error: 'token lipseste' };
		console.log('Introspect response:', JSON.stringify(response, null, 2));
		return res.status(400).json(response);
	}

	const result = verifyJwt(token);
	let response;
	if (!result.valid) {
		response = { active: false, error: result.error };
	} else {
		response = { active: true, payload: result.payload };
	}
	
	console.log('Introspect response:', JSON.stringify(response, null, 2));
	return res.json(response);
});

module.exports = router;


