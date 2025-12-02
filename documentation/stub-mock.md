## Stub

Un stub es básicamente una función “sustituta” que reemplaza un método real y se utiliza para controlar cómo se comporta, por ejemplo, devolviendo un valor fijo. No se enfoca tanto en verificar cómo fue llamado, sino más en simular un resultado.

## Mock

Un mock, en cambio, es como un “doble espía”: no solo reemplaza el comportamiento de una función, sino que también registra cuántas veces fue llamada, con qué argumentos, y te permite hacer aserciones sobre esas llamadas. En otras palabras, un mock es más “completo” si lo que quieres es verificar interacciones, mientras que un stub es más simple y se centra en los resultados.


## Cuando usar un  Stub o un Mock

Bueno, en general depende un poco de qué quieres lograr. Si solo necesitas simular un comportamiento predecible y no te importa tanto cuántas veces se llamó la función o con qué argumentos, un stub es tu herramienta sencilla. Es perfecto para cuando solo quieres un “falso” que devuelva algo fijo y listo.

Ahora, si necesitas asegurarte de que una función se llamó las veces correctas, con los parámetros correctos, o si quieres verificar el orden de las llamadas, ahí es donde un mock brilla. En pocas palabras, el stub te ayuda a simplificar una prueba sin meterte en tantos detalles, mientras que el mock te da esa potencia extra para verificar interacciones.



```ts 

const mockLogger = sinon.mock(logger);

// Establecer una expectativa antes
mockLogger.expects('info').once().withArgs('mensaje')

userService.addUser('Catalina')

mockLogger.verify()

```