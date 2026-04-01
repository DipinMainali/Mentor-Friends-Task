import {
  FreeschemaQuery,
  JUSTDATA,
  SchemaQueryListener,
  StatefulWidget,
} from "mftsccs-browser";
import { todoDelete } from "./todo.delete";
import { todoView } from "./todo.view";
import {
  TODO_PRIORITY_OPTIONS,
  TODO_STATUS_OPTIONS,
  priorityClass,
  statusClass,
} from "./todo.service";

export class todoList extends StatefulWidget {
  todos: any[] = [];
  filteredTodos: any[] = [];
  statusFilter: string = "all";
  priorityFilter: string = "all";

  before_render(): void {
    let todoTitleQuery: FreeschemaQuery = new FreeschemaQuery();
    todoTitleQuery.typeConnection = "the_todo_title";
    todoTitleQuery.name = "todoTitle";

    let query: FreeschemaQuery = new FreeschemaQuery();
    query.type = "the_todo";
    query.name = "top";
    (query as any).isSecure = true;
    query.freeschemaQueries = [todoTitleQuery];
    query.outputFormat = JUSTDATA;
    query.selectors = [
      "the_todo_due_date",
      "the_todo_priority",
      "the_todo_status",
      "the_todo_assignee",
    ];

    SchemaQueryListener(query, "").subscribe((records: any[] = []) => {
      this.todos = records || [];
      this.applyFilters();
      this.render();
    });
  }

  applyFilters() {
    this.filteredTodos = (this.todos || []).filter((todoItem: any) => {
      const todo = todoItem?.the_todo || {};
      const priority = todo?.the_todo_priority?.the_priority?.data || "";
      const status = todo?.the_todo_status?.the_status?.data || "";

      const statusMatches =
        this.statusFilter === "all" || this.statusFilter === status;
      const priorityMatches =
        this.priorityFilter === "all" || this.priorityFilter === priority;

      return statusMatches && priorityMatches;
    });
  }

  renderTableBody() {
    let tableElement = this.getElementById("todo-mainbody");
    if (!tableElement) return;

    tableElement.innerHTML = "";

    if (!this.filteredTodos.length) {
      const row = document.createElement("tr");
      const col = document.createElement("td");
      col.colSpan = 8;
      col.innerText = "No todos found for selected filters.";
      row.appendChild(col);
      tableElement.appendChild(row);
      return;
    }

    for (let i = 0; i < this.filteredTodos.length; i++) {
      let item = this.filteredTodos[i];
      let id = Number(item?.id);
      let todo = item?.the_todo || {};

      if (!id) continue;

      let title = todo?.the_todo_title?.the_title?.data || "-";
      let dueDate = todo?.the_todo_due_date?.the_due_date?.data || "-";
      let priority = todo?.the_todo_priority?.the_priority?.data || "-";
      let status = todo?.the_todo_status?.the_status?.data || "-";
      let assignee = todo?.the_todo_assignee?.the_assignee?.data || "-";

      let row = document.createElement("tr");
      let colTitle = document.createElement("td");
      let colDueDate = document.createElement("td");
      let colPriority = document.createElement("td");
      let colStatus = document.createElement("td");
      let colAssignee = document.createElement("td");
      let colDelete = document.createElement("td");
      let colEdit = document.createElement("td");
      let colView = document.createElement("td");

      colTitle.innerText = title;
      colDueDate.innerText = dueDate;
      colAssignee.innerText = assignee;

      let priorityBadge = document.createElement("span");
      priorityBadge.className = `badge ${priorityClass(priority)}`;
      priorityBadge.innerText = priority;
      colPriority.append(priorityBadge);

      let statusBadge = document.createElement("span");
      statusBadge.className = `badge ${statusClass(status)}`;
      statusBadge.innerText = status;
      colStatus.append(statusBadge);

      let editButton = document.createElement("button");
      editButton.className = "btn btn-primary";
      editButton.innerText = "Edit";
      editButton.onclick = () => {
        this.data = {
          id: String(id),
          title,
          dueDate,
          priority,
          status,
          assignee,
        };

        this.notify();
      };

      const deleteWidget = new todoDelete();
      deleteWidget.data = id;

      const viewWidget = new todoView();
      viewWidget.data = id;

      colEdit.append(editButton);
      deleteWidget.mount(colDelete);
      viewWidget.mount(colView);

      row.appendChild(colTitle);
      row.appendChild(colDueDate);
      row.appendChild(colPriority);
      row.appendChild(colStatus);
      row.appendChild(colAssignee);
      row.appendChild(colDelete);
      row.appendChild(colEdit);
      row.appendChild(colView);

      tableElement.appendChild(row);
    }
  }

  after_render() {
    let statusFilterSelect = this.getElementById(
      "todo-status-filter",
    ) as HTMLSelectElement;
    let priorityFilterSelect = this.getElementById(
      "todo-priority-filter",
    ) as HTMLSelectElement;

    if (statusFilterSelect) {
      statusFilterSelect.value = this.statusFilter;
      statusFilterSelect.onchange = () => {
        this.statusFilter = statusFilterSelect.value;
        this.applyFilters();
        this.render();
      };
    }

    if (priorityFilterSelect) {
      priorityFilterSelect.value = this.priorityFilter;
      priorityFilterSelect.onchange = () => {
        this.priorityFilter = priorityFilterSelect.value;
        this.applyFilters();
        this.render();
      };
    }

    this.renderTableBody();
  }

  getHtml(): string {
    const statusOptions = TODO_STATUS_OPTIONS.map(
      (status) => `<option value="${status}">${status}</option>`,
    ).join("");
    const priorityOptions = TODO_PRIORITY_OPTIONS.map(
      (priority) => `<option value="${priority}">${priority}</option>`,
    ).join("");

    return `<div>
      <div class="todo-filter-bar">
        <label for="todo-status-filter">Status</label>
        <select id="todo-status-filter">
          <option value="all">all</option>
          ${statusOptions}
        </select>

        <label for="todo-priority-filter">Priority</label>
        <select id="todo-priority-filter">
          <option value="all">all</option>
          ${priorityOptions}
        </select>
      </div>

      <table >
        <thead>
          <tr>
            <th>Title</th>
            <th>Due Date</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Assignee</th>
            <th>Delete</th>
            <th>Edit</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody id="todo-mainbody"></tbody>
      </table>

      <div id="todo-view-show"></div>
    </div>`;
  }
}
