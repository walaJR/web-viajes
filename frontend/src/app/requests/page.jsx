"use client";

import dynamic from "next/dynamic";
import { useTranslation } from "react-i18next";

import styles from "./requests.module.css";
import RequestListSkeleton from "../../modules/requests/components/RequestListSkeleton";
import LanguageToggle from "../../modules/requests/components/LanguageToggle";

const RequestForm = dynamic(
  () => import("../../modules/requests/components/RequestForm"),
  { loading: () => <p>Cargando formulario...</p> }
);

const RequestList = dynamic(
  () => import("../../modules/requests/components/RequestList"),
  { loading: () => <RequestListSkeleton /> }
);

export default function RequestsPage() {
  const { t } = useTranslation();

  return (
    <div className={styles.page}>
      <div style={{ position: "fixed", top: 16, right: 16, zIndex: 50 }}>
        <LanguageToggle />
      </div>

      <main className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>{t("app.title")}</h1>
          <p className={styles.subtitle}>{t("app.subtitle")}</p>
        </header>

        <section className={styles.grid}>
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>{t("form.registerTitle")}</h2>
            <RequestForm />
            <p className={styles.note}>
              {t("app.subtitle")}
            </p>
          </div>

          <div className={styles.card}>
            <h2 className={styles.cardTitle}>{t("list.title")}</h2>
            <RequestList />
          </div>
        </section>
      </main>
    </div>
  );
}