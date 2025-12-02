import sinon from 'sinon';
import { UserService } from '../../src/core/user-service';
import { ILogger } from '../../src/shared/logger';
/**
 * Describe es una función que agrupa un conjunto de pruebas relacionadas.
 * En este caso, estamos agrupando todas las pruebas relacionadas con UserService.
 */
describe('UserService', () => {
  // Aquí irían las pruebas unitarias para UserService
  let userService: UserService;
  let loggerStub: ILogger;

  // BeforeEach se ejecuta antes de CADA test unitario (los test unitarios en jest lo defino con palabra "it")
  beforeEach(() => {
  // Crear un stub (un objeto falso) este objeto falso va cumplir con la interfaz Ilogger
    loggerStub = <ILogger>{
      info: sinon.stub(),
      error: sinon.stub()
    } 
  // Sinon se encarga de crear funciones falsas para 'info' y 'error' que podemos espiar

  // Inyectamos el stub de Sinon en nuestro Servicio
  // El Servicio no sabe que no es logger real
  userService = new UserService(loggerStub)
  })
  
})