"use client";

import { useMemo, useState } from "react";
import { createRequest } from "../lib/api";
import { validateClient } from "../lib/clientValidation";
import styles from "./RequestForm.module.css";

const CLIENTS = ["Esteban Castro Paredes", "Camila Rojas", "Juan Pérez", "María González"];

export default function RequestForm({ onCreated }) {
  const [form, setForm] = useState({
    dni: "",
    email: "",
    clientName: "",
    origin: "Santiago, Chile",
    destination: "Madrid, España",
    tripType: "turismo",
    departureAt: "",
    returnAt: "",
    status: "pendiente",
  });

  const [touched, setTouched] = useState({});
  const [serverErr, setServerErr] = useState("");
  const [lastCreated, setLastCreated] = useState(null);

  const errors = useMemo(() => validateClient(form), [form]);
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const fieldErr = (k) => touched[k] && errors[k];

  const submit = async (e) => {
    e.preventDefault();
    setServerErr("");

    setTouched({
      dni: true, email: true, clientName: true, origin: true, destination: true,
      tripType: true, departureAt: true, returnAt: true, status: true,
    });

    if (Object.keys(errors).length > 0) return;

    try {
      const created = await createRequest(form);
      setLastCreated(created);
      onCreated?.(created);

      setForm((p) => ({
        ...p,
        dni: "",
        email: "",
        clientName: "",
        departureAt: "",
        returnAt: "",
        status: "pendiente",
        tripType: "turismo",
      }));
      setTouched({});
    } catch (err) {
      setServerErr(err.message);
    }
  };

  return (
    <form onSubmit={submit} className={styles.form}>
      {serverErr && <p className={styles.error}>{serverErr}</p>}

      {lastCreated && (
        <div className={styles.createdBox}>
          <div><b>ID solicitud:</b> {lastCreated.id}</div>
          <div><b>Registrada:</b> {lastCreated.registeredAt}</div>
        </div>
      )}

      <div className={styles.field}>
        <div className={styles.label}>DNI / Identificación</div>
        <input
          className={styles.input}
          value={form.dni}
          onChange={(e) => set("dni", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, dni: true }))}
        />
        {fieldErr("dni") && <div className={styles.error}>{errors.dni}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>Email</div>
        <input
          className={styles.input}
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        />
        {fieldErr("email") && <div className={styles.error}>{errors.email}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>Nombre del cliente (búsqueda)</div>
        <input
          className={styles.input}
          list="clients"
          value={form.clientName}
          onChange={(e) => set("clientName", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, clientName: true }))}
        />
        <datalist id="clients">
          {CLIENTS.map((c) => <option key={c} value={c} />)}
        </datalist>
        {fieldErr("clientName") && <div className={styles.error}>{errors.clientName}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>Origen</div>
        <input
          className={styles.input}
          value={form.origin}
          onChange={(e) => set("origin", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, origin: true }))}
        />
        {fieldErr("origin") && <div className={styles.error}>{errors.origin}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>Destino</div>
        <input
          className={styles.input}
          value={form.destination}
          onChange={(e) => set("destination", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, destination: true }))}
        />
        {fieldErr("destination") && <div className={styles.error}>{errors.destination}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>Tipo de viaje</div>
        <select
          className={styles.select}
          value={form.tripType}
          onChange={(e) => set("tripType", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, tripType: true }))}
        >
          <option value="negocios">Negocios</option>
          <option value="turismo">Turismo</option>
          <option value="otros">Otros</option>
        </select>
        {fieldErr("tripType") && <div className={styles.error}>{errors.tripType}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>Fecha y hora de salida</div>
        <input
          className={styles.input}
          type="datetime-local"
          value={form.departureAt}
          onChange={(e) => set("departureAt", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, departureAt: true }))}
        />
        {fieldErr("departureAt") && <div className={styles.error}>{errors.departureAt}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>Fecha y hora de regreso</div>
        <input
          className={styles.input}
          type="datetime-local"
          value={form.returnAt}
          onChange={(e) => set("returnAt", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, returnAt: true }))}
        />
        {fieldErr("returnAt") && <div className={styles.error}>{errors.returnAt}</div>}
      </div>

      <div className={styles.radioGroup}>
        <p className={styles.radioTitle}>Estado</p>
        <div className={styles.radioRow}>
          <label className={styles.radioItem}>
            <input
              type="radio"
              name="status"
              value="pendiente"
              checked={form.status === "pendiente"}
              onChange={(e) => set("status", e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, status: true }))}
            />
            Pendiente
          </label>

          <label className={styles.radioItem}>
            <input
              type="radio"
              name="status"
              value="en_proceso"
              checked={form.status === "en_proceso"}
              onChange={(e) => set("status", e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, status: true }))}
            />
            En proceso
          </label>

          <label className={styles.radioItem}>
            <input
              type="radio"
              name="status"
              value="finalizada"
              checked={form.status === "finalizada"}
              onChange={(e) => set("status", e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, status: true }))}
            />
            Finalizada
          </label>
        </div>
        {fieldErr("status") && <div className={styles.error}>{errors.status}</div>}
      </div>

      <div className={styles.actions}>
        <button className={styles.button} type="submit">Registrar</button>
      </div>
    </form>
  );
}