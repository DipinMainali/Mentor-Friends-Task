import { DeleteConceptById, StatefulWidget } from "mftsccs-browser";

export class todoDelete extends StatefulWidget {
  data: number = 0;

  after_render(): void {
    let deleteButton: HTMLElement = this.getElementById(
      "todo-delete-button",
    ) as HTMLElement;
    let that = this;

    if (deleteButton) {
      deleteButton.onclick = function () {
        if (confirm("Delete this todo?")) {
          DeleteConceptById(that.data);
        }
      };
    }
  }

  getHtml(): string {
    return `<button class="btn btn-danger" id="todo-delete-button">Delete</button>`;
  }
}
