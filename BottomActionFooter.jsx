import Button from "./Button";

const feedbackColors = {
  success: "text-[#2DCD5B]",
  error: "text-[#E54C50]",
  neutral: "text-black",
};

export default function BottomActionFooter({
  feedbackText = "",
  feedbackType = null,
  buttonLabel = "စစ်ဆေးမယ်",
  buttonVariant = "primary",
  buttonProps = {},
  className = "",
}) {
  const hasFeedback = Boolean(feedbackText);
  const feedbackColor = feedbackColors[feedbackType] || feedbackColors.neutral;

  return (
    <div
      className={[
        "[font-synthesis:none] flex flex-col items-center gap-5 antialiased",
        className,
      ].join(" ")}
    >
      <div
        className={[
          "w-56.25 h-15.75 self-stretch min-w-0 text-[24px] text-center content-center leading-[180%] shrink-0",
          "font-['Pyidaungsu',system-ui,sans-serif] flex justify-center flex-wrap",
          hasFeedback ? feedbackColor : "invisible text-transparent",
        ].join(" ")}
        aria-live="polite"
      >
        {hasFeedback ? feedbackText : " "}
      </div>

      <Button
        label={buttonLabel}
        variant={buttonVariant}
        {...buttonProps}
      />
    </div>
  );
}
