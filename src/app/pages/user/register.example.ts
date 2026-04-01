// src/app/pages/user/register.example.ts
import { Signup, SignupModel } from "mftsccs-browser";
import { StatefulWidget } from "mftsccs-browser";
import { updateContent } from "../../routes/renderRoute.service";
import "./auth.style.css";
export class register extends StatefulWidget {
  after_render(): void {
    let email = this.getElementById("email") as HTMLInputElement;
    let password = this.getElementById("password") as HTMLInputElement;
    let verifyPassword = this.getElementById(
      "verify-password",
    ) as HTMLInputElement;
    let submitButton = this.getElementById("submit") as HTMLButtonElement;
    if (submitButton) {
      submitButton.onclick = (ev: Event) => {
        ev.preventDefault();
        const error = this.getElementById("error");

        if (password.value.length < 6) {
          if (error) {
            error.innerHTML = "Password must be at least 6 characters.";
          }
          return;
        }

        if (password.value !== verifyPassword.value) {
          if (error) {
            error.innerHTML = "Passwords do not match.";
          }
          return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Creating account...";

        let signupData: SignupModel = {
          email: email.value.trim(),
          password: password.value,
        };

        Signup(signupData)
          .then((output: any) => {
            if (error) {
              error.innerHTML = "";
            }
            updateContent("/login");
          })
          .catch((err) => {
            if (error) {
              error.innerHTML = err.message;
            }
          })
          .finally(() => {
            submitButton.disabled = false;
            submitButton.textContent = "Create account";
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
                            <p class="auth-badge">Get started</p>
                            <h1>Create your account</h1>
                            <p>Build connected todo workflows with FreeSchema in a few clicks.</p>
                            <router-link href="/login" class="auth-text-link">Already have an account? Sign in</router-link>
                        </article>

                        <form class="auth-card" novalidate>
                            <h2>Register</h2>
                            <p class="auth-subtitle">Create your credentials and start managing your tasks.</p>

                            <div class="formbody auth-field">
                                <label for="email">Email</label>
                                <input type="email" id="email" placeholder="you@example.com" autocomplete="email">
                            </div>

                            <div class="formbody auth-field">
                                <label for="password">Password</label>
                                <input type="password" id="password" placeholder="At least 6 characters" autocomplete="new-password">
                            </div>

                            <div class="formbody auth-field">
                                <label for="verify-password">Repeat Password</label>
                                <input type="password" id="verify-password" placeholder="Repeat password" autocomplete="new-password">
                            </div>

                            <button class="auth-btn" id="submit">Create account</button>
                            <p class="auth-error" id="error" role="alert"></p>
                        </form>
                    </div>
                </section>
            `;
    return html;
  }
}
