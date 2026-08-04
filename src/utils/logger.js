function write(level, message, error) {
  const timestamp = new Date().toISOString();
  const details = error instanceof Error ? error.message : error;
  const output = `[${timestamp}] [${level}] ${message}`;

  if (level === 'ERROR') {
    console.error(output, details ?? '');
    return;
  }

  console.log(output);
}

export const logger = {
  info(message) {
    write('INFO', message);
  },
  error(message, error) {
    write('ERROR', message, error);
  },
};
