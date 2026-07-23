type BankUser = {
  username: string;
  password: string;
};

const getEnvValue = (name: string, fallback: string): string => {
  return process.env[name] ?? fallback;
};

export const bankUsers = {
  standard: {
    username: getEnvValue('BANK_STANDARD_USERNAME', 'standard_user'),
    password: getEnvValue('BANK_STANDARD_PASSWORD', 'bank_sauce'),
  } satisfies BankUser,
  locked: {
    username: getEnvValue('BANK_LOCKED_USERNAME', 'locked_user'),
    password: getEnvValue('BANK_LOCKED_PASSWORD', 'bank_sauce'),
  } satisfies BankUser,
  admin: {
    username: getEnvValue('BANK_ADMIN_USERNAME', 'admin_user'),
    password: getEnvValue('BANK_ADMIN_PASSWORD', 'admin_sauce'),
  } satisfies BankUser,
} as const;
