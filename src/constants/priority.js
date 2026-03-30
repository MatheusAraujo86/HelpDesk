export const PRIORITY_LEVELS = {
  low: { label: "Baixo", value: "low", color: "#10b981" },
  medium: { label: "Médio", value: "medium", color: "#f59e0b" },
  high: { label: "Alto", value: "high", color: "#ef4444" },
  critical: { label: "Crítico", value: "critical", color: "#7c3aed" },
};

export const PRIORITY_OPTIONS = Object.values(PRIORITY_LEVELS).map((p) => ({
  value: p.value,
  label: p.label,
}));

export const getPriorityColor = (priority) => {
  return PRIORITY_LEVELS[priority]?.color || "#6b7280";
};

export const getPriorityLabel = (priority) => {
  return PRIORITY_LEVELS[priority]?.label || priority;
};
