"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { createRequest } from "../lib/api";
import styles from "./RequestForm.module.css";

const CLIENTS = ["Esteban Castro Paredes", "Camila Rojas", "Juan Pérez", "María González"];

export default function RequestForm({ onCreated }) {
  const { t } = useTranslation();

  const [serverErr, setServerErr] = useState("");
  const [lastCreated, setLastCreated] = useState(null);

  const defaultValues = useMemo(
    () => ({
      dni: "",
      email: "",
      clientName: "",
      origin: "Santiago, Chile",
      destination: "Madrid, España",
      tripType: "turismo",
      departureAt: "",
      returnAt: "",
      status: "pendiente",
    }),
    []
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues,
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    setServerErr("");
    try {
      const created = await createRequest(data);
      setLastCreated(created);
      onCreated?.(created);

      // Mantengo origin/destination como estaban (opcional), limpio el resto
      reset({
        ...defaultValues,
        origin: data.origin,
        destination: data.destination,
      });
    } catch (e) {
      setServerErr(e.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      {serverErr && <p className={styles.error}>{serverErr}</p>}

      {lastCreated && (
        <div className={styles.createdBox}>
          <div>
            <b>{t("form.createdId")}:</b> {lastCreated.id}
          </div>
          <div>
            <b>{t("form.createdAt")}:</b> {lastCreated.registeredAt}
          </div>
        </div>
      )}

      <div className={styles.field}>
        <div className={styles.label}>{t("form.dni")}</div>
        <input className={styles.input} {...register("dni", { required: t("validation.required") })} />
        {errors.dni && <div className={styles.error}>{errors.dni.message}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>{t("form.email")}</div>
        <input
          className={styles.input}
          {...register("email", {
            required: t("validation.required"),
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: t("validation.email") },
          })}
        />
        {errors.email && <div className={styles.error}>{errors.email.message}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>{t("form.clientName")}</div>
        <input
          className={styles.input}
          list="clients"
          {...register("clientName", { required: t("validation.required") })}
        />
        <datalist id="clients">
          {CLIENTS.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
        {errors.clientName && <div className={styles.error}>{errors.clientName.message}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>{t("form.origin")}</div>
        <input className={styles.input} {...register("origin", { required: t("validation.required") })} />
        {errors.origin && <div className={styles.error}>{errors.origin.message}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>{t("form.destination")}</div>
        <input
          className={styles.input}
          {...register("destination", { required: t("validation.required") })}
        />
        {errors.destination && <div className={styles.error}>{errors.destination.message}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>{t("form.tripType")}</div>
        <select className={styles.select} {...register("tripType", { required: t("validation.required") })}>
          <option value="negocios">{t("form.tripType_business")}</option>
          <option value="turismo">{t("form.tripType_tourism")}</option>
          <option value="otros">{t("form.tripType_other")}</option>
        </select>
        {errors.tripType && <div className={styles.error}>{errors.tripType.message}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>{t("form.departureAt")}</div>
        <input
          className={styles.input}
          type="datetime-local"
          {...register("departureAt", { required: t("validation.required") })}
        />
        {errors.departureAt && <div className={styles.error}>{errors.departureAt.message}</div>}
      </div>

      <div className={styles.field}>
        <div className={styles.label}>{t("form.returnAt")}</div>
        <input
          className={styles.input}
          type="datetime-local"
          {...register("returnAt", { required: t("validation.required") })}
        />
        {errors.returnAt && <div className={styles.error}>{errors.returnAt.message}</div>}
      </div>

      <div className={styles.radioGroup}>
        <p className={styles.radioTitle}>{t("form.status")}</p>

        <div className={styles.radioRow}>
          <label className={styles.radioItem}>
            <input type="radio" value="pendiente" {...register("status", { required: t("validation.required") })} />
            {t("form.status_pending")}
          </label>

          <label className={styles.radioItem}>
            <input type="radio" value="en_proceso" {...register("status", { required: t("validation.required") })} />
            {t("form.status_inProgress")}
          </label>

          <label className={styles.radioItem}>
            <input type="radio" value="finalizada" {...register("status", { required: t("validation.required") })} />
            {t("form.status_done")}
          </label>
        </div>

        {errors.status && <div className={styles.error}>{errors.status.message}</div>}
      </div>

      <div className={styles.actions}>
        <button className={styles.button} type="submit" disabled={isSubmitting}>
          {t("actions.register")}
        </button>
      </div>
    </form>
  );
}