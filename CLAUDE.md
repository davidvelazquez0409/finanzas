# Finanzas

App web de gastos e ingresos en pesos argentinos (`index.html`, sin compilación). Se publica sola con GitHub Pages desde `main`.

## Decisiones del dueño
- No publicar (pasar a `main`) sin su aprobación explícita.
- Va a haber solo dos cuentas administradoras: las de los dos dueños. Ninguna otra puede serlo.
  - El permiso se tiene que controlar en Firebase (reglas o custom claims, por UID), nunca solo en `index.html`.
  - No escribir en este repositorio sus nombres, emails ni UID: es público.
  - Tienen acceso a todo y pueden hacer todos los cambios. Excepción: no ven los movimientos de otros usuarios. Las reglas de Firestore tienen que seguir impidiéndolo.
  - Un administrador es un documento `admins/UID`, que se crea a mano desde Firebase, con el email confirmado. El panel se abre desde "Tu cuenta"; `#admin` muestra el código (UID) de quien todavía no lo es.
  - Estado: el panel está hecho. Falta desplegar las reglas nuevas y crear los dos documentos.

## Datos
- `firestore.rules` se despliega a mano desde Firebase. Un campo o una colección nuevos no funcionan hasta que se desplieguen las reglas.
- Por eso el cierre de cada tarjeta y los nombres cambiados se guardan como movimientos con fecha `9999-12-31`, que ningún total suma.
