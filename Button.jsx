const variantStyles = {
  inactive: {
    button: "bg-[#F3F3F3]",
    label: "w-33.75 font-['Pyidaungsu',system-ui,sans-serif] text-[#B1B1B1]",
    disabled: true,
  },
  secondary: {
    button: "bg-[#DDDDDD]",
    label: "w-33.75 font-['Pyidaungsu',system-ui,sans-serif] text-[#444444]",
  },
  primary: {
    button: "filter-[drop-shadow(#2D2D2D_0px_4px_0px)] bg-[#464646]",
    label: "w-34 font-['Pyidaungsu-Bold','Pyidaungsu',system-ui,sans-serif] font-bold text-white",
  },
  success: {
    button: "filter-[drop-shadow(#13B542_0px_4px_0px)] bg-[#2DCD5B]",
    label: "w-33.75 font-['Pyidaungsu-Bold','Pyidaungsu',system-ui,sans-serif] font-bold text-white",
  },
  error: {
    button: "filter-[drop-shadow(#464646_0px_4px_0px)] bg-[#626262]",
    label: "w-33.75 font-['Pyidaungsu',system-ui,sans-serif] text-white",
  },
};

export default function Button({
  variant = "primary",
  children,
  label,
  className = "",
  disabled = false,
  type = "button",
  ...buttonProps
}) {
  const styles = variantStyles[variant] || variantStyles.primary;
  const isDisabled = disabled || styles.disabled;

  return (
    <button
      className={[
        "[font-synthesis:none] w-56.25 flex items-center justify-center p-2 rounded-xl gap-2 antialiased",
        "transition duration-150 ease-out",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E25303]",
        isDisabled
          ? "cursor-not-allowed"
          : "cursor-pointer active:translate-y-1 active:filter-none",
        styles.button,
        className,
      ].join(" ")}
      disabled={isDisabled}
      type={type}
      {...buttonProps}
    >
      <span
        className={[
          "text-center content-center shrink-0 flex justify-center flex-wrap text-xl/6",
          styles.label,
        ].join(" ")}
      >
        {children || label}
      </span>
    </button>
  );
}
