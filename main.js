const toastBox = document.getElementById("toastBox");
const btns = document.querySelectorAll(".buttons button");

const TOAST_CONFIG = {
    success: {
        message: "Ação realizada com sucesso!",
        icon: "fa-circle-check",
        className: "success",
    },
    error: {
        message: "Ocorreu um erro!",
        icon: "fa-circle-xmark",
        className: "error",
    },
    info: {
        message: "Informação importante!",
        icon: "fa-circle-exclamation",
        className: "info",
    },
    warning: {
        message: "Aviso Importante!",
        icon: "fa-triangle-exclamation",
        className: "warning",
    }
}

btns.forEach((button, index) => {
    // const type = ["success", "error", "info", "warning"][index];
    const type = ["success", "error", "info", "warning"];
    button.addEventListener("click", () => {
        creatTast(type[index]);
    })
});

function creatTast(type){
    const config = TOAST_CONFIG[type];

    if(!config) return;

    const div = document.createElement("div");
    div.classList.add("toast", config.className);
    div.innerHTML = `<i class="fa-solid ${config.icon}"></i> ${config.message}`;

    toastBox.appendChild(div);

    setTimeout(() => {
        div.remove();
    }, 4200);
}




{/* <i class="fa-solid fa-circle-check"></i> */}
{/* <i class="fa-solid fa-circle-exclamation"></i> */}
{/* <i class="fa-solid fa-triangle-exclamation"></i> */}
{/* <i class="fa-solid fa-circle-xmark"></i> */}
{/* <i class="fa-solid fa-square-xmark"></i> */}
{/* <i class="fa-solid fa-circle-check"></i> */}