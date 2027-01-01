function setupThemeButton() {
    const button = document.querySelector("#theme-toggle");
    const root = document.documentElement;
    const theme = localStorage.getItem("theme");

    if(theme === "light") {
        root.dataset.theme="light";
    } else if (theme === "dark") {
        root.dataset.theme="dark";
    } else {
        if(window.matchMedia("(prefers-color-scheme: dark)").matches) {
            root.dataset.theme="dark";
        } else {
            root.dataset.theme="light";
        }
    }

    button.addEventListener("click", () =>{
        if(root.dataset.theme === "dark") {
            root.dataset.theme="light";
        } else {
            root.dataset.theme="dark";
        }
        localStorage.setItem("theme", root.dataset.theme);
    });
}

setupThemeButton();