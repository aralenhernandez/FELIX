// Mensaje de error junto a un campo. El campo se enlaza con él mediante aria-describedby.
export default function ErrorCampo({ errores, campo }) {
  if (!errores?.[campo]) return null;
  return (
    <p id={`error-${campo}`} className="error-campo">
      {errores[campo]}
    </p>
  );
}

// Atributos para el control (o el grupo) que tiene el error.
// En un fieldset no se usa aria-invalid, que no aplica a grupos.
export const propsError = (errores, campo, conInvalid = true) => {
  if (!errores?.[campo]) return {};
  return {
    ...(conInvalid ? { 'aria-invalid': true } : {}),
    'aria-describedby': `error-${campo}`,
  };
};
