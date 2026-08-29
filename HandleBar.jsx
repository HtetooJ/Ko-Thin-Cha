const ACTIVE_COLOR = "#E25303";
const INACTIVE_COLOR = "#CBCACA";

const steps = [
  { step: 1, left: 40 },
  { step: 2, left: 107 },
  { step: 3, left: 174 },
];

export default function HandleBar({ currentStep = 1 }) {
  const selectedStep = Math.min(Math.max(Number(currentStep) || 1, 1), steps.length);

  return (
    <div
      className="relative flex h-[37px] w-[252px] items-center justify-center"
      aria-label={`Step ${selectedStep} of ${steps.length}`}
      role="img"
    >
      <div className="absolute left-0 top-[15px] h-[7px] w-[252px] rounded-[2px] bg-[#DDDDDD]" />

      {steps.map(({ step, left }) => {
        const isActive = step === selectedStep;

        return (
          <div
            key={step}
            className="absolute top-0 flex h-[37px] w-[37px] items-center justify-center rounded-full bg-white drop-shadow-[0_0_1.5px_rgba(0,0,0,0.25)]"
            style={{ left }}
          >
            <span
              className="h-[27px] w-[27px] rounded-full"
              style={{ backgroundColor: isActive ? ACTIVE_COLOR : INACTIVE_COLOR }}
            />
          </div>
        );
      })}
    </div>
  );
}
