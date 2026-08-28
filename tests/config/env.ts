export function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(
      `Falta la variable de entorno ${name}. Copia .env.example a .env y completa el valor.`
    );
  }
  return value;
}

export function getLoginCredentials(): { email: string; password: string } {
  return {
    email: requiredEnv('LOGIN_EMAIL'),
    password: requiredEnv('LOGIN_PASSWORD'),
  };
}
