"use client";

import dynamic from "next/dynamic";
import styles from "./requests.module.css";
import RequestListSkeleton from "../../modules/requests/components/RequestListSkeleton";

const RequestForm = dynamic(
  () => import("../../modules/requests/components/RequestForm"),
  { loading: () => <p>Cargando formulario...</p> }
);

const RequestList = dynamic(
  () => import("../../modules/requests/components/RequestList"),
  { loading: () => <RequestListSkeleton /> }
);

export default function RequestsPage() {
  return (
    <div className={styles.page}>
      <main className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Agencia de Viajes</h1>
          <p className={styles.subtitle}>Registro y gestión de solicitudes de viaje</p>
        </header>

        <section className={styles.grid}>
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Registrar solicitud</h2>
            <RequestForm />
            <p className={styles.note}>
              El ID correlativo y la fecha/hora de registro se generan automáticamente al guardar.
            </p>
          </div>

          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Listado de solicitudes</h2>
            <RequestList />
          </div>
        </section>
      </main>
    </div>
  );
}