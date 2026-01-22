const { randomUUID } = require('crypto');

class InMemoryUserStore {
	constructor() {
		this.usersById = new Map();
		this.usersByEmail = new Map();
		this.usersByUsername = new Map();
	}

	create({ email, username, passwordHash }) {
		const id = randomUUID();
		const user = { id, email, username, passwordHash, createdAt: new Date().toISOString() };
		this.usersById.set(id, user);
		this.usersByEmail.set(email.toLowerCase(), user);
		this.usersByUsername.set(username.toLowerCase(), user);
		return user;
	}

	findByEmail(email) {
		if (!email) return null;
		return this.usersByEmail.get(email.toLowerCase()) || null;
	}

	findByUsername(username) {
		if (!username) return null;
		return this.usersByUsername.get(username.toLowerCase()) || null;
	}

	findById(id) {
		return this.usersById.get(id) || null;
	}

	searchByUsername(query, limit = 10) {
		const q = (query || '').trim().toLowerCase();
		if (!q) return [];
		const results = [];
		for (const user of this.usersById.values()) {
			if (user.username.toLowerCase().includes(q)) {
				results.push({ id: user.id, username: user.username, email: user.email });
				if (results.length >= limit) break;
			}
		}
		return results;
	}
}

const userStore = new InMemoryUserStore();

module.exports = { userStore };


