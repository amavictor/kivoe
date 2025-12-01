const INACTIVE_CLASS = "app-out-of-focus";
const applyState = (isInactive) => {
  const target = document?.body;
  if (!target) return;
  target.classList.toggle(INACTIVE_CLASS, isInactive);
};
const handleVisibilityChange = () => {
  applyState(document.visibilityState !== "visible");
};
const handleBlur = () => {
  applyState(true);
};
const handleFocus = () => {
  applyState(false);
};
export const initFocusStateObservers = () => {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }
  const unbind = () => {
    window.removeEventListener("focus", handleFocus);
    window.removeEventListener("blur", handleBlur);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };
  window.addEventListener("focus", handleFocus);
  window.addEventListener("blur", handleBlur);
  document.addEventListener("visibilitychange", handleVisibilityChange);
  applyState(!document.hasFocus());
  return unbind;
};