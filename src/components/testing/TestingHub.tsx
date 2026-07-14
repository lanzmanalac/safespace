import { BackToHubs } from "../ui";
import { CareLocator } from "./CareLocator";
import { TreatmentTimeline } from "./TreatmentTimeline";
import { TestStepper } from "./TestStepper";

export function TestingHub({ onBack }: { onBack: () => void }) {
  return (
    <div className="hub-content">
      <CareLocator />
      <TreatmentTimeline />
      <TestStepper />
      <BackToHubs onClick={onBack} />
    </div>
  );
}
