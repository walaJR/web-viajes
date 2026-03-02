"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { getRequests, deleteRequest } from "../lib/api";
import RequestListSkeleton from "./RequestListSkeleton";
import styles from "./RequestList.module.css";

export default function RequestList() {
  const { t } = useTranslation();

  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const load = async () => {
    setErr("");
    setLoading(true);
    try {
      const data = await getRequests();
      setItems(data);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onDelete = async () => {
    if (!selectedId) return;
    try {
      await deleteRequest(selectedId);
      setSelectedId(null);
      load();
    } catch (e) {
      setErr(e.message);
    }
  };

  if (loading) return <RequestListSkeleton />;

  return (
    <div className={styles.wrapper}>
      {err && <div className={styles.error}>{err}</div>}

      <div className={styles.toolbar}>
        <button className={styles.btn} onClick={load} type="button">
          {t("actions.reload")}
        </button>

        <button
          className={`${styles.btn} ${styles.btnDanger}`}
          onClick={onDelete}
          disabled={!selectedId}
          type="button"
        >
          {t("actions.deleteSelected")}
        </button>
      </div>

      <div className={styles.list}>
        {items.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setSelectedId(r.id)}
            className={`${styles.row} ${selectedId === r.id ? styles.rowSelected : ""}`}
          >
            <div className={styles.meta}>
              <b>{t("list.id")}:</b> {r.id} &nbsp;|&nbsp; <b>{t("list.client")}:</b> {r.clientName}
              &nbsp;|&nbsp; <b>{t("list.state")}:</b> {r.status}
            </div>

            <div className={styles.sub}>
              {r.origin} → {r.destination}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}