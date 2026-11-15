const companies = [
    { 
        name: "Cemex", 
        role: "Practicante de Transformación Digital y TI",
        description: "Empresa multinacional con sede en Monterrey. A través de su programa Red de Talento, ofrece la oportunidad de aplicar la ingeniería de software en proyectos globales de tecnología, automatización y bases de datos. Mas que nada porque tengo familiares que estudiaron la misma carrera y empezaron ahi, creo que podria tener una oportunidad muy grande.",
        imgUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Cemex_logo.svg/3840px-Cemex_logo.svg.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
        iconClass: "fa-solid fa-industry",
        link: "https://jobs.cemex.com/fr?locale=es_MX"
    },
    { 
        name: "Caterpillar", 
        role: "Practicante de Desarrollo Digital",
        description: "Corporativo con una fuerte área tecnológica en Monterrey. Ofrece oportunidades para trabajar directamente con bases de datos, Python y JavaScript en un entorno industrial global. He escuchado mucho de esta por parte de compañeros de trabajo de familiares, me gustaria intentar.",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvkdkdZ9tE3zJF35b42HWy-r2zfPFfRbNNKj6xoWsGcw&s=10",
        iconClass: "fa-solid fa-microchip",
        link: "https://www.caterpillar.com/es/careers.html"
    },
    { 
        name: "Accenture", 
        role: "Becario Full Stack / Frontend",
        description: "Consultora tecnológica global con sede en la ciudad. Entorno corporativo ideal para aplicar buenas prácticas de ingeniería de software en aplicaciones web y componentes reutilizables. De esta solo me ha comentado un primo que igual estuvo revisando practicas cuando el seguia en la carrera, pero me llamo la atencion.",
        imgUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Accenture.svg/960px-Accenture.svg.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
        iconClass: "fa-solid fa-code",
        link: "https://www.accenture.com/mx-es/careers"
    }
];

const container = document.getElementById("company-container");
const detailsSection = document.getElementById("details-section");
const detailsTitle = document.getElementById("details-title");
const detailsDesc = document.getElementById("details-desc");
const detailsImg = document.getElementById("details-img");
const detailsLink = document.getElementById("details-link");
const infoAlert = document.getElementById("info-alert");
const closeAlertBtn = document.getElementById("close-alert");

closeAlertBtn.addEventListener("click", () => {
    infoAlert.classList.add("hidden");
});

detailsLink.addEventListener("click", () => {
    alert(`Abriendo el portal de carreras oficial de: ${detailsTitle.textContent}`);
});

companies.forEach(company => {
    const card = document.createElement("div");
    card.className = "company-card";
    card.innerHTML = `
        <i class="${company.iconClass} card-icon"></i>
        <h2>${company.name}</h2>
        <br>
        <p>${company.role}</p>
    `;
    
    card.addEventListener("click", () => {
        document.querySelectorAll(".company-card").forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        
        detailsTitle.textContent = company.name;
        detailsDesc.textContent = company.description;
        detailsImg.src = company.imgUrl;
        detailsLink.href = company.link;
        
        detailsSection.classList.remove("hidden");
    });

    container.appendChild(card);
});