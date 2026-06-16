import { spawn } from 'node:child_process';

const isWindows = process.platform === 'win32';
const npmCommand = isWindows ? 'npm.cmd' : 'npm';

const processes = [
  {
    name: 'backend',
    command: 'node',
    args: ['--watch', 'src/index.js'],
  },
  {
    name: 'frontend',
    command: npmCommand,
    args: ['--prefix', 'frontend', 'run', 'dev'],
  },
];

const running = processes.map(({ name, command, args }) => {
  const child = spawn(command, args, {
    stdio: 'inherit',
    shell: true,
  });

  child.on('exit', (code) => {
    if (code !== 0 && code !== null) {
      console.log(`\n[${name}] terminó con código ${code}. Revisá el mensaje anterior en la terminal.`);
    }
  });

  return child;
});

const stopAll = () => {
  running.forEach((child) => {
    if (!child.killed) child.kill('SIGTERM');
  });
  process.exit();
};

process.on('SIGINT', stopAll);
process.on('SIGTERM', stopAll);
