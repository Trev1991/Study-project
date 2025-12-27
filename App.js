import PhenomenonItem from "./components/PhenomenonItem";
import { PHENOMENA } from "./data/phenomena";
import { getRandomStatus } from "./utils/getRandomStatus";

export default function App() {
  const phenomenaWithStatus = PHENOMENA.map((phenomenon) => ({
    ...phenomenon,
    status: getRandomStatus()
  }));

  return (
    <main style={{ padding: 16 }}>
      <h1>Space Phenomena Log</h1>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {phenomenaWithStatus.map((p) => (
          <PhenomenonItem
            key={p.name}
            emoji={p.emoji}
            name={p.name}
            status={p.status}
          />
        ))}
      </ul>
    </main>
  );
}
