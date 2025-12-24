const { spawn } = require('child_process');
const axios = require('axios');

const PORT = process.env.TEST_PORT || 5001;
const BASE = `http://localhost:${PORT}`;

function waitForServer(timeoutMs = 30000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    (function ping() {
      axios.get(BASE + '/api/auth/me').then(() => resolve()).catch(() => {
        if (Date.now() - start > timeoutMs) return reject(new Error('Server start timeout'));
        setTimeout(ping, 200);
      });
    })();
  });
}

(async () => {
  console.log('Starting server (in-memory DB) on port', PORT);
  const child = spawn('node', ['server.js'], {
    env: { ...process.env, USE_INMEM_DB: 'true', PORT: String(PORT) },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  child.stdout.on('data', d => process.stdout.write(`[server] ${d}`));
  child.stderr.on('data', d => process.stderr.write(`[server-err] ${d}`));

  try {
    await waitForServer();
    console.log('Server is up — running tests');

    // Register
    const reg = await axios.post(BASE + '/api/auth/register', {
      name: 'Test User',
      email: 'test.user@example.com',
      phone: '9999999999',
      password: 'pass1234'
    }, { timeout: 5000 });
    if (!reg.data || !reg.data.token) throw new Error('Register failed: no token');
    console.log('Register OK');

    // Login
    const login = await axios.post(BASE + '/api/auth/login', { identifier: 'test.user@example.com', password: 'pass1234' }, { timeout: 5000 });
    if (!login.data || !login.data.token) throw new Error('Login failed: no token');
    console.log('Login OK');

    const token = login.data.token;

    // Me
    const me = await axios.get(BASE + '/api/auth/me', { headers: { Authorization: `Bearer ${token}` }, timeout: 5000 });
    if (!me.data || !me.data.user) throw new Error('Me failed');
    console.log('Me OK — user:', me.data.user.email || me.data.user.phone);

    console.log('All tests passed');
    child.kill();
    process.exit(0);
  } catch (err) {
    console.error('Test failed:', err.message || err);
    child.kill();
    process.exit(1);
  }
})();
