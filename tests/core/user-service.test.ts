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

  // TearDown - Se ejecuta despues de cada test
  afterEach(() => {
    sinon.restore();
  }) 

  /**
   * ===================================
   * TEST : 1 Caso exitoso (happy path)
   * ===================================
   */

  it('debería crear un usuario correctamente y generar el log la acción', () => {
    // Patron AAA (Arrange-Act-Assert)

    // --- ARRANGE (Preparación)
    const username = 'Sofia';

    // -- ACT(Ejecución/Acción)
    // Ejecutamos el codigo que deseamos probar
    const user = userService.addUser(username);

    // -- ASSERT (Verificación/Afirmación)

    expect(user.username).toBe(username);
    expect(user.id).toBeDefined();

    // Verificamos que el metodo info fue llamado EXACTAMENTE UNA VEZ
    expect((loggerStub.info as sinon.SinonStub).calledOnce).toBe(true);
  })
  
})