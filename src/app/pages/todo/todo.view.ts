import {
  FreeschemaQuery,
  JUSTDATA,
  SchemaQueryListener,
  StatefulWidget,
} from "mftsccs-browser";
import { priorityClass, statusClass } from "./todo.service";

function escapeHtml(value: string = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export class todoView extends StatefulWidget {
  data: number = 0;

  after_render(): void {
    let viewButton: HTMLElement = this.getElementById(
      "todo-view-button",
    ) as HTMLElement;
    let that = this;

    if (viewButton) {
      viewButton.onclick = function () {
        let viewShow = document.getElementById("todo-view-show");
        if (!viewShow) return;

        let titleConnection: FreeschemaQuery = new FreeschemaQuery();
        titleConnection.typeConnection = "the_todo_title";
        titleConnection.name = "todoTitle";

        let query: FreeschemaQuery = new FreeschemaQuery();
        query.conceptIds = [that.data];
        query.name = "top";
        query.freeschemaQueries = [titleConnection];
        query.outputFormat = JUSTDATA;
        query.selectors = [
          "the_todo_due_date",
          "the_todo_priority",
          "the_todo_status",
          "the_todo_assignee",
        ];

        SchemaQueryListener(query, "").subscribe((records: any) => {
          const todoRecord = records?.[0]?.the_todo || {};
          const title = escapeHtml(
            todoRecord?.the_todo_title?.the_title?.data || "-",
          );
          const dueDate = escapeHtml(
            todoRecord?.the_todo_due_date?.the_due_date?.data || "-",
          );
          const priority = escapeHtml(
            todoRecord?.the_todo_priority?.the_priority?.data || "-",
          );
          const status = escapeHtml(
            todoRecord?.the_todo_status?.the_status?.data || "-",
          );
          const assignee = escapeHtml(
            todoRecord?.the_todo_assignee?.the_assignee?.data || "-",
          );

          viewShow.innerHTML = `
            <div class="todo-view-card">
              <h3>${title}</h3>
              <p><strong>Due:</strong> ${dueDate}</p>
              <p><strong>Priority:</strong> <span class="badge ${priorityClass(priority)}">${priority}</span></p>
              <p><strong>Status:</strong> <span class="badge ${statusClass(status)}">${status}</span></p>
              <p><strong>Assignee:</strong> ${assignee}</p>
            </div>
          `;
        });
      };
    }
  }

  getHtml(): string {
    return `<button class="btn btn-secondary" id="todo-view-button">View</button>`;
  }
}
