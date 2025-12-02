// jest.config.js
/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  // Usamos ts-jest como preset para que Jest entienda TypeScript nativamente
  preset: 'ts-jest',
  // Entorno de pruebas. 'node' para backend, 'jsdom' si fuera frontend.
  testEnvironment: 'node',
  
  // Dónde buscar los tests.
  // Buscamos en la carpeta 'tests', cualquier archivo que termine en .test.ts o .spec.ts
  testMatch: ['**/tests/**/*.test.ts'],

  // --- Configuración de Cobertura (Requisito de la imagen) ---
  collectCoverage: true, // Activar recolección automática
  coverageDirectory: 'coverage', // Carpeta donde se guardará el reporte
  coverageReporters: ['text', 'lcov', 'html'], // Formatos: texto en consola, lcov para CI, html para verlo en navegador
  // Qué archivos incluir en la métrica de cobertura (excluimos los tests mismos y archivos de barril)
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/index.ts', 
    '!**/node_modules/**'
  ],
  // Umbrales mínimos de calidad. Si baja de esto, el CI fallará.
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};