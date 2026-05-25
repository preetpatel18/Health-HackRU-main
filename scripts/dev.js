const { spawn } = require('child_process');
const net = require('net');

const isWindows = process.platform === 'win32';
const npmCommand = isWindows ? 'npm.cmd' : 'npm';

function loadEnvFile() {
  const fs = require('fs');
  const path = require('path');
  const envPath = path.join(process.cwd(), '.env');

  if (!fs.existsSync(envPath)) {
    return {};
  }

  return fs.readFileSync(envPath, 'utf8')
    .split(/\r?\n/)
    .reduce((env, line) => {
      const trimmed = line.trim();

      if (!trimmed || trimmed.startsWith('#')) {
        return env;
      }

      const separatorIndex = trimmed.indexOf('=');

      if (separatorIndex === -1) {
        return env;
      }

      const key = trimmed.slice(0, separatorIndex).trim();
      const value = trimmed.slice(separatorIndex + 1).trim().replace(/^['"]|['"]$/g, '');

      if (key && process.env[key] === undefined) {
        env[key] = value;
      }

      return env;
    }, {});
}

function canConnect(port, host) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ port, host });

    socket.once('connect', () => {
      socket.end();
      resolve(true);
    });

    socket.once('error', () => {
      resolve(false);
    });

    socket.setTimeout(250, () => {
      socket.destroy();
      resolve(false);
    });
  });
}

async function findAvailablePort(startPort) {
  const localhostInUse = await canConnect(startPort, '127.0.0.1') ||
    await canConnect(startPort, '::1');

  if (localhostInUse) {
    return findAvailablePort(startPort + 1);
  }

  return new Promise((resolve, reject) => {
    const server = net.createServer();

    server.once('error', (error) => {
      if (error.code === 'EADDRINUSE' || error.code === 'EACCES') {
        resolve(findAvailablePort(startPort + 1));
        return;
      }

      reject(error);
    });

    server.once('listening', () => {
      server.close(() => resolve(startPort));
    });

    server.listen(startPort);
  });
}

function startProcess(script, env) {
  return spawn(npmCommand, ['run', script], {
    stdio: 'inherit',
    env: { ...process.env, ...envFile, ...env },
  });
}

const children = [];
const envFile = loadEnvFile();

const stopChildren = () => {
  children.forEach((child) => {
    if (!child.killed) {
      child.kill('SIGTERM');
    }
  });
};

function watchChild(child) {
  child.on('exit', (code) => {
    if (code && code !== 0) {
      stopChildren();
      process.exit(code);
    }
  });
}

async function start() {
  const apiPort = Number(process.env.API_PORT) || await findAvailablePort(5000);
  const clientPort = Number(process.env.CLIENT_PORT) || await findAvailablePort(3000);

  console.log(`Starting API on http://localhost:${apiPort}`);
  console.log(`Starting React on http://localhost:${clientPort}`);

  children.push(
    startProcess('server', { PORT: String(apiPort) }),
    startProcess('client', {
      PORT: String(clientPort),
      REACT_APP_API_BASE_URL: `http://localhost:${apiPort}/api`,
    })
  );

  children.forEach(watchChild);
}

process.on('SIGINT', () => {
  stopChildren();
  process.exit();
});

process.on('SIGTERM', () => {
  stopChildren();
  process.exit();
});

start().catch((error) => {
  console.error(error);
  stopChildren();
  process.exit(1);
});
