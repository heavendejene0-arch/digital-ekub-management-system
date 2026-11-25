function createLayout(activePage, pageContent) {
    const app = document.getElementById("app");

    app.innerHTML = `
        <div class="app-layout">

            <aside class="sidebar" id="sidebar">
                <div class="sidebar-brand">
                    <div class="sidebar-logo">E</div>
                    <div class="sidebar-brand-text">
                        <span>DIGITAL</span>
                        <strong>EKUB</strong>
                    </div>
                </div>

                <div class="sidebar-label">MAIN MENU</div>

                <nav class="sidebar-nav">
                    <a href="dashboard.html" class="nav-item ${activePage === 'dashboard' ? 'active' : ''}">
                        <span class="nav-icon">⌂</span>
                        <span>Dashboard</span>
                    </a>

                    <a href="ekub.html" class="nav-item">
                        <span class="nav-icon">◉</span>
                        <span>My Ekub</span>
                    </a>

                    <a href="profile.html" class="nav-item ${activePage === 'profile' ? 'active' : ''}">
                        <span class="nav-icon">♙</span>
                        <span>My Profile</span>
                    </a>

                    <a href="notifications.html" class="nav-item ${activePage === 'notifications' ? 'active' : ''}">
                        <span class="nav-icon">♧</span>
                        <span>Notifications</span>
                    </a>
                </nav>

                <div class="sidebar-label">PREFERENCES</div>

                <nav class="sidebar-nav">
                    <a href="settings.html" class="nav-item ${activePage === 'settings' ? 'active' : ''}">
                        <span class="nav-icon">⚙</span>
                        <span>Settings</span>
                    </a>
                </nav>

                <div class="sidebar-bottom">
                    <div class="sidebar-help">
                        <div class="help-icon">?</div>
                        <div>
                            <strong>Need help?</strong>
                            <p>We're here for you.</p>
                        </div>
                    </div>

                    <a href="../index.html" class="nav-item logout-link">
                        <span class="nav-icon">↪</span>
                        <span>Log out</span>
                    </a>
                </div>
            </aside>

            <div class="main-area">

                <header class="topbar">
                    <button class="menu-toggle" id="menuToggle">☰</button>

                    <div class="topbar-search">
                        <span>⌕</span>
                        <input type="text" placeholder="Search anything...">
                    </div>

                    <div class="topbar-actions">
                        <a href="notifications.html" class="topbar-notification" title="Notifications">
                            ♧
                            <span class="notification-dot"></span>
                        </a>

                        <div class="topbar-profile">
                            <div class="topbar-avatar">U</div>
                            <div class="topbar-user">
                                <strong>User</strong>
                                <span>Ekub Member</span>
                            </div>
                        </div>
                    </div>
                </header>

                <main class="page-content">
                    ${pageContent}
                </main>

            </div>
        </div>
    `;

    const toggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    toggle.addEventListener("click", function () {
        sidebar.classList.toggle("sidebar-open");
    });
}