const KEY_LABELS = {
  Meta: "Cmd",
  Alt: "Option",
  Control: "Ctrl",
  Shift: "Shift",
  ArrowUp: "Up Arrow",
  ArrowDown: "Down Arrow",
  ArrowLeft: "Left Arrow",
  ArrowRight: "Right Arrow",
  Escape: "Esc",
  " ": "Space",
  Enter: "Enter",
  Tab: "Tab",
  Backspace: "Backspace",
  Delete: "Delete",
};

const normalizeKey = (key) => {
  if (!key) return "";
  if (KEY_LABELS[key]) {
    return KEY_LABELS[key];
  }
  if (key.length === 1) {
    return key.toUpperCase();
  }
  return key[0].toUpperCase() + key.slice(1);
};

export const formatShortcut = (keys) =>
  Array.from(new Set(keys))
    .map(normalizeKey)
    .join(" + ");

export const addKeyToSequence = (sequence, key) => {
  const next = [...sequence];
  if (!next.includes(key)) {
    next.push(key);
  }
  return next;
};

export const removeKeyFromSequence = (sequence, key) =>
  sequence.filter((current) => current !== key);

