import type { QuestionDiagramSpec } from "@/components/question-diagrams/shared";
import { MechThermoQDiagrams } from "@/components/question-diagrams/MechThermoQDiagrams";
import { WaveOptQDiagrams } from "@/components/question-diagrams/WaveOptQDiagrams";
import { EmQDiagrams } from "@/components/question-diagrams/EmQDiagrams";
import { AtomQDiagrams } from "@/components/question-diagrams/AtomQDiagrams";

export function PhysicsQuestionDiagram({ spec }: { spec: QuestionDiagramSpec }) {
  return (
    <figure className="my-1.5 rounded-md border border-line/80 bg-[#FAFAF8] px-2.5 py-2">
      <svg
        viewBox="0 0 260 140"
        role="img"
        aria-label={spec.title}
        className="w-full max-w-[270px] h-auto mx-auto block overflow-visible"
      >
        {spec.group === "mechThermo" && <MechThermoQDiagrams variant={spec.variant} />}
        {spec.group === "waveOpt" && <WaveOptQDiagrams variant={spec.variant} />}
        {spec.group === "em" && <EmQDiagrams variant={spec.variant} />}
        {spec.group === "atom" && <AtomQDiagrams variant={spec.variant} />}
      </svg>
    </figure>
  );
}
