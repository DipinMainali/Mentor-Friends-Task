import { StatefulWidget } from "mftsccs-browser";
import { todoCreate } from "./todocreate.index";
import { todoList } from "./todo.index";
import "./todo.style.css";

export class todoAll extends StatefulWidget {
  mount_child() {
    let widget1 = this.getElementById("todo-widget1");
    let widget2 = this.getElementById("todo-widget2");

    let creating = new todoCreate();
    let listing = new todoList();

    if (widget1) {
      this.childWidgets.push(creating);
      creating.mount(widget1);
    }

    if (widget2) {
      listing.dataChange((value: any) => {
        this.UpdateChildData(value, creating);
      });
      this.childWidgets.push(listing);
      listing.mount(widget2);
    }
  }

  getHtml(): string {
    return `<section class="todo-entry-panel">
        <span class="todo-entry-pill">FreeSchema Todo Workspace</span>
        <h1>Todo Command Center</h1>
        <p>Create tasks, track status, assign owners, and prioritize work with semantic connections.</p>
      </section>

      <div class="flex-container todo-wrapper">
        <div id="todo-widget1"></div>
      </div>
      <div class="flex-container todo-wrapper">
        <div id="todo-widget2"></div>
      </div>`;
  }
}
