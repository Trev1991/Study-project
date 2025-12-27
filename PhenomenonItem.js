export default function PhenomenonItem({ emoji, name, status }) {
  return (
    <li style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
      <div>
        <span style={{ fontSize: 22 }}>{emoji}</span>{" "}
        <strong>{name}</strong>{" "}
        <span>Status: {status}</span>
      </div>

      {status === "Prime for Study" && (
        <p>Prime for Study. Bring the advanced equipment.</p>
      )}
    </li>
  );
}
