export default function RequestListSkeleton() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} style={{ height: 64, background: "#eee", borderRadius: 10 }} />
      ))}
    </div>
  );
}