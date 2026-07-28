import { OneShot } from "@/types/oneShot";
import { OneShotCard } from "./OneShotCard";
import "./OneShotGrid.scss";

interface OneShotGridProps {
  oneShots: OneShot[];
}

export function OneShotGrid({ oneShots }: OneShotGridProps) {
  if (oneShots.length === 0) {
    return (
      <div className="one-shot-grid__empty">
        <p>No one-shots yet.</p>
      </div>
    );
  }

  return (
    <div className="one-shot-grid">
      {oneShots.map((oneShot) => (
        <OneShotCard key={oneShot.slug} oneShot={oneShot} />
      ))}
    </div>
  );
}
