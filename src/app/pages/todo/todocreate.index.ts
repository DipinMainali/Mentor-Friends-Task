import {
  CreateTheConnectionLocal,
  DeleteConnectionByType,
  LocalSyncData,
  MakeTheInstanceConceptLocal,
  MakeTheTypeConceptLocal,
  PRIVATE,
  StatefulWidget,
} from "mftsccs-browser";
import { getLocalUserId } from "../user/login.service";
import {
  TODO_CONNECTION_TYPES,
  TODO_PRIORITY_OPTIONS,
  TODO_STATUS_OPTIONS,
  TodoPayload,
  normalizeTodoPayload,
  validateTodoPayload,
} from "./todo.service";

export class todoCreate extends StatefulWidget {
  before_render(): void {
    this.render();
  }

  async ensureTypeConnections(userId: number) {
    const title = await MakeTheTypeConceptLocal(
      TODO_CONNECTION_TYPES.title,
      999,
      999,
      userId,
    );
    const dueDate = await MakeTheTypeConceptLocal(
      TODO_CONNECTION_TYPES.dueDate,
      999,
      999,
      userId,
    );
    const priority = await MakeTheTypeConceptLocal(
      TODO_CONNECTION_TYPES.priority,
      999,
      999,
      userId,
    );
    const status = await MakeTheTypeConceptLocal(
      TODO_CONNECTION_TYPES.status,
      999,
      999,
      userId,
    );
    const assignee = await MakeTheTypeConceptLocal(
      TODO_CONNECTION_TYPES.assignee,
      999,
      999,
      userId,
    );

    return {
      titleTypeId: title.id,
      dueDateTypeId: dueDate.id,
      priorityTypeId: priority.id,
      statusTypeId: status.id,
      assigneeTypeId: assignee.id,
    };
  }

  async createTodoData(mainConceptId: number, payload: TodoPayload) {
    const userId: number = getLocalUserId();
    const order = 1000;
    const typeConnections = await this.ensureTypeConnections(userId);

    const titleConcept = await MakeTheInstanceConceptLocal(
      "title",
      payload.title,
      false,
      userId,
      PRIVATE,
    );
    await CreateTheConnectionLocal(
      mainConceptId,
      titleConcept.id,
      typeConnections.titleTypeId,
      order,
      "",
      userId,
    );

    if (payload.dueDate) {
      const dueDateConcept = await MakeTheInstanceConceptLocal(
        "due_date",
        payload.dueDate,
        false,
        userId,
        PRIVATE,
      );
      await CreateTheConnectionLocal(
        mainConceptId,
        dueDateConcept.id,
        typeConnections.dueDateTypeId,
        order,
        "",
        userId,
      );
    }

    const priorityConcept = await MakeTheInstanceConceptLocal(
      "priority",
      payload.priority,
      false,
      userId,
      PRIVATE,
    );
    await CreateTheConnectionLocal(
      mainConceptId,
      priorityConcept.id,
      typeConnections.priorityTypeId,
      order,
      "",
      userId,
    );

    const statusConcept = await MakeTheInstanceConceptLocal(
      "status",
      payload.status,
      false,
      userId,
      PRIVATE,
    );
    await CreateTheConnectionLocal(
      mainConceptId,
      statusConcept.id,
      typeConnections.statusTypeId,
      order,
      "",
      userId,
    );

    if (payload.assignee) {
      const assigneeConcept = await MakeTheInstanceConceptLocal(
        "assignee",
        payload.assignee,
        false,
        userId,
        PRIVATE,
      );
      await CreateTheConnectionLocal(
        mainConceptId,
        assigneeConcept.id,
        typeConnections.assigneeTypeId,
        order,
        "",
        userId,
      );
    }

    await LocalSyncData.SyncDataOnline();
  }

  async removeTodoFieldConnections(todoId: number) {
    const connectionTypes = Object.values(TODO_CONNECTION_TYPES);

    for (const typeConnection of connectionTypes) {
      try {
        await DeleteConnectionByType(todoId, typeConnection);
      } catch (error) {
        console.warn(`Skipping delete for ${typeConnection}`, error);
      }
    }
  }

  after_render() {
    const userId: number = getLocalUserId();
    const titleInput = this.getElementById("todo-title") as HTMLInputElement;
    const dueDateInput = this.getElementById(
      "todo-due-date",
    ) as HTMLInputElement;
    const priorityInput = this.getElementById(
      "todo-priority",
    ) as HTMLSelectElement;
    const statusInput = this.getElementById("todo-status") as HTMLSelectElement;
    const assigneeInput = this.getElementById(
      "todo-assignee",
    ) as HTMLInputElement;
    const idInput = this.getElementById("todo-id") as HTMLInputElement;
    const messageElement = this.getElementById(
      "todo-form-message",
    ) as HTMLElement;

    if (this.data) {
      titleInput.value = this.data.title || "";
      dueDateInput.value = this.data.dueDate || "";
      priorityInput.value = this.data.priority || "medium";
      statusInput.value = this.data.status || "pending";
      assigneeInput.value = this.data.assignee || "";
      idInput.value = this.data.id || "";
    }

    const submitButton = this.getElementById("todo-submit");
    const clearButton = this.getElementById("todo-clear");

    const clearForm = (resetMessage: boolean = true) => {
      titleInput.value = "";
      dueDateInput.value = "";
      priorityInput.value = "medium";
      statusInput.value = "pending";
      assigneeInput.value = "";
      idInput.value = "";
      if (resetMessage) {
        messageElement.textContent = "";
        messageElement.className = "todo-message";
      }
      submitButton && (submitButton.textContent = "Create Todo");
      submitButton && submitButton.setAttribute("data-mode", "create");
    };

    if (this.data && submitButton) {
      submitButton.textContent = "Update Todo";
      submitButton.setAttribute("data-mode", "update");
    }

    if (clearButton) {
      clearButton.onclick = (ev: Event) => {
        ev.preventDefault();
        clearForm();
      };
    }

    if (submitButton) {
      submitButton.onclick = async (ev: Event) => {
        ev.preventDefault();

        const payload = normalizeTodoPayload({
          title: titleInput.value,
          dueDate: dueDateInput.value,
          priority: priorityInput.value,
          status: statusInput.value,
          assignee: assigneeInput.value,
        });

        const validation = validateTodoPayload(payload);
        if (!validation.isValid) {
          messageElement.textContent = validation.message;
          messageElement.className = "todo-message todo-message-error";
          return;
        }

        try {
          const isUpdateMode = Boolean(idInput.value);

          if (idInput.value) {
            const updateId = Number(idInput.value);
            await this.removeTodoFieldConnections(updateId);
            await this.createTodoData(updateId, payload);
            messageElement.textContent = "Todo updated successfully.";
          } else {
            const mainConcept = await MakeTheInstanceConceptLocal(
              "the_todo",
              "",
              true,
              userId,
              PRIVATE,
            );
            await this.createTodoData(mainConcept.id, payload);
            messageElement.textContent = "Todo created successfully.";
          }

          messageElement.className = "todo-message todo-message-success";
          clearForm(false);
          messageElement.textContent = isUpdateMode
            ? "Todo updated successfully."
            : "Todo created successfully.";
        } catch (error) {
          console.error("Todo create/update failed", error);
          messageElement.textContent = "Unable to save todo. Please try again.";
          messageElement.className = "todo-message todo-message-error";
        }
      };
    }
  }

  getHtml(): string {
    const priorityOptions = TODO_PRIORITY_OPTIONS.map(
      (priority) => `<option value="${priority}">${priority}</option>`,
    ).join("");
    const statusOptions = TODO_STATUS_OPTIONS.map(
      (status) => `<option value="${status}">${status}</option>`,
    ).join("");

    return `<section class="container todo-form-container todo-form-shell">
      <header class="todo-form-header">
        <div>
          <p class="todo-form-kicker">Task Composer</p>
          <h2>Create or Update Todo</h2>
          <p class="todo-form-subtitle">Capture your next action with rich metadata for semantic filtering.</p>
        </div>
      </header>

      <form class="todo-form" novalidate>
        <input type="number" id="todo-id" hidden>

        <div class="todo-form-grid">
          <div class="formbody todo-form-field todo-form-field-wide">
            <label for="todo-title">Title</label>
            <input type="text" id="todo-title" placeholder="E.g. Prepare sprint retrospective notes">
          </div>

          <div class="formbody todo-form-field">
            <label for="todo-due-date">Due date</label>
            <input type="date" id="todo-due-date">
          </div>

          <div class="formbody todo-form-field">
            <label for="todo-assignee">Assignee</label>
            <input type="text" id="todo-assignee" placeholder="E.g. Alex Johnson">
          </div>

          <div class="formbody todo-form-field">
            <label for="todo-priority">Priority</label>
            <select id="todo-priority">${priorityOptions}</select>
          </div>

          <div class="formbody todo-form-field">
            <label for="todo-status">Status</label>
            <select id="todo-status">${statusOptions}</select>
          </div>
        </div>

        <div class="todo-form-hint">
          Tip: Use clear titles and realistic due dates for better prioritization.
        </div>

        <div id="todo-form-message" class="todo-message"></div>

        <div class="todo-form-actions">
          <button class="btn btn-secondary" id="todo-clear" type="button">Clear</button>
          <button class="btn btn-primary" id="todo-submit" type="submit">Create Todo</button>
        </div>
      </form>
    </section>`;
  }
}
