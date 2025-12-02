// src/shared/logger.ts

// Definimos una interfaz. Esto es crucial para la inversión de dependencias.
// El UserService no dependerá de una clase concreta, sino de esta abstracción.
export interface ILogger {
  info(message: string): void;
  error(message: string): void;
}

// Una implementación básica que usa la consola.
export class ConsoleLogger implements ILogger {
  info(message: string): void {
    console.log(`[INFO]: ${message}`);
  }

  error(message: string): void {
    console.error(`[ERROR]: ${message}`);
  }
}