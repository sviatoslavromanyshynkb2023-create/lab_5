const systemInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    screenWidth: screen.width,
    screenHeight: screen.height,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
};

function renderStorageInfo() {
    const container = document.getElementById("storageInfo");
    const storedData = {};
    for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);
        storedData[key] = JSON.parse(localStorage.getItem(key));
    }
    container.textContent = JSON.stringify(storedData, null, 2);
}

localStorage.setItem("systemInfo", JSON.stringify(systemInfo));
renderStorageInfo();

async function fetchComments() {
    const container = document.getElementById("comments");
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/12/comments");
    const comments = await response.json();
    container.replaceChildren();
    for (const comment of comments) {
        const card = document.createElement("article");
        card.className = "comment-card";
        card.innerHTML = `<h3>${comment.name}</h3><p>Email: ${comment.email}</p><p>${comment.body}</p>`;
        container.appendChild(card);
    }
}
fetchComments();

const modal = document.getElementById("contactModal");
document.getElementById("closeModal").addEventListener("click", () => modal.close());
setTimeout(() => modal.showModal(), 2000);

const themeToggleButton = document.getElementById("themeToggle");
function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark", isDark);
    document.body.classList.toggle("light", !isDark);
    themeToggleButton.textContent = isDark ? "Увімкнути світлу тему" : "Увімкнути темну тему";
}
themeToggleButton.addEventListener("click", () => {
    applyTheme(document.body.classList.contains("dark") ? "light" : "dark");
});
applyTheme("light");