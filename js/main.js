document.addEventListener("DOMContentLoaded", function () {

    // STORAGE
    const MEMBERS_KEY = "digitalEkubMembers";
    const SESSION_KEY = "digitalEkubSession";
    const PROFILE_KEY = "ekubProfile";

    // PASSWORD HASH
    async function hashPassword(password) {
        const data = new TextEncoder().encode(password);
        const hash = await crypto.subtle.digest("SHA-256", data);

        return Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");
    }

    // GET MEMBERS
    function getMembers() {
        return JSON.parse(localStorage.getItem(MEMBERS_KEY) || "[]");
    }

    // SAVE MEMBERS
    function saveMembers(members) {
        localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
    }

    // PASSWORD SHOW/HIDE
    function setupPasswordToggle(inputId, buttonId) {
        const input = document.getElementById(inputId);
        const button = document.getElementById(buttonId);

        if (!input || !button) return;

        button.addEventListener("click", function () {
            const showing = input.type === "password";

            input.type = showing ? "text" : "password";
            button.textContent = showing ? "Hide" : "Show";
        });
    }

    setupPasswordToggle("password", "togglePassword");
    setupPasswordToggle("registerPassword", "toggleRegisterPassword");
    setupPasswordToggle("confirmPassword", "toggleConfirmPassword");


    // =========================================
    // REGISTER
    // =========================================

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const email = document.getElementById("registerEmail").value.trim().toLowerCase();
            const password = document.getElementById("registerPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;
            const agreeTerms = document.getElementById("agreeTerms").checked;
            const message = document.getElementById("registerMessage");
            const button = registerForm.querySelector('[type="submit"]');

            message.textContent = "";

            if (!fullName || !phone || !email || !password || !confirmPassword) {
                message.textContent = "Please complete all fields.";
                return;
            }

            if (password.length < 8) {
                message.textContent = "Password must contain at least 8 characters.";
                return;
            }

            if (password !== confirmPassword) {
                message.textContent = "Passwords do not match.";
                return;
            }

            if (!agreeTerms) {
                message.textContent = "Please agree to the terms.";
                return;
            }

            button.disabled = true;
            button.textContent = "Creating account...";

            try {
                const members = getMembers();

                const existingMember = members.find(
                    member => member.email.toLowerCase() === email
                );

                if (existingMember) {
                    message.textContent =
                        "This email is already registered. Please sign in.";
                    return;
                }

                const passwordHash = await hashPassword(password);

                const member = {
                    fullName: fullName,
                    phone: phone,
                    email: email,
                    passwordHash: passwordHash,
                    createdAt: new Date().toISOString()
                };

                members.push(member);
                saveMembers(members);

                localStorage.setItem(SESSION_KEY, JSON.stringify({
                    email: email,
                    loginTime: new Date().toISOString()
                }));

                localStorage.setItem(PROFILE_KEY, JSON.stringify({
                    name: fullName
                }));

                window.location.href = "dashboard.html";

            } catch (error) {
                console.error(error);
                message.textContent = "Registration failed. Please try again.";

            } finally {
                button.disabled = false;
                button.innerHTML = 'Create account <span>→</span>';
            }
        });
    }


    // =========================================
    // LOGIN
    // =========================================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            const email = document.getElementById("email").value.trim().toLowerCase();
            const password = document.getElementById("password").value;
            const message = document.getElementById("message");
            const button = loginForm.querySelector('[type="submit"]');

            message.textContent = "";

            if (!email || !password) {
                message.textContent = "Please enter your email and password.";
                return;
            }

            button.disabled = true;
            button.textContent = "Signing in...";

            try {
                const members = getMembers();

                const member = members.find(
                    m => m.email.toLowerCase() === email
                );

                if (!member) {
                    message.textContent =
                        "Account not found. Please create an account.";
                    return;
                }

                const enteredHash = await hashPassword(password);

                if (enteredHash !== member.passwordHash) {
                    message.textContent = "Incorrect password.";
                    return;
                }

                localStorage.setItem(SESSION_KEY, JSON.stringify({
                    email: member.email,
                    loginTime: new Date().toISOString()
                }));

                localStorage.setItem(PROFILE_KEY, JSON.stringify({
                    name: member.fullName
                }));

                window.location.href = "pages/dashboard.html";

            } catch (error) {
                console.error(error);
                message.textContent = "Unable to sign in. Please try again.";

            } finally {
                button.disabled = false;
                button.innerHTML = 'Sign in <span>→</span>';
            }
        });
    }


    // =========================================
    // TERMS AND CONDITIONS POPUP
    // =========================================

    const termsLink = document.getElementById("termsLink");

    if (termsLink) {

        termsLink.addEventListener("click", function (event) {
            event.preventDefault();

            if (document.querySelector(".terms-modal")) return;

            const modal = document.createElement("div");
            modal.className = "terms-modal";

            modal.innerHTML = `
                <div class="terms-modal-content">

                    <h2>Terms and Conditions</h2>

                    <p>
                        Welcome to Digital Ekub. By creating an account,
                        you agree to use this platform responsibly.
                    </p>

                    <h3>1. Account Responsibility</h3>
                    <p>
                        You are responsible for providing accurate information
                        and maintaining the security of your account.
                    </p>

                    <h3>2. Community Savings</h3>
                    <p>
                        Digital Ekub helps members manage community savings
                        contributions, payment records and schedules.
                    </p>

                    <h3>3. Payments</h3>
                    <p>
                        Members are responsible for meeting their agreed
                        contribution schedules and obligations.
                    </p>

                    <h3>4. Privacy</h3>
                    <p>
                        This prototype stores information locally in your
                        browser and is not a production financial system.
                    </p>

                    <h3>5. Responsible Use</h3>
                    <p>
                        Users must not misuse the platform or attempt
                        unauthorized access to accounts.
                    </p>

                    <h3>6. Prototype Disclaimer</h3>
                    <p>
                        Digital Ekub is currently a development prototype
                        and does not provide real financial transactions
                        or production-level security.
                    </p>

                    <button type="button" class="terms-close">Close</button>

                </div>
            `;

            document.body.appendChild(modal);

            modal.querySelector(".terms-close").addEventListener("click", function () {
                modal.remove();
            });

            modal.addEventListener("click", function (event) {
                if (event.target === modal) {
                    modal.remove();
                }
            });
        });
    }


    // =========================================
    // LOGOUT
    // =========================================

    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {

        logoutButton.addEventListener("click", function (event) {
            event.preventDefault();

            localStorage.removeItem(SESSION_KEY);
            localStorage.removeItem(PROFILE_KEY);

            window.location.href = "../index.html";
        });
    }

});