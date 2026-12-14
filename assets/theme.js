(() => {
    const root = document.documentElement;
    const key = 'yacklin-theme';
    function restore() {
        try { root.dataset.theme = localStorage.getItem(key) === 'light' ? 'light' : 'dark'; }
        catch { /* Keep the current theme if storage is blocked. */ }
    }
    restore();
    // Deter copying published text without interfering with form editing or selection.
    document.addEventListener('copy', event => {
        const target = event.target;
        if (target instanceof Element && (target.matches('input, textarea') || target.isContentEditable)) return;
        if (window.getSelection()?.toString()) event.preventDefault();
    });
    document.addEventListener('DOMContentLoaded', () => {
        const button = document.getElementById('theme-toggle');
        function label() {
            button.textContent = root.dataset.theme === 'light' ? '☾  Dark mode' : '☀  Light mode';
        }
        label();
        button.hidden = false;
        button.addEventListener('click', () => {
            root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
            label();
            try { localStorage.setItem(key, root.dataset.theme); } catch { /* Still works for this page. */ }
        });
        window.addEventListener('pageshow', () => { restore(); label(); });
        window.addEventListener('storage', () => { restore(); label(); });
    });
})();