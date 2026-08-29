import { useMemo, useRef, useState } from "react";
import BottomActionFooter from "./BottomActionFooter";
import FeedbackIcon from "./FeedbackIcon";
import ProgressBar from "./ProgressBar";

const ACTIVE_COLOR = "#E25303";
const INACTIVE_COLOR = "#CBCACA";
const SNAP_LEFTS = [40, 107, 174];
const CORRECT_SNAP_INDEX = 1;

function ScissorIcon({ className = "", style }) {
  return (
    <div className={`overflow-clip absolute origin-top-left size-6 ${className}`} style={style}>
      <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg" style={{ left: "0px", top: "0px", width: "24px", height: "24px", overflow: "visible", position: "absolute" }}>
        <path transform="matrix(1 0 0 1 1.476 3.75)" d="M3.375 6.750C4.137 6.751 4.877 6.492 5.473 6.016C5.473 6.016 7.418 6.808 7.418 6.808C7.418 6.808 7.738 6.216 7.738 6.216C7.796 6.110 7.863 6.010 7.941 5.917C7.941 5.917 8.607 5.241 8.607 5.241C8.607 5.241 6.677 4.072 6.677 4.072C6.821 3.390 6.750 2.679 6.474 2.039C6.198 1.398 5.730 0.859 5.135 0.495C4.540 0.132 3.847 -0.039 3.151 0.007C2.455 0.054 1.791 0.314 1.249 0.754C0.708 1.193 0.315 1.789 0.126 2.461C-0.063 3.132 -0.039 3.845 0.194 4.503C0.427 5.160 0.858 5.729 1.428 6.131C1.997 6.534 2.677 6.750 3.375 6.750ZM3.375 1.500C3.746 1.500 4.108 1.610 4.417 1.816C4.725 2.022 4.965 2.315 5.107 2.657C5.249 3.000 5.286 3.377 5.214 3.741C5.142 4.105 4.963 4.439 4.701 4.701C4.438 4.963 4.104 5.142 3.741 5.214C3.377 5.286 3.000 5.249 2.657 5.107C2.315 4.965 2.022 4.725 1.816 4.417C1.610 4.108 1.500 3.746 1.500 3.375C1.500 2.878 1.697 2.401 2.049 2.049C2.401 1.698 2.878 1.500 3.375 1.500Z" fillRule="nonzero" fill="#000000" />
        <path transform="matrix(1 0 0 1 1.503 6.468)" d="M20.997 1.454C20.997 1.454 20.738 0.864 20.738 0.864C20.528 0.375 20.047 0.114 19.201 0.027C18.727 -0.020 17.938 -0.031 16.872 0.206C15.935 0.414 11.147 1.528 9.140 2.954C8.191 3.628 8.012 4.532 7.872 5.258C7.741 5.921 7.637 6.444 7.028 6.899C6.325 7.421 5.750 7.666 5.454 7.770C4.828 7.274 4.047 7.016 3.249 7.043C2.451 7.070 1.688 7.381 1.098 7.918C0.508 8.456 0.128 9.186 0.027 9.978C-0.074 10.771 0.110 11.573 0.546 12.242C0.983 12.910 1.643 13.402 2.408 13.629C3.174 13.855 3.995 13.802 4.725 13.479C5.455 13.155 6.046 12.582 6.393 11.863C6.739 11.143 6.818 10.324 6.616 9.552C6.616 9.552 20.997 1.454 20.997 1.454ZM10.472 5.532C10.324 5.532 10.179 5.488 10.056 5.405C9.932 5.323 9.836 5.206 9.779 5.069C9.723 4.932 9.708 4.781 9.737 4.635C9.766 4.490 9.837 4.356 9.942 4.251C10.047 4.146 10.180 4.075 10.326 4.046C10.471 4.017 10.622 4.032 10.759 4.089C10.896 4.146 11.013 4.242 11.096 4.365C11.178 4.488 11.222 4.633 11.222 4.782C11.222 4.981 11.143 5.171 11.003 5.312C10.862 5.453 10.671 5.532 10.472 5.532ZM3.347 12.282C2.976 12.282 2.614 12.172 2.305 11.966C1.997 11.760 1.757 11.467 1.615 11.124C1.473 10.782 1.436 10.405 1.508 10.041C1.581 9.677 1.759 9.343 2.021 9.081C2.284 8.819 2.618 8.640 2.981 8.568C3.345 8.495 3.722 8.532 4.065 8.674C4.407 8.816 4.700 9.057 4.906 9.365C5.112 9.673 5.222 10.036 5.222 10.407C5.222 10.904 5.025 11.381 4.673 11.732C4.321 12.084 3.844 12.282 3.347 12.282Z" fillRule="nonzero" fill="#000000" />
        <path transform="matrix(1 0 0 1 12.19 12.181)" d="M3.925 0.000C3.925 0.000 0.000 2.258 0.000 2.258C0.000 2.258 1.295 2.872 1.295 2.872C1.295 2.872 1.465 2.953 1.465 2.953C2.341 3.377 4.673 4.506 7.054 4.647C7.236 4.658 7.404 4.663 7.559 4.663C8.529 4.661 9.045 4.412 9.361 4.225C9.361 4.225 10.310 3.569 10.310 3.569C10.310 3.569 3.925 0.000 3.925 0.000Z" fillRule="nonzero" fill="#000000" />
      </svg>
    </div>
  );
}

function DraggableHandleBar({
  orientation = "horizontal",
  snapIndex,
  disabled = false,
  isCorrect = false,
  onSnap,
}) {
  const barRef = useRef(null);
  const left = SNAP_LEFTS[snapIndex];
  const color = disabled ? INACTIVE_COLOR : isCorrect ? ACTIVE_COLOR : ACTIVE_COLOR;

  function nearestSnapIndex(pointerValue) {
    const handleLeft = Math.min(Math.max(pointerValue - 18.5, SNAP_LEFTS[0]), SNAP_LEFTS[2]);

    return SNAP_LEFTS.reduce((nearest, snapLeft, index) => {
      const distance = Math.abs(snapLeft - handleLeft);
      const nearestDistance = Math.abs(SNAP_LEFTS[nearest] - handleLeft);
      return distance < nearestDistance ? index : nearest;
    }, 0);
  }

  function updateFromPointer(event, shouldCommit = false) {
    const rect = barRef.current.getBoundingClientRect();
    const pointerValue = orientation === "vertical"
      ? rect.bottom - event.clientY
      : event.clientX - rect.left;
    const nextSnapIndex = nearestSnapIndex(pointerValue);
    onSnap(nextSnapIndex, shouldCommit);
  }

  function handlePointerDown(event) {
    if (disabled) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromPointer(event);
  }

  function handlePointerMove(event) {
    if (disabled || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    updateFromPointer(event);
  }

  function handlePointerUp(event) {
    if (disabled) return;
    updateFromPointer(event, true);
    event.currentTarget.releasePointerCapture(event.pointerId);
  }

  return (
    <div
      ref={barRef}
      className={[
        "w-63 h-9.25 flex items-center justify-center gap-16 absolute touch-none select-none",
        orientation === "vertical" ? "left-0 top-81.5 origin-top-left" : "left-15 top-0",
      ].join(" ")}
      style={orientation === "vertical" ? { rotate: "-90deg" } : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <div className="w-63 h-1.75 absolute left-0 top-3.75 rounded-xs bg-[#DDDDDD]" />
      <div className="w-0.75 h-1.75 relative shrink-0 bg-black" />
      <div className="w-0.75 h-1.75 relative shrink-0 bg-black" />
      <div className="w-0.75 h-1.75 relative shrink-0 bg-black" />
      <div className="w-9.25 h-9.25 absolute top-0 flex flex-col items-start p-1.25 rounded-[18.5px] gap-2 filter-[drop-shadow(#00000040_0px_0px_1.5px)] bg-white transition-[left] duration-150 ease-out" style={{ left }}>
        <svg viewBox="0 0 27 27" width="27" height="27" xmlns="http://www.w3.org/2000/svg" style={{ width: "27px", height: "27px", overflow: "visible", flexShrink: "0" }}>
          <path d="M13.500 0.000C20.956 0.000 27.000 6.044 27.000 13.500C27.000 20.956 20.956 27.000 13.500 27.000C6.044 27.000 0.000 20.956 0.000 13.500C0.000 6.044 6.044 0.000 13.500 0.000Z" fillRule="nonzero" fill={color} />
        </svg>
      </div>
    </div>
  );
}

function LessonPrompt() {
  return (
    <div className="w-71 h-29.5 relative shrink-0">
      <div className="w-71 h-14 left-0 top-15.5 absolute">
        <div className="w-55 h-14 left-16 top-0 text-[16px] text-center content-center leading-[180%] absolute font-['Pyidaungsu',system-ui,sans-serif] flex justify-center flex-wrap text-black">
          ပံုံပါအတိုင်း ​ေလေးပိုင်း ပိုင်းပါ။asdfasdfasdfasdfasdfasdfasdfsa
        </div>
        <div className="w-13.5 h-13.5 left-0 top-0 absolute bg-[#F9C822]" />
        <svg viewBox="0 0 54 54" width="54" height="54" xmlns="http://www.w3.org/2000/svg" style={{ left: "0px", top: "0px", width: "54px", height: "54px", overflow: "visible", position: "absolute" }}>
          <path transform="matrix(0 1 -1 0 27 0)" d="M0 0L54.000 0" vectorEffect="non-scaling-stroke" fill="none" stroke="#000000" strokeDasharray="2 2" />
          <path transform="matrix(-1 0 0 -1 54 27)" d="M0 0L54.000 0" vectorEffect="non-scaling-stroke" fill="none" stroke="#000000" strokeDasharray="2 2" />
        </svg>
      </div>
      <ProgressBar currentStep={1} totalSteps={4} className="w-65 left-3 top-0 absolute" />
    </div>
  );
}

function FourPieces({ showGuides = false, showSuccess = false }) {
  return (
    <>
      <div className="w-20.5 h-20.5 left-24.75 top-28.25 absolute bg-[#F9C822]" />
      <div className="w-20.5 h-20.5 left-47.25 top-28.25 absolute bg-[#F9C822]" />
      <div className="w-20.5 h-20.5 left-24.75 top-50.75 absolute bg-[#F9C822]" />
      <div className="w-20.5 h-20.5 left-47.25 top-50.75 absolute bg-[#F9C822]" />
      {showGuides && (
        <>
          {[100, 182, 202, 284].map((top) => (
            <svg key={`h-${top}`} viewBox="0 0 214 1" width="214" height="1" xmlns="http://www.w3.org/2000/svg" style={{ width: "214px", left: "calc(50% + 10px)", top: `${top}px`, height: "1px", overflow: "visible", translate: "-50%", position: "absolute" }}>
              <path d="M0 0L214.000 0" vectorEffect="non-scaling-stroke" fill="none" stroke="#888888" strokeDasharray="4 4" />
            </svg>
          ))}
          {[24.5, 106.5, 126.5, 208.5].map((left) => (
            <svg key={`v-${left}`} viewBox="0 0 214 1" width="214" height="1" xmlns="http://www.w3.org/2000/svg" style={{ width: "214px", left: `calc(50% + ${left}px)`, top: "84.5px", height: "1px", overflow: "visible", translate: "-50%", rotate: "90deg", position: "absolute", transformOrigin: "0% 0%" }}>
              <path d="M0 0L214.000 0" vectorEffect="non-scaling-stroke" fill="none" stroke="#888888" strokeDasharray="4 4" />
            </svg>
          ))}
        </>
      )}
      {showSuccess && <FeedbackIcon status="success" className="absolute" style={{ left: "156px", top: "36px", position: "absolute" }} />}
    </>
  );
}

function CuttingGuides({ horizontalSnapIndex, verticalSnapIndex, horizontalCorrect, verticalCorrect }) {
  const horizontalCenterX = 60 + SNAP_LEFTS[horizontalSnapIndex] + 18.5;
  const verticalCenterY = 326 - SNAP_LEFTS[verticalSnapIndex] - 18.5;

  return (
    <>
      <svg viewBox="0 0 247 1" width="247" height="1" xmlns="http://www.w3.org/2000/svg" style={{ width: "247px", left: `${horizontalCenterX}px`, top: horizontalCorrect ? "86px" : "37px", height: "1px", overflow: "visible", rotate: "90deg", position: "absolute", transformOrigin: "0% 0%" }}>
        <path d="M0 0L247.000 0" vectorEffect="non-scaling-stroke" fill="none" stroke="#000000" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
      <svg viewBox="0 0 247 1" width="247" height="1" xmlns="http://www.w3.org/2000/svg" style={{ width: "247px", left: verticalCorrect ? "49px" : "18px", top: `${verticalCenterY}px`, height: "1px", overflow: "visible", position: "absolute" }}>
        <path d="M0 0L247.000 0" vectorEffect="non-scaling-stroke" fill="none" stroke="#000000" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
      {horizontalCorrect && <ScissorIcon className="left-49.25 top-17.25" style={{ rotate: "90deg" }} />}
      {verticalCorrect && <ScissorIcon style={{ left: "49px", top: "188px" }} />}
    </>
  );
}

export default function LessonScreenFlow({ className = "" }) {
  const [horizontalSnapIndex, setHorizontalSnapIndex] = useState(CORRECT_SNAP_INDEX);
  const [verticalSnapIndex, setVerticalSnapIndex] = useState(CORRECT_SNAP_INDEX);
  const [horizontalCorrect, setHorizontalCorrect] = useState(false);
  const [verticalCorrect, setVerticalCorrect] = useState(false);
  const [phase, setPhase] = useState("dragging");

  const bothCorrect = horizontalCorrect && verticalCorrect;
  const isCut = phase === "cut" || phase === "success";
  const isSuccess = phase === "success";

  const footerState = useMemo(() => {
    if (isSuccess) {
      return {
        feedbackText: "မှန်ကန်ပါတယ်",
        feedbackType: "success",
        buttonLabel: "ဆက်သွားမယ်",
        buttonVariant: "success",
        disabled: false,
      };
    }

    if (isCut) {
      return {
        feedbackText: "",
        feedbackType: null,
        buttonLabel: "စစ်ဆေးမယ်",
        buttonVariant: "primary",
        disabled: false,
      };
    }

    return {
      feedbackText: "",
      feedbackType: null,
      buttonLabel: "စစ်ဆေးမယ်",
      buttonVariant: bothCorrect ? "primary" : "inactive",
      disabled: !bothCorrect,
    };
  }, [bothCorrect, isCut, isSuccess]);

  function handleSnap(orientation, nextSnapIndex, shouldCommit) {
    if (phase !== "dragging") return;

    if (orientation === "horizontal") {
      setHorizontalSnapIndex(nextSnapIndex);
      if (shouldCommit) setHorizontalCorrect(nextSnapIndex === CORRECT_SNAP_INDEX);
      return;
    }

    setVerticalSnapIndex(nextSnapIndex);
    if (shouldCommit) setVerticalCorrect(nextSnapIndex === CORRECT_SNAP_INDEX);
  }

  function handleAction() {
    if (!isCut && bothCorrect) {
      setPhase("cut");
      return;
    }

    if (isCut && !isSuccess) {
      setPhase("success");
    }
  }

  return (
    <div className={`[font-synthesis:none] flex flex-col items-center py-10 px-6 overflow-clip gap-5 bg-white antialiased ${className}`}>
      <div className="flex flex-col items-center gap-25.25">
        <LessonPrompt />

        <div className="w-78 h-85.75 relative shrink-0">
          {!isSuccess && (
            <>
              <DraggableHandleBar
                disabled={isCut}
                isCorrect={horizontalCorrect}
                orientation="horizontal"
                snapIndex={horizontalSnapIndex}
                onSnap={(nextSnapIndex, shouldCommit) => handleSnap("horizontal", nextSnapIndex, shouldCommit)}
              />
              <DraggableHandleBar
                disabled={isCut}
                isCorrect={verticalCorrect}
                orientation="vertical"
                snapIndex={verticalSnapIndex}
                onSnap={(nextSnapIndex, shouldCommit) => handleSnap("vertical", nextSnapIndex, shouldCommit)}
              />
            </>
          )}

          {isCut ? (
            <FourPieces showGuides={isSuccess} showSuccess={isSuccess} />
          ) : (
            <>
              <div className="w-42.5 h-42.5 left-[calc(50%+30px)] top-29.25 absolute bg-[#F9C822]" style={{ translate: "-50%" }} />
              <CuttingGuides
                horizontalCorrect={horizontalCorrect}
                horizontalSnapIndex={horizontalSnapIndex}
                verticalCorrect={verticalCorrect}
                verticalSnapIndex={verticalSnapIndex}
              />
            </>
          )}
        </div>
      </div>

      <BottomActionFooter
        feedbackText={footerState.feedbackText}
        feedbackType={footerState.feedbackType}
        buttonLabel={footerState.buttonLabel}
        buttonVariant={footerState.buttonVariant}
        buttonProps={{
          disabled: footerState.disabled,
          onClick: handleAction,
        }}
      />
    </div>
  );
}
