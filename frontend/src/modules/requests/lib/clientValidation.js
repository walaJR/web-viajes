const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateClient = (data) => {
  const errors = {};

  const required = ["dni", "email", "clientName", "origin", "destination", "tripType", "departureAt", "returnAt", "status"];
  for (const k of required) {
    if (!data[k] || String(data[k]).trim() === "") errors[k] = "Campo requerido";
  }

  if (data.email && !emailRegex.test(data.email)) errors.email = "Email inválido";

  return errors;
};