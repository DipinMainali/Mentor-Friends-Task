export type TodoPayload = {
  title: string;
  dueDate: string;
  priority: string;
  status: string;
  assignee: string;
};

export const TODO_STATUS_OPTIONS = ["pending", "in_progress", "done"];
export const TODO_PRIORITY_OPTIONS = ["low", "medium", "high"];

export const TODO_CONNECTION_TYPES = {
  title: "the_todo_title",
  dueDate: "the_todo_due_date",
  priority: "the_todo_priority",
  status: "the_todo_status",
  assignee: "the_todo_assignee",
};

export function normalizeText(value: string = "") {
  return String(value || "").trim();
}

export function normalizeTodoPayload(payload: TodoPayload): TodoPayload {
  return {
    title: normalizeText(payload.title),
    dueDate: normalizeText(payload.dueDate),
    priority: normalizeText(payload.priority).toLowerCase(),
    status: normalizeText(payload.status).toLowerCase(),
    assignee: normalizeText(payload.assignee),
  };
}

export function validateTodoPayload(payload: TodoPayload) {
  if (!payload.title) {
    return { isValid: false, message: "Title is required." };
  }

  if (!TODO_PRIORITY_OPTIONS.includes(payload.priority)) {
    return {
      isValid: false,
      message: "Priority must be low, medium, or high.",
    };
  }

  if (!TODO_STATUS_OPTIONS.includes(payload.status)) {
    return {
      isValid: false,
      message: "Status must be pending, in_progress, or done.",
    };
  }

  return { isValid: true, message: "" };
}

export function statusClass(status: string = "") {
  switch (status) {
    case "done":
      return "badge-success";
    case "in_progress":
      return "badge-warning";
    default:
      return "badge-info";
  }
}

export function priorityClass(priority: string = "") {
  switch (priority) {
    case "high":
      return "badge-danger";
    case "medium":
      return "badge-warning";
    default:
      return "badge-info";
  }
}
