import { useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  DEVICE_RESULTS,
  ECOSYSTEM_QUESTIONS,
  ECOSYSTEM_RESULTS,
  recommendEcosystem,
  type EcosystemAnswers,
} from "@/models/workEcosystems";

/** Orientador de cinco preguntas. No guarda ni envía las respuestas. */
const EcosystemAdvisor = () => {
  const [answers, setAnswers] = useState<EcosystemAnswers>({});
  const result = recommendEcosystem(answers);
  const answered = Object.keys(answers).length;

  return (
    <div className="grid lg:grid-cols-[1.6fr_1fr] gap-8 items-start">
      <div className="space-y-8">
        {ECOSYSTEM_QUESTIONS.map((q) => (
          <fieldset key={q.id}>
            <legend className="font-heading font-bold text-base text-foreground mb-3">{q.question}</legend>
            <div className="flex flex-wrap gap-2.5">
              {q.options.map((o) => (
                <label
                  key={o.id}
                  className="cursor-pointer rounded-full border border-border bg-card px-4 py-2.5 text-sm text-foreground transition-colors hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2"
                >
                  <input
                    type="radio"
                    name={`ecosistema-${q.id}`}
                    value={o.id}
                    checked={answers[q.id] === o.id}
                    onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: o.id }))}
                    className="sr-only"
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div aria-live="polite" className="lg:sticky lg:top-28 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-card">
        {result ? (
          <div key={`${result.ecosystem}-${result.device}`}>
            <h3 className="font-heading font-bold text-xl text-foreground mb-3">{ECOSYSTEM_RESULTS[result.ecosystem].title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{ECOSYSTEM_RESULTS[result.ecosystem].desc}</p>
            <p className="text-sm font-semibold text-foreground leading-relaxed mb-5">{DEVICE_RESULTS[result.device]}</p>
            <p className="text-xs text-muted-foreground leading-relaxed mb-5">
              Es una orientación inicial. La recomendación final sale del diagnóstico, con tus sistemas y costos a la vista.
            </p>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <RotateCcw className="w-4 h-4" />
              Responder de nuevo
            </button>
          </div>
        ) : (
          <div key="pendiente">
            <h3 className="font-heading font-bold text-xl text-foreground mb-3">Tu orientación aparecerá aquí</h3>
            <p key={answered} className="text-sm text-muted-foreground leading-relaxed">
              {`Llevas ${answered} de ${ECOSYSTEM_QUESTIONS.length} respuestas.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EcosystemAdvisor;
