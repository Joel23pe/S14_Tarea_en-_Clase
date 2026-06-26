// ===== REFERENCIAS =====
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const themeBtn = document.getElementById("themeBtn");
const themeBtnConfig = document.getElementById("themeBtnConfig");
const touchArea = document.getElementById("touchArea");
const resultado = document.getElementById("resultado");
const fab = document.getElementById("fab");
const menuItems = document.querySelectorAll("#menu ul li");

// ===== PÁGINAS =====
const pages = {
    inicio: document.getElementById("page-inicio"),
    componentes: document.getElementById("page-componentes"),
    gestos: document.getElementById("page-gestos"),
    configuracion: document.getElementById("page-configuracion"),
};

// ===== 1. MENÚ HAMBURGUESA =====
menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
    menuBtn.textContent = menu.classList.contains("active") ? "✕" : "≡";
});

// Cerrar menú al hacer clic fuera
document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !menuBtn.contains(e.target)) {
        menu.classList.remove("active");
        menuBtn.textContent = "≡";
    }
});

// ===== 2. NAVEGACIÓN ENTRE PÁGINAS =====
menuItems.forEach((item) => {
    item.addEventListener("click", () => {
        const page = item.dataset.page;

        // Ocultar todas las páginas
        Object.values(pages).forEach((section) => {
            if (section) {
                section.style.display = "none";
            }
        });

        // Mostrar la página seleccionada SOLO si no es "inicio"
        if (page !== "inicio" && pages[page]) {
            pages[page].style.display = "block";
        } else {
            // Si es "inicio", mostrar todas las tarjetas normales
            document.querySelectorAll('.card:not(.page-content)').forEach(el => {
                el.style.display = "block";
            });
        }

        // Cerrar el menú
        menu.classList.remove("active");
        menuBtn.textContent = "≡";

        // Resaltar elemento activo
        menuItems.forEach((li) => li.classList.remove("active"));
        item.classList.add("active");
    });
});

// ===== 3. MODO OSCURO =====
function toggleTheme() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "☀️ Claro" : "🌙 Oscuro";
    if (themeBtnConfig) {
        themeBtnConfig.textContent = isDark ? "☀️ Claro" : "🌙 Oscuro";
    }
}

themeBtn.addEventListener("click", toggleTheme);
if (themeBtnConfig) {
    themeBtnConfig.addEventListener("click", toggleTheme);
}

// ===== 4. GESTOS TÁCTILES =====
touchArea.addEventListener("click", () => {
    resultado.innerHTML = "👆 Has realizado un TAP";
    resultado.style.color = "#17cce4";
    touchArea.style.background = "#bbdefb";

    setTimeout(() => {
        if (!document.body.classList.contains("dark")) {
            touchArea.style.background = "#e0e0e0";
        } else {
            touchArea.style.background = "#444";
        }
        resultado.innerHTML = "Toca aquí para probar";
        resultado.style.color = "";
    }, 2000);
});

// ===== 5. BOTÓN FAB =====
fab.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    resultado.innerHTML = "➕ Botón FAB presionado";
    resultado.style.color = "#ff5722";

    setTimeout(() => {
        resultado.innerHTML = "Toca aquí para probar";
        resultado.style.color = "";
    }, 2000);
});

// ===== 6. ACTUALIZAR ÁREA TÁCTIL AL CAMBIAR TEMA =====
const observer = new MutationObserver(() => {
    const isDark = document.body.classList.contains("dark");
    if (touchArea) {
        touchArea.style.background = isDark ? "#444" : "#e0e0e0";
    }
});

observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
});

console.log("📱 Mobile UX Demo cargado correctamente");