const MIN_PROGRESS = 0;
const MAX_PROGRESS = 100;

function clampProgress(value) {
  return Math.min(Math.max(value, MIN_PROGRESS), MAX_PROGRESS);
}

function getProgress({ progress, currentStep, totalSteps }) {
  if (typeof progress === "number") {
    return clampProgress(progress);
  }

  if (typeof currentStep === "number" && typeof totalSteps === "number" && totalSteps > 0) {
    return clampProgress((currentStep / totalSteps) * 100);
  }

  return MIN_PROGRESS;
}

export default function ProgressBar({
  progress,
  currentStep,
  totalSteps,
  className = "",
}) {
  const progressValue = getProgress({ progress, currentStep, totalSteps });

  return (
    <div
      className={`flex items-center rounded-sm overflow-clip gap-2 bg-[#DDDDDD] ${className}`}
      aria-label={`${Math.round(progressValue)}% complete`}
      aria-valuemax={MAX_PROGRESS}
      aria-valuemin={MIN_PROGRESS}
      aria-valuenow={Math.round(progressValue)}
      role="progressbar"
    >
      <div
        className="h-3.5 rounded-sm shrink-0 bg-[#E25303] origin-center transition-[width] duration-300 ease-out"
        style={{ width: `${progressValue}%`, rotate: "180deg" }}
      />
    </div>
  );
}
