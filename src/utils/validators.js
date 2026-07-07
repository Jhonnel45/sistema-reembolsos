/**
 * Validación aislada en su propio módulo (Principio de Responsabilidad Única):
 * RefundService no sabe "cómo" se valida, solo que existe una función
 * que le devuelve errores de campo si algo está mal.
 */
export function validateRefundRequestInput(input) {
  const errors = {};

  if (!input.orderId) errors.orderId = 'Debes seleccionar un pedido.';
  if (!input.orderItem) errors.orderItem = 'Debes seleccionar un producto del pedido.';
  if (!input.reason) errors.reason = 'Debes indicar el motivo de la devolución.';
  if (!input.quantity || input.quantity < 1) errors.quantity = 'La cantidad debe ser al menos 1.';
  if (!input.unitPrice || input.unitPrice <= 0) errors.unitPrice = 'Precio unitario inválido.';
  if (input.comment && input.comment.length > 500) {
    errors.comment = 'El comentario no puede superar los 500 caracteres.';
  }

  return errors;
}
