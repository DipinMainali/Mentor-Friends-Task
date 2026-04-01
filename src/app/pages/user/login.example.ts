// src/app/pages/user/login.example.ts

import { LoginToBackend } from "mftsccs-browser";
import { StatefulWidget } from "mftsccs-browser";
import { saveTolocalStorage } from "./login.service";
import { updateContent } from "../../routes/renderRoute.service";
import "./auth.style.css";

export class login extends StatefulWidget {
  /**
   * These are the events that user adds. These could be any thing like populating the data to creating the data
   *
   */
  after_render(): void {
    let email = this.getElementById("email") as HTMLInputElement;
    let password = this.getElementById("password") as HTMLInputElement;
    let submitButton = this.getElementById("submit") as HTMLButtonElement;
    if (submitButton) {
      submitButton.onclick = async (ev: Event) => {
        ev.preventDefault();
        submitButton.disabled = true;
        submitButton.textContent = "Signing in...";
        LoginToBackend(email.value.trim(), password.value)
          .then((output: any) => {
            saveTolocalStorage(output);
            updateContent("/");
          })
          .catch((err) => {
            let error = this.getElementById("error");
            if (error) {
              error.innerHTML = err.message;
            }
          })
          .finally(() => {
            submitButton.disabled = false;
            submitButton.textContent = "Sign in";
          });
      };
    }
  }

  /**
   * This is the main html component of our creating widget.
   * @returns returns a form that takes in name and number for the phone book.
   */
  getHtml(): string {
    let html = "";
    html = `
            <section class="auth-page">
                <div class="auth-shell">
                    <article class="auth-brand-card">
                        <img class="auth-logo" src="./images/freeschema-logo.png" alt="Freeschema logo" />
                        <p class="auth-badge">Welcome back</p>
                        <h1>Sign in to continue</h1>
                        <p>Access your semantic todo dashboard and keep your work in flow.</p>
                        <router-link href="/register" class="auth-text-link">New here? Create an account</router-link>
                    </article>

                    <form class="auth-card" novalidate>
                        <h2>Login</h2>
                        <p class="auth-subtitle">Use your email and password to access your account.</p>

                        <div class="formbody auth-field">
                            <label for="email">Email</label>
                            <input type="email" id="email" placeholder="you@example.com" autocomplete="email">
                        </div>

                        <div class="formbody auth-field">
                            <label for="password">Password</label>
                            <input type="password" id="password" placeholder="Enter password" autocomplete="current-password">
                        </div>

                        <button class="auth-btn" id="submit">Sign in</button>
                        <p class="auth-error" id="error" role="alert"></p>
                    </form>
                </div>
            </section>`;
    return html;
  }
}
