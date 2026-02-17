import { z } from "zod";

export const TravelRequestInputSchema = z.object({
  dni: z.string().min(1, "DNI es requerido"),
  email: z.string().email("Email inválido"),
  clientName: z.string().min(1, "Nombre es requerido"),
  origin: z.string().min(1, "Origen es requerido"),
  destination: z.string().min(1, "Destino es requerido"),
  tripType: z.enum(["negocios", "turismo", "otros"]),
  departureAt: z.string().min(1, "Salida es requerida"),
  returnAt: z.string().min(1, "Regreso es requerido"),
  status: z.enum(["pendiente", "en_proceso", "finalizada"]),
});