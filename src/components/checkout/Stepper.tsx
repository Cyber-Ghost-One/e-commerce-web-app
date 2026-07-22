const STEPS = ["Shipping", "Review", "Payment", "Confirmation"];

export function Stepper({ currentStep }: { currentStep: number }) {
  return (
    <ol className="mb-10 flex w-full items-center">
      {STEPS.map((label, index) => {
        const step = index + 1;
        const isActive = step === currentStep;
        const isDone = step < currentStep;
        return (
          <li key={label} className={`flex items-center ${index < STEPS.length - 1 ? "flex-1" : ""}`}>
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition ${
                  isDone
                    ? "bg-emerald-500 text-white"
                    : isActive
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "border border-black/10 bg-white text-slate-400 dark:border-white/10 dark:bg-white/5"
                }`}
              >
                {isDone ? "✓" : step}
              </div>
              <span
                className={`hidden text-xs font-medium sm:block ${
                  isActive || isDone ? "text-slate-900 dark:text-white" : "text-slate-400"
                }`}
              >
                {label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div className={`mx-2 h-0.5 flex-1 rounded ${isDone ? "bg-emerald-500" : "bg-black/10 dark:bg-white/10"}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}
