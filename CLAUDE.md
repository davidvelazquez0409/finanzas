# Finanzas

App web de gastos e ingresos en pesos argentinos (`index.html`, sin compilación). Se publica sola con GitHub Pages desde `main`.

## Decisiones del dueño
- No publicar (pasar a `main`) sin su aprobación explícita.
- Va a haber solo dos cuentas administradoras: las de los dos dueños. Ninguna otra puede serlo.
  - El permiso se tiene que controlar en Firebase (reglas o custom claims, por UID), nunca solo en `index.html`.
  - No escribir en este repositorio sus nombres, emails ni UID: es público.
  - Tienen acceso a todo y pueden hacer todos los cambios. Excepción: no ven los movimientos de otros usuarios. Las reglas de Firestore tienen que seguir impidiéndolo.
  - Un administrador es un documento `admins/UID`, que se crea a mano desde Firebase, con el email confirmado. El panel se abre desde "Tu cuenta"; `#admin` muestra el código (UID) de quien todavía no lo es.
  - Estado: el panel funciona y el primer administrador está activo. Falta el segundo documento.

## Datos
- `firestore.rules` se despliega a mano desde Firebase. Un campo o una colección nuevos no funcionan hasta que se desplieguen las reglas.
- Por eso el cierre de cada tarjeta y los nombres cambiados se guardan como movimientos con fecha `9999-12-31`, que ningún total suma.

## Versión paga
- Está hecha pero apagada. La prende un administrador desde el panel ("Cobro"), que guarda `ajustes/venta`. Apagada, o si no se puede leer, todo es gratis.
- Se cobra con un link de suscripción de Mercado Pago, y un administrador activa a cada usuario a mano (`planes/UID`, con vencimiento en `hasta`). No hay servidor.
- Nunca se bloquea ni se borra lo ya cargado; solo se limita agregar cosas nuevas de la versión paga.
- Antes de prenderla hay que desplegar las reglas nuevas. `terminos.html` y los botones de arrepentimiento y baja son parte del cobro: no sacarlos.

## Idiomas y moneda
- Los textos se escriben en español en `index.html` y se traducen al mostrarse, con `idiomas.js` (español|inglés|portugués). Todo texto nuevo o cambiado necesita su línea ahí, o queda en español.
- Lo que escribe el usuario va en `<bdi>` para que no se traduzca. Los rubros se guardan siempre en español.
- El idioma es de cada celular (`localStorage.idioma`). La moneda es de toda la cuenta: movimiento `moneda` con fecha `9999-12-31`. Cambiarla no convierte montos.
- El precio de la versión paga siempre está en pesos argentinos, porque se cobra con Mercado Pago.
