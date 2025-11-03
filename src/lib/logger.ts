type LogLevel = 'debug' | 'info' | 'warn' | 'error';

let enabled = true;

export function setLoggingEnabled(value: boolean) {
  enabled = value;
}

export function isLoggingEnabled() {
  return enabled;
}

function log(level: LogLevel, scope: string, message: string, ...args: unknown[]) {
  if (!enabled) return;
  const prefix = `[${scope}] ${message}`;
  switch (level) {
    case 'debug':
      console.debug(prefix, ...args);
      break;
    case 'info':
      console.info(prefix, ...args);
      break;
    case 'warn':
      console.warn(prefix, ...args);
      break;
    case 'error':
      console.error(prefix, ...args);
      break;
  }
}

export const logger = {
  /**
   * If true, logging is enabled. Can be toggled via setLoggingEnabled()
   */
  get enabled(): boolean {
    return enabled;
  },
  set enabled(value: boolean) {
    setLoggingEnabled(value);
  },

  /**
   * Log a debug message
   */
  debug: (scope: string, message: string, ...args: unknown[]) => log('debug', scope, message, ...args),

  /**
   * Log an info message
   */
  info: (scope: string, message: string, ...args: unknown[]) => log('info', scope, message, ...args),

  /**
   * Log a warning message
   */
  warn: (scope: string, message: string, ...args: unknown[]) => log('warn', scope, message, ...args),

  /**
   * Log an error message
   */
  error: (scope: string, message: string, ...args: unknown[]) => log('error', scope, message, ...args),

  /**
   * Log a general application message
   */
  log: (component: string, action: string, data?: unknown) => {
    if (enabled) {
      console.log(`[${component}] ${action}`, data ?? "");
    }
  }
};

// Optionally, toggle via environment variable at startup
try {
  // @ts-expect-error Vite may inline envs; ignore if not present
  const envFlag = import.meta?.env?.VITE_APP_ENABLE_LOGS;
  if (typeof envFlag !== 'undefined') {
    setLoggingEnabled(String(envFlag) === 'true');
  }
} catch {}
