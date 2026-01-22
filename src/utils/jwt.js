const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_insecure_secret_change_me';
const JWT_TTL = process.env.JWT_TTL || '1h';

function issueJwt(payload) {
	return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_TTL });
}

function verifyJwt(token) {
	try {
		const payload = jwt.verify(token, JWT_SECRET);
		return { valid: true, payload };
	} catch (err) {
		return { valid: false, error: err && err.message ? err.message : 'invalid token' };
	}
}

module.exports = { issueJwt, verifyJwt };


