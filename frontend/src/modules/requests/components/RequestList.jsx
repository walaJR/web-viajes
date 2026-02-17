"use client";

import { useEffect, useState } from "react";
import { getRequests, deleteRequest } from "../lib/api";
import RequestListSkeleton from "./RequestListSkeleton";
import styles from "./RequestList.module.css";

export default function RequestList() {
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

  useEffect(() => { load(); }, []);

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
        <button className={styles.btn} onClick={load}>Recargar</button>
        <button className={`${styles.btn} ${styles.btnDanger}`} onClick={onDelete} disabled={!selectedId}>
          Eliminar seleccionada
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
              <b>ID:</b> {r.id} &nbsp;|&nbsp; <b>Cliente:</b> {r.clientName} &nbsp;|&nbsp; <b>Estado:</b> {r.status}
            </div>
            <div className={styles.sub}>{r.origin} → {r.destination}</div>
          </button>
        ))}
      </div>
    </div>
  );
}