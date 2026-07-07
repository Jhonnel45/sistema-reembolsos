# Centro de Reembolsos y Devoluciones (Cliente)

Portal **orientado 100% al cliente final** para solicitar reembolsos/devoluciones,
ver el estado de sus solicitudes y cancelarlas mientras sea posible. No incluye
panel de administrador/backoffice a propósito.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`. Los datos se guardan en `localStorage` del navegador
(no requiere backend para la demo).

## Arquitectura por capas

```
src/
  domain/        → Entidades y reglas de negocio puras (sin React, sin fetch)
  data/          → Repositorios (acceso a datos), intercambiables
  services/      → Lógica de aplicación (Facade) + notificaciones (Observer)
  context/       → Composition root: aquí se "conectan" las piezas (DIP)
  hooks/         → Interfaces delgadas hacia la UI (ISP)
  components/    → Solo presentación, sin lógica de negocio
  utils/         → Validación y formateo, aislados y reutilizables
```

## Principios SOLID aplicados

| Principio | Dónde | Cómo |
|---|---|---|
| **S**ingle Responsibility | Cada archivo | `validators.js` solo valida, `formatters.js` solo formatea, `RefundCard.jsx` solo pinta una tarjeta, `RefundService` solo orquesta negocio |
| **O**pen/Closed | `domain/strategies/` | Para agregar un motivo de devolución nuevo, se crea una clase `XPolicy` y se registra en `RefundPolicyFactory`. No se toca `RefundService` |
| **L**iskov Substitution | `data/repositories/` | `LocalRefundRepository` y `ApiRefundRepository` cumplen el mismo contrato `IRefundRepository` y son 100% intercambiables |
| **I**nterface Segregation | `hooks/` | `useRefunds` expone solo lo necesario para listar/crear/cancelar; `useNotifications` solo expone toasts. Ningún componente depende de métodos que no usa |
| **D**ependency Inversion | `services/RefundService.js` + `context/RefundContext.jsx` | El servicio recibe el repositorio **inyectado** por constructor; depende de la abstracción `IRefundRepository`, no de una implementación concreta |

## Patrones de diseño usados

- **Repository** — abstrae de dónde vienen/van los datos (`IRefundRepository`).
- **Strategy** — cada motivo de devolución calcula el reembolso distinto (`RefundPolicyStrategy` y subclases).
- **Factory** — `RefundPolicyFactory` decide qué estrategia usar según el motivo.
- **Facade** — `RefundService` da una API simple (`createRefundRequest`, `cancelRequest`) que por dentro coordina validación + estrategia + repositorio + notificación.
- **Observer (pub/sub)** — `NotificationService` desacopla quién genera un evento de quién lo muestra (toasts).
- **Adapter** — `ApiRefundRepository` adapta `fetch` al mismo contrato que usa el resto del sistema, para cuando exista backend real.
- **Singleton** — `notificationService` es una única instancia compartida.

## Conectar un backend real

Solo se cambia una línea en `src/context/RefundContext.jsx`:

```js
// Antes (demo con localStorage):
const repository = new LocalRefundRepository();

// Después (backend real):
const repository = new ApiRefundRepository('https://api.tuempresa.com');
```

Ningún otro archivo del sistema necesita cambiar.

## Funcionalidades del cliente

- Elegir un pedido entregado y el producto a devolver.
- Seleccionar motivo, cantidad, comentario y adjuntar evidencia (fotos).
- Ver una **estimación en vivo** del monto y método de reembolso antes de enviar.
- Ver el listado de "Mis solicitudes" con estado en tiempo real.
- Ver el detalle completo con línea de tiempo del proceso.
- Cancelar una solicitud mientras esté en estado Pendiente o En revisión.
- Recibir notificaciones (toasts) de cada acción.
