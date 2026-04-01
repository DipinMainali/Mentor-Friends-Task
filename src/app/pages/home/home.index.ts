import mainViewClass from "../../default/mainView.class";
import { checkLogin, getHeadingText, showAlert } from "./home.service";
import "./home.style.css";

export default class extends mainViewClass {
  constructor(params: any) {
    super(params);
    this.setTitle("Home");
  }

  async getHtml() {
    (window as any).showAlert = showAlert;
    const headingText = await getHeadingText();
    const isLoggedIn = await checkLogin();
    let primaryActionHTML = "";
    let secondaryActionHTML = "";
    if (isLoggedIn) {
      primaryActionHTML = `<router-link href="/todo">Open Todo Dashboard</router-link>`;
      secondaryActionHTML = `<router-link href="/logout">Logout</router-link>`;
    } else {
      primaryActionHTML = `<router-link href="/register">Create Account</router-link>`;
      secondaryActionHTML = `<router-link href="/login">Login</router-link>`;
    }
    return `
      <div class="home-container">
        <div class="header">
          <div class="header-logo">
            <img src="./images/freeschema-logo.png" alt="freeschema logo">
            <h1>Freeschema Todo</h1>
          </div>
          <div class="header-link">
            <p><a href="https://documentation.freeschema.com/" target="_blank">Read Docs</a></p>
          </div>
        </div>

        <main class="main">
          <section class="hero-card">
            <span class="hero-pill">Semantic Concept Connection System</span>
            <h1 class="hero-title">Manage work with a FreeSchema-powered Todo App</h1>
            <p class="heading-text">${headingText}</p>
            <p class="welcome-text">Track priorities, status, owners, and due dates in a clean command center built on FreeSchema concepts and connections.</p>

            <div class="feature-grid">
              <article class="feature-item">
                <h3>Semantic Data Model</h3>
                <p>Todos are modeled as connected concepts for flexible querying and updates.</p>
              </article>
              <article class="feature-item">
                <h3>Live Widget Updates</h3>
                <p>Create, edit, and delete with reactive list updates using widget listeners.</p>
              </article>
              <article class="feature-item">
                <h3>State-aware UI</h3>
                <p>Info, warning, and danger states make status and priority easy to scan.</p>
              </article>
            </div>

            <div class="btn-group">
              ${primaryActionHTML}
              ${secondaryActionHTML}
            </div>
          </section>

          <div class="quick-link-row">
            <a href="https://freeschema.com/about" target="_blank">About SCCS</a>
            <a href="https://github.com/Mentor-Friends/Freeschema-Frontend" target="_blank">GitHub Template</a>
            <a href="https://documentation.freeschema.com/" target="_blank">Frontend Docs</a>
          </div>
        </main>

        <div class="footer">
          <div>
            <h3>Todo-first Experience</h3>
            <p>This workspace is focused on the Todo application workflow.</p>
          </div>
          <div>
            <h3>Semantic Fields</h3>
            <p>Title, due date, priority, status, and assignee connected as typed concepts.</p>
          </div>
          <div>
            <h3>Need help?</h3>
            <p><a href="https://github.com/Mentor-Friends/FreeschemaFrontendDocs/issues" target="_blank">Join the community and open issues</a></p>
          </div>
        </div>
      </div>
    `;
  }
}
