// src/core/user-service.ts
import { ILogger } from '../shared/logger';

// Definimos la forma de un usuario
export interface User {
  id: number;
  username: string;
}

export class UserService {
  private users: User[] = [];

  // Clean Code: Inyección de dependencias en el constructor.
  // Recibimos cualquier cosa que cumpla con la interfaz ILogger.
  constructor(private readonly logger: ILogger) {}

  addUser(username: string): User {
    if (!username) {
      this.logger.error('Intento de crear usuario sin nombre');
      throw new Error('Username is required');
    }

    const newUser: User = {
      id: Date.now(),
      username,
    };

    this.users.push(newUser);
    // Aquí está el "efecto secundario" que querremos probar con un Spy
    this.logger.info(`Usuario creado: ${username} con ID ${newUser.id}`);
    
    return newUser;
  }

  getUserCount(): number {
    return this.users.length;
  }
}