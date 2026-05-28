// Interactive Glamour Manual Engine
// Author: Antigravity Pair Programmer
// Year: 2026

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    initRoles();
    initSimulator();
    initStackVisualizer();
    initQuiz();
    initFAQs();
    initMobileMenu();
});

// ==========================================
// 1. THEME SWITCHER (Light / Dark Mode)
// ==========================================
function initTheme() {
    const themeBtn = document.getElementById("theme-toggle");
    
    // Check local storage or set default light
    const currentTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeIcon(currentTheme);

    themeBtn.addEventListener("click", () => {
        const activeTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = activeTheme === "light" ? "dark" : "light";
        
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector("#theme-toggle i");
    if (theme === "dark") {
        icon.className = "fa-solid fa-sun";
    } else {
        icon.className = "fa-solid fa-moon";
    }
}

// ==========================================
// 2. BILINGUAL LANGUAGE ENGINE (EN / CA)
// ==========================================
let currentLanguage = "en";

const translations = {
    en: {
        "nav-intro": "Intro",
        "nav-roles": "Roles",
        "nav-simulator": "Simulator",
        "nav-features": "Specs",
        "nav-architecture": "Architecture",
        "nav-quiz": "Skill Test",
        "btn-try-demo": "Try Live Demo",
        "hero-eyebrow": "Siemens Advanta Iberia",
        "hero-title": "A Beautiful Way to Learn Your Portal",
        "hero-desc": "Welcome to the interactive user manual for the <strong>Intern Knowledge Portal</strong>. This guide is crafted using high-contrast glassmorphism and real-time simulators so you can experience the system firsthand before writing your first entry.",
        "btn-open-sim": "Open App Simulator",
        "btn-explore-roles": "Explore Roles",
        "visual-badge-1": "✦ Interactive Simulator",
        "visual-badge-2": "✦ Clean Architecture",
        "visual-title": "Getting Started",
        "visual-desc": "Learn by clicking. Choose your user role, view the articles feed, mock upload documents, and test your understanding in real-time.",
        "visual-footer": "Let's begin the tour below",
        "roles-eyebrow": "Access Levels",
        "roles-title": "Define Your Capabilities",
        "roles-desc": "The Intern Knowledge Portal uses role-based security to deliver targeted functionality. Choose a role below to see how the interface modifies and lock overlays adjust.",
        "role-lector": "Lector (Reader)",
        "role-colaborador": "Col·laborador (Contributor)",
        "role-admin": "Administrador (Admin)",
        "sim-eyebrow": "Interactive Simulator",
        "sim-title": "Try the Live Application Mockup",
        "sim-desc": "This is a simulated workspace mirroring the actual Blazor WASM frontend. Test creating articles, exploring comment threads, and viewing PDF resources. Try switching your roles above to see buttons unlock in real-time!",
        "sim-articles": "Articles",
        "sim-documents": "Documents",
        "sim-admin-panel": "Admin Panel",
        "sim-articles-header": "Featured Articles",
        "sim-btn-new-article": "New Article",
        "sim-back-btn": "Back to Articles",
        "sim-lock-title": "Access Restricted",
        "sim-lock-editor-desc": "Writing and editing knowledge articles requires a <strong>Col·laborador (Contributor)</strong> or <strong>Administrador (Admin)</strong> role.",
        "sim-lock-editor-btn": "Switch to Contributor",
        "sim-editor-title": "Create New Article",
        "sim-editor-label-title": "Title",
        "sim-editor-label-body": "Rich Text Workspace (Quill WYSIWYG Simulator)",
        "sim-editor-cancel": "Cancel",
        "sim-editor-save": "Save Entry",
        "sim-doc-header": "Technical PDF Resources",
        "sim-lock-uploader-desc": "Uploading technical manuals requires <strong>Col·laborador</strong> or <strong>Admin</strong> privileges.",
        "sim-upload-drag": "Drag and drop PDF manual or click to browse",
        "sim-upload-limit": "PostgreSQL limits uploads up to 20MB for optimization",
        "sim-lock-admin-title": "Administrator Access Only",
        "sim-lock-admin-desc": "Changing user access parameters, privilege tokens, and editing general system properties requires the <strong>Administrador (Admin)</strong> role.",
        "sim-lock-admin-btn": "Become Administrator",
        "sim-admin-title": "User Privileges Manager",
        "sim-admin-desc": "Adjust the permissions and authorization states for team accounts connected to your knowledge repository.",
        "features-eyebrow": "Technical Architecture",
        "features-title": "Core Features & Specifications",
        "features-desc": "Derived directly from the PDF design records, these elements form the functional framework of the Knowledge Portal.",
        "f1-title": "Rich Text Writing (Quill)",
        "f1-desc": "Enables editors to format structured guides, insert links, highlight key sections, and create lists. Formatted entries output standard clean HTML metadata.",
        "f2-title": "Technical Manuals (PostgreSQL Bytea)",
        "f2-desc": "PDF guidelines are converted and stored as binary raw sequences in the database. Features built-in iframe preview streams so readers don't need external programs.",
        "f3-title": "High Performance Queries",
        "f3-desc": "Designed with filtered queries mapping category types and content tags. Minimizes indexing latency, making information search instant.",
        "f4-title": "Collaborative Notes",
        "f4-desc": "Contains active comments sections per item. Encourages interns and mentors to solve technical queries, and update onboarding steps interactively.",
        "stack-eyebrow": "Full Software Stack",
        "stack-title": "The Engineering Stack Map",
        "stack-desc": "Click on any component in the node path to reveal its implementation details, deployment endpoints, or database structures.",
        "stack-node-front": "Frontend Shell",
        "stack-node-back": "Logic Engine",
        "stack-node-db": "Data Warehouse",
        "quiz-eyebrow": "Interactive Quiz",
        "quiz-title": "Test Your System Knowledge!",
        "quiz-desc": "How well do you know the Intern Knowledge Portal? Take this quick gamified quiz to verify your onboarding preparedness.",
        "quiz-correct-label": "CORRECT",
        "quiz-retry": "Retry Quiz",
        "faq-eyebrow": "Quick Answers",
        "faq-title": "Frequently Asked Questions",
        "faq-desc": "Got a question about the Intern Knowledge Portal system setup or limitations?",
        "faq-q1": "What is the upload size limit for PDF documents?",
        "faq-a1": "Although PostgreSQL BYTEA variables support files up to 1GB, the application has set a hard limit of <strong>20MB</strong> per document to ensure high system speed, fast queries, and zero load lag. This size is more than enough to handle technical manuals of 300 to 400 pages.",
        "faq-q2": "Who can create or edit articles?",
        "faq-a2": "Only users registered with <strong>Col·laborador (Contributor)</strong> or <strong>Administrador (Admin)</strong> status can create or edit entries. Readers (Lectors) have read-only access but are welcome to use the interactive comments section to collaborate and ask questions.",
        "faq-q3": "Where is the system deployed?",
        "faq-a3": "For cost-efficiency and reliable scaling, the application uses free cloud infrastructure tiers: the ASP.NET Core backend is hosted on <strong>Render</strong>, while the compiled static Blazor WebAssembly files representing the client frontend are deployed onto <strong>GitHub Pages</strong>.",
        "footer-title": "Siemens Intern Knowledge Portal Manual",
        "footer-desc": "A project realized by Pere Vaquer Sans under the guidance of Guillem Alomar Cladera at Pau Casesnoves professional center.",
        "footer-nav-header": "Quick Navigation",
        "footer-details-header": "System Details",
        "fd-1": "Language: C# (Blazor WASM / Web API)",
        "fd-2": "Database: PostgreSQL",
        "fd-3": "Hosting: Render & GitHub Pages",
        "fd-4": "Theme: Editorial Emerald & Gold",
        "footer-copy": "&copy; 2026 Pere Vaquer Sans. Made with elegance for Siemens Advanta Iberia. Inspired by Stitch design system."
    },
    ca: {
        "nav-intro": "Intro",
        "nav-roles": "Rols",
        "nav-simulator": "Simulador",
        "nav-features": "Especificacions",
        "nav-architecture": "Arquitectura",
        "nav-quiz": "Test de Competència",
        "btn-try-demo": "Provar Demo",
        "hero-eyebrow": "Siemens Advanta Iberia",
        "hero-title": "Una manera elegant d'aprendre el teu portal",
        "hero-desc": "Benvingut al manual d'usuari interactiu de l'<strong>Intern Knowledge Portal</strong>. Aquest manual està dissenyat amb glassmorfisme d'alt contrast i simuladors en temps real perquè puguis experimentar el sistema de primera mà abans d'escriure la teva primera entrada.",
        "btn-open-sim": "Obrir Simulador",
        "btn-explore-roles": "Explorar Rols",
        "visual-badge-1": "✦ Simulador Interactiu",
        "visual-badge-2": "✦ Arquitectura Neta",
        "visual-title": "Primers Passos",
        "visual-desc": "Aprèn fent clic. Tria el teu rol d'usuari, consulta el canal d'articles, simula la pujada de documents i posa a prova els teus coneixements en temps real.",
        "visual-footer": "Comencem la visita a continuació",
        "roles-eyebrow": "Nivells d'Accés",
        "roles-title": "Defineix les teves Capacitats",
        "roles-desc": "L'Intern Knowledge Portal utilitza seguretat basada en rols per oferir funcionalitats adaptades. Tria un rol a continuació per veure com es modifica la interfície i com s'ajusten els bloquejos.",
        "role-lector": "Lector",
        "role-colaborador": "Col·laborador",
        "role-admin": "Administrador",
        "sim-eyebrow": "Simulador Interactiu",
        "sim-title": "Prova la Maqueta de l'Aplicació en Viu",
        "sim-desc": "Aquest és un espai de treball simulat que reflecteix el frontend de Blazor WASM. Prova de crear articles, explorar comentaris o previsualitzar recursos PDF. Canvia els rols de dalt per desbloquejar accions en temps real!",
        "sim-articles": "Articles",
        "sim-documents": "Documents",
        "sim-admin-panel": "Panell d'Admin",
        "sim-articles-header": "Articles Destacats",
        "sim-btn-new-article": "Nou Article",
        "sim-back-btn": "Tornar a Articles",
        "sim-lock-title": "Accés Restringit",
        "sim-lock-editor-desc": "Escriure i editar articles de coneixement requereix el rol de <strong>Col·laborador</strong> o <strong>Administrador</strong>.",
        "sim-lock-editor-btn": "Canviar a Col·laborador",
        "sim-editor-title": "Crear Nou Article",
        "sim-editor-label-title": "Títol",
        "sim-editor-label-body": "Espai de text enriquit (Simulador Quill WYSIWYG)",
        "sim-editor-cancel": "Cancel·lar",
        "sim-editor-save": "Desar Entrada",
        "sim-doc-header": "Recursos Tècnics PDF",
        "sim-lock-uploader-desc": "La pujada de manuals tècnics requereix privilegis de <strong>Col·laborador</strong> o <strong>Administrador</strong>.",
        "sim-upload-drag": "Arrossega i deixa anar el manual PDF o fes clic per cercar",
        "sim-upload-limit": "PostgreSQL limita les pujades fins a 20MB per optimització",
        "sim-lock-admin-title": "Accés exclusiu d'Administrador",
        "sim-lock-admin-desc": "Canviar els paràmetres d'accés, tokens de privilegis i editar propietats generals del sistema requereix el rol de <strong>Administrador</strong>.",
        "sim-lock-admin-btn": "Canviar a Administrador",
        "sim-admin-title": "Gestor de Privilegis d'Usuari",
        "sim-admin-desc": "Ajusta els permisos i els estats d'autorització dels comptes de l'equip connectats al dipòsit de coneixements.",
        "features-eyebrow": "Arquitectura Tècnica",
        "features-title": "Funcionalitats Principals i Especificacions",
        "features-desc": "Derivats directament dels registres de disseny del PDF, aquests elements formen el marc funcional del Portal de Coneixement.",
        "f1-title": "Escriptura de text enriquit (Quill)",
        "f1-desc": "Permet als editors formatar guies estructurades, inserir enllaços i llistes. Les entrades generen metadades HTML netes.",
        "f2-title": "Manuals tècnics (PostgreSQL Bytea)",
        "f2-desc": "Les guies PDF es converteixen i s'emmagatzemen com a seqüències binàries a la base de dades. Inclou un visor iframe integrat.",
        "f3-title": "Consultes d'alt rendiment",
        "f3-desc": "Dissenyat amb consultes filtrades que mapen categories i etiquetes. Minimitza la latència de cerca de forma instantània.",
        "f4-title": "Notes col·laboratives",
        "f4-desc": "Conté seccions de comentaris actius per element. Fomenta la col·laboració entre interns i mentors per resoldre dubtes.",
        "stack-eyebrow": "Pila de Programari",
        "stack-title": "Mapa de la Pila d'Enginyeria",
        "stack-desc": "Fes clic a qualsevol component per revelar detalls de la seva implementació, endpoints de desplegament o estructures de base de dades.",
        "stack-node-front": "Interfície d'Usuari",
        "stack-node-back": "Motor de Lògica",
        "stack-node-db": "Magatzem de Dades",
        "quiz-eyebrow": "Qüestionari Interactiu",
        "quiz-title": "Posa a prova els teus coneixements!",
        "quiz-desc": "Fins a quin punt coneixes l'Intern Knowledge Portal? Fes aquest test ràpid per verificar la teva preparació per a l'onboarding.",
        "quiz-correct-label": "CORRECTE",
        "quiz-retry": "Tornar a provar",
        "faq-eyebrow": "Respostes Ràpides",
        "faq-title": "Preguntes Freqüents",
        "faq-desc": "Tens alguna pregunta sobre la configuració o els límits de l'Intern Knowledge Portal?",
        "faq-q1": "Quin és el límit de mida de pujada de documents PDF?",
        "faq-a1": "Tot i que les variables BYTEA de PostgreSQL admeten fitxers de fins a 1GB, l'aplicació ha establert un límit de <strong>20MB</strong> per document per garantir velocitat, consultes ràpides i zero retard de càrrega. Aquesta mida és més que suficient per a manuals de 300 a 400 pàgines.",
        "faq-q2": "Qui pot crear o editar articles?",
        "faq-a2": "Només els usuaris registrats com a <strong>Col·laborador</strong> o <strong>Administrador</strong> poden crear o editar entrades. Els lectors tenen accés de només lectura, per bé que poden utilitzar la secció de comentaris per col·laborar i fer preguntes.",
        "faq-q3": "On està desplegat el sistema?",
        "faq-a3": "Per a una major eficiència i escalabilitat, l'aplicació utilitza capes gratuïtes: el backend d'ASP.NET Core s'allotja a <strong>Render</strong>, mentre que els fitxers estàtics compilats de Blazor WebAssembly del frontend es despleguen a <strong>GitHub Pages</strong>.",
        "footer-title": "Manual de l'Intern Knowledge Portal de Siemens",
        "footer-desc": "Un projecte realitzat per Pere Vaquer Sans sota la supervisió de Guillem Alomar Cladera al centre professional de Pau Casesnoves.",
        "footer-nav-header": "Navegació Ràpida",
        "footer-details-header": "Detalls del Sistema",
        "fd-1": "Llenguatge: C# (Blazor WASM / Web API)",
        "fd-2": "Base de dades: PostgreSQL",
        "fd-3": "Desplegament: Render i GitHub Pages",
        "fd-4": "Tema: Editorial Emerald i Gold",
        "footer-copy": "&copy; 2026 Pere Vaquer Sans. Fet amb elegància per a Siemens Advanta Iberia. Inspirat en el sistema de disseny Stitch."
    }
};

function initLanguage() {
    const langBtn = document.getElementById("lang-toggle");
    
    // Default language check
    const savedLang = localStorage.getItem("lang") || "en";
    currentLanguage = savedLang;
    updateLanguageUI(savedLang);

    langBtn.addEventListener("click", () => {
        const nextLang = currentLanguage === "en" ? "ca" : "en";
        currentLanguage = nextLang;
        localStorage.setItem("lang", nextLang);
        updateLanguageUI(nextLang);
    });
}

function updateLanguageUI(lang) {
    document.getElementById("lang-label").textContent = lang.toUpperCase();
    
    // 1. Scan and replace all static elements
    document.querySelectorAll("[data-translate]").forEach(elem => {
        const key = elem.getAttribute("data-translate");
        if (translations[lang] && translations[lang][key]) {
            elem.innerHTML = translations[lang][key];
        }
    });

    // 2. Refresh active dynamic blocks
    if (typeof currentActiveRole !== 'undefined') {
        renderRoleInfo(currentActiveRole);
        syncSimulatorWithRole(currentActiveRole);
    }
    if (document.getElementById("pane-articles").classList.contains("active")) {
        renderArticlesFeed();
    }
    if (document.getElementById("pane-documents").classList.contains("active")) {
        renderDocumentsList();
    }
    
    // Clear and update stack node visualizer details if visible
    const details = document.getElementById("stack-node-details");
    if (details.style.display !== "none" && details.getAttribute("data-active-node")) {
        renderStackNodeDetails(details.getAttribute("data-active-node"));
    }

    // Refresh active quiz questions
    if (typeof currentQuestionIndex !== 'undefined') {
        if (currentQuestionIndex < quizQuestions[lang].length) {
            renderQuestion();
        } else {
            showQuizResults();
        }
    }
}

// ==========================================
// 3. INTERACTIVE USER ROLES TOGGLE
// ==========================================
const roleData = {
    en: {
        lector: {
            title: "Lector (Reader)",
            subtitle: "Perfect for new interns seeking information",
            badgeColor: "#00646e",
            desc: "The Lector role is the default onboarding permission state. It guarantees that new employees, interns, or external project observers can search and absorb all training files and guides without risk of accidental data modification.",
            permissions: [
                "Search and keyword filter all articles",
                "Read knowledge base entries on the dashboard",
                "Preview technical PDFs inside the web reader",
                "Download PDF documents locally",
                "Add questions/notes in the article comment threads"
            ]
        },
        colaborador: {
            title: "Col·laborador (Contributor)",
            subtitle: "Designed for experienced interns and team members",
            badgeColor: "#d4af37",
            desc: "The Col·laborador permission tier is granted to senior interns and permanent developers. It empowers active creators to add value to the database, document fresh workflow checklists, and upload new technical manuals.",
            permissions: [
                "All Lector (Reader) capabilities",
                "Create new rich text knowledge articles",
                "Edit and revise existing articles using Quill",
                "Upload technical PDF manuals (up to 20MB limit)",
                "Collaborate actively in comment logs"
            ]
        },
        admin: {
            title: "Administrador (Admin)",
            subtitle: "System control for mentors and managers",
            badgeColor: "#ba1a1a",
            desc: "The Administrador role provides complete management control over the Intern Knowledge Portal system. System mentors, like Guillem Alomar, use this role to align accounts, check logs, audit document contents, and edit privilege levels.",
            permissions: [
                "All Col·laborador (Contributor) capabilities",
                "Access the secure Admin Panel dashboard",
                "Change user privileges (Lector / Contributor / Admin)",
                "Hard delete outdated articles and entries",
                "Hard delete unauthorized PDF manuals"
            ]
        }
    },
    ca: {
        lector: {
            title: "Lector",
            subtitle: "Ideal per a nous becaris que cerquen informació",
            badgeColor: "#00646e",
            desc: "El rol de Lector és l'estat de permís d'incorporació per defecte. Garanteix que els nous empleats o becaris puguin cercar i absorbir tots els fitxers d'aprenentatge i guies sense risc de modificar dades de forma accidental.",
            permissions: [
                "Cercar i filtrar per paraula clau tots els articles",
                "Llegir entrades de la base de coneixement al tauler",
                "Previsualitzar PDFs tècnics al visor web",
                "Descarregar documents PDF en local",
                "Afegir preguntes/notes als fils de comentaris d'articles"
            ]
        },
        colaborador: {
            title: "Col·laborador",
            subtitle: "Dissenyat per a becaris experimentats i desenvolupadors",
            badgeColor: "#d4af37",
            desc: "El nivell de permís de Col·laborador s'atorga a becaris sèniors i desenvolupadors fixos. Permet als creadors actius aportar valor a la base de dades, redactar guies de processos i pujar nous manuals tècnics.",
            permissions: [
                "Totes les capacitats del rol de Lector",
                "Crear nous articles de coneixement amb text enriquit",
                "Editar i revisar articles existents usant Quill",
                "Pujar manuals tècnics en PDF (fins al límit de 20MB)",
                "Col·laborar activament en els fils de comentaris"
            ]
        },
        admin: {
            title: "Administrador",
            subtitle: "Control del sistema per a mentors i administradors",
            badgeColor: "#ba1a1a",
            desc: "El rol d'Administrador proporciona un control complet de gestió sobre el sistema de l'Intern Knowledge Portal. Els mentors del sistema, com en Guillem Alomar, utilitzen aquest rol per gestionar comptes, auditar continguts i editar nivells de privilegis.",
            permissions: [
                "Totes les capacitats del rol de Col·laborador",
                "Accedir de forma segura al panell de control d'Administrador",
                "Canviar privilegis d'usuari (Lector / Col·laborador / Admin)",
                "Eliminar articles i entrades obsoletes del sistema",
                "Eliminar manuals tècnics en PDF no autoritzats"
            ]
        }
    }
};

let currentActiveRole = "lector";

function initRoles() {
    const tabs = document.querySelectorAll(".role-tab");
    
    // Set default content
    renderRoleInfo("lector");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            const roleKey = tab.getAttribute("data-role");
            currentActiveRole = roleKey;
            
            renderRoleInfo(roleKey);
            syncSimulatorWithRole(roleKey);
        });
    });
}

function renderRoleInfo(roleKey) {
    const pane = document.getElementById("role-display-pane");
    const data = roleData[currentLanguage][roleKey];
    
    pane.style.opacity = 0;
    setTimeout(() => {
        pane.innerHTML = `
            <h3>
                <span class="logo-icon" style="background:${data.badgeColor}; color:white; width:36px; height:36px; font-size:1.1rem; border-radius:10px;">
                    ${roleKey === 'lector' ? 'L' : roleKey === 'colaborador' ? 'C' : 'A'}
                </span> 
                ${data.title}
            </h3>
            <p style="font-weight: 700; color: var(--secondary-gold); font-size: 0.95rem; margin-bottom: 1rem;">${data.subtitle}</p>
            <p style="margin-bottom: 2rem;">${data.desc}</p>
            <h4 style="font-size: 1.1rem; color: var(--primary-emerald); margin-bottom: 1rem;" data-translate="roles-active-grid">${currentLanguage === 'ca' ? 'Gla de permisos actius:' : 'Active Permissions Grid:'}</h4>
            <ul class="permissions-list">
                ${data.permissions.map(p => `<li>${p}</li>`).join("")}
            </ul>
        `;
        pane.style.opacity = 1;
        pane.style.transition = "opacity 0.4s ease";
    }, 200);
}

// ==========================================
// 4. APPLICATION SIMULATOR MECHANICS
// ==========================================
const mockArticles = {
    en: [
        {
            id: 1,
            title: "Getting Started as a New Team Member",
            author: "admin",
            avatarColor: "#e06c75",
            date: "May 12, 2026",
            timeAgo: "5d ago",
            body: "<h2>Welcome aboard!</h2><p>Here are the first steps to get you up to speed at Siemens Advanta Iberia:</p><ol><li>Set up your local engineering workspace.</li><li>Review the uploaded technical guidelines in the Documents tab.</li><li>Familiarize yourself with our C# and Blazor coding standards.</li><li>Introduce yourself in our developer channels!</li></ol><p>If you have any questions or get stuck at any step, don't hesitate to write a comment down below so a mentor can assist you immediately!</p>",
            comments: [
                { author: "Guillem A.", text: "A great summary to kick off onboarding!", time: "4d ago" },
                { author: "Aleix A.", text: "Set up completed smoothly, thanks for the steps!", time: "2d ago" }
            ]
        },
        {
            id: 2,
            title: "Database Tips from the PostgreSQL Guide",
            author: "editor",
            avatarColor: "#98c379",
            date: "May 9, 2026",
            timeAgo: "8d ago",
            body: "<h2>PostgreSQL BYTEA Upload Optimization</h2><p>To store our manuals securely, we utilize PostgreSQL binary BYTEA data properties. Here are some architectural best practices to keep database performance optimal:</p><ul><li><strong>Keep uploads under 20MB</strong>: Larger files generate high query latency. The frontend validates files and prompts users to compress heavy manuals.</li><li><strong>Asynchronous queries</strong>: Always call <code>Task&lt;T&gt;</code> asynchronously in our Blazor repositories to prevent blocking thread execution during binary retrieval.</li><li><strong>File previewer caches</strong>: Utilize memory cache pools for standard manuals to avoid querying PostgreSQL database repeatedly.</li></ul>",
            comments: [
                { author: "Pere V.", text: "Perfect, verified that 20MB limit works robustly.", time: "7d ago" }
            ]
        },
        {
            id: 3,
            title: "Notes on .NET 10 Features",
            author: "editor",
            avatarColor: "#e5c07b",
            date: "May 7, 2026",
            timeAgo: "10d ago",
            body: "<h2>Key .NET 10 & Blazor WASM Performance Improvements</h2><p>Our Intern Knowledge Portal leverages Blazor WebAssembly statically served on GitHub Pages, calling our ASP.NET Core API. The latest compilation tools allow us to achieve:</p><ul><li><strong>Enhanced Ahead-of-Time (AOT) compilation</strong>: Reduces binary sizes by up to 25%, making the portal load instantly on mobile browsers.</li><li><strong>Optimized JSON Serialization</strong>: Faster API responses when receiving rich text entries or comments.</li><li><strong>Reduced Memory Footprint</strong>: Better runtime stability on tablet and desktop clients.</li></ul>",
            comments: []
        }
    ],
    ca: [
        {
            id: 1,
            title: "Primers Passos com a Nou Membre del Team",
            author: "admin",
            avatarColor: "#e06c75",
            date: "12 de Maig, 2026",
            timeAgo: "fa 5 dies",
            body: "<h2>Benvingut a l'equip!</h2><p>Aquests són els primers passos per incorporar-te correctament a Siemens Advanta Iberia:</p><ol><li>Configura el teu espai de treball d'enginyeria en local.</li><li>Revisa les directrius tècniques pujades a la pestanya de Documents.</li><li>Familiaritza't amb els nostres estàndards de codi C# i Blazor.</li><li>Presenta't als nostres canals de desenvolupadors!</li></ol><p>Si tens qualsevol pregunta o et quedes encallat, no dubtis a escriure un comentari a continuació perquè un mentor pugui ajudar-te immediatament!</p>",
            comments: [
                { author: "Guillem A.", text: "Un resum excel·lent per començar l'onboarding!", time: "fa 4 dies" },
                { author: "Aleix A.", text: "Instal·lació completada amb èxit, gràcies per la guia!", time: "fa 2 dies" }
            ]
        },
        {
            id: 2,
            title: "Consells de PostgreSQL i Base de Dades",
            author: "editor",
            avatarColor: "#98c379",
            date: "9 de Maig, 2026",
            timeAgo: "fa 8 dies",
            body: "<h2>Optimització de Pujades BYTEA a PostgreSQL</h2><p>Per emmagatzemar els nostres manuals de manera segura, utilitzem les propietats binàries BYTEA de PostgreSQL. Aquestes són algunes bones pràctiques d'arquitectura per mantenir el rendiment de la base de dades òptim:</p><ul><li><strong>Mantén les pujades per sota de 20MB</strong>: Els fitxers més grans generen alta latència de consulta. El frontend valida els fitxers i demana comprimir els manuals pesats.</li><li><strong>Consultes asíncrones</strong>: Crida sempre a <code>Task&lt;T&gt;</code> de forma asíncrona als repositoris de Blazor per evitar bloquejar el fil d'execució.</li><li><strong>Cachés del previsualitzador de fitxers</strong>: Utilitza memòria caché per als manuals comuns per evitar consultar la base de dades PostgreSQL de forma repetida.</li></ul>",
            comments: [
                { author: "Pere V.", text: "Perfecte, verificat que el límit de 20MB funciona correctament.", time: "fa 7 dies" }
            ]
        },
        {
            id: 3,
            title: "Notes sobre Característiques de .NET 10",
            author: "editor",
            avatarColor: "#e5c07b",
            date: "7 de Maig, 2026",
            timeAgo: "fa 10 dies",
            body: "<h2>Millores de Rendiment Clau de .NET 10 i Blazor WASM</h2><p>L'Intern Knowledge Portal aprofita Blazor WebAssembly servit de forma estàtica a GitHub Pages. Les últimes eines de compilació ens permeten assolir:</p><ul><li><strong>Compilació Ahead-of-Time (AOT) millorada</strong>: Redueix la mida dels binaris fins a un 25%, fent que el portal es carregui a l'instant en navegadors mòbils.</li><li><strong>Serialització JSON Optimitzada</strong>: Respostes d'API més ràpides en rebre entrades o comentaris de text enriquit.</li><li><strong>Empremta de Memòria Reduïda</strong>: Major estabilitat de l'aplicació en dispositius tauleta o escriptori.</li></ul>",
            comments: []
        }
    ]
};

let mockDocuments = [
    { id: 1, name: "Internship_Onboarding_Handbook.pdf", size: "5.2 MB", uploadDate: "May 12, 2026" },
    { id: 2, name: "Siemens_Development_Guidelines.pdf", size: "12.4 MB", uploadDate: "May 09, 2026" },
    { id: 3, name: "PostgreSQL_Database_Schema.pdf", size: "3.8 MB", uploadDate: "May 07, 2026" }
];

function initSimulator() {
    // 1. Sidebar tab switching
    const menuItems = document.querySelectorAll(".sim-menu-item");
    const panes = document.querySelectorAll(".sim-content-pane");
    
    menuItems.forEach(item => {
        item.addEventListener("click", () => {
            menuItems.forEach(m => m.classList.remove("active"));
            item.classList.add("active");
            
            const targetPane = item.getAttribute("data-pane");
            
            panes.forEach(p => p.classList.remove("active"));
            document.getElementById(`pane-${targetPane}`).classList.add("active");
            
            // Auto close document viewer if switching tabs
            if(targetPane !== 'documents') {
                document.getElementById("doc-preview-modal").style.display = "none";
            }
            
            if(targetPane === 'articles') {
                renderArticlesFeed();
            } else if(targetPane === 'documents') {
                renderDocumentsList();
            }
        });
    });

    // 2. Initial state sync and render
    syncSimulatorWithRole("lector");
    renderArticlesFeed();
    renderDocumentsList();

    // 3. New Article Button Trigger
    document.getElementById("btn-create-article").addEventListener("click", () => {
        panes.forEach(p => p.classList.remove("active"));
        document.getElementById("pane-edit-article").classList.add("active");
    });

    document.getElementById("btn-cancel-edit").addEventListener("click", () => {
        panes.forEach(p => p.classList.remove("active"));
        document.getElementById("pane-articles").classList.add("active");
    });

    // 4. Save Article logic
    document.getElementById("article-editor-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const titleVal = document.getElementById("editor-title").value;
        const bodyVal = document.getElementById("editor-body").value.replace(/\n/g, "<br>");
        
        const newArtEn = {
            id: mockArticles.en.length + 1,
            title: titleVal,
            author: currentActiveRole === 'admin' ? 'admin' : 'editor',
            avatarColor: currentActiveRole === 'admin' ? '#e06c75' : '#98c379',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            timeAgo: "Just now",
            body: `<h2>${titleVal}</h2><p>${bodyVal}</p>`,
            comments: []
        };
        const newArtCa = {
            id: mockArticles.ca.length + 1,
            title: titleVal,
            author: currentActiveRole === 'admin' ? 'admin' : 'editor',
            avatarColor: currentActiveRole === 'admin' ? '#e06c75' : '#98c379',
            date: new Date().toLocaleDateString('ca-ES', { month: 'short', day: '2-digit', year: 'numeric' }),
            timeAgo: "Ara mateix",
            body: `<h2>${titleVal}</h2><p>${bodyVal}</p>`,
            comments: []
        };

        mockArticles.en.unshift(newArtEn);
        mockArticles.ca.unshift(newArtCa);
        
        // Reset inputs
        document.getElementById("editor-title").value = "";
        document.getElementById("editor-body").value = "";
        
        // Go back and re-render
        renderArticlesFeed();
        panes.forEach(p => p.classList.remove("active"));
        document.getElementById("pane-articles").classList.add("active");
        
        const alertMsg = currentLanguage === 'ca' 
            ? "S'ha afegit una entrada simulada! El teu article ja està actiu al canal."
            : "Simulated database entry added! Your new article is now active on the feed.";
        alert(alertMsg);
    });

    // 5. Mock Upload document click
    document.getElementById("sim-upload-container").addEventListener("click", (e) => {
        // Only trigger if role allows and didn't click lock button
        if(currentActiveRole === 'lector') return;
        
        const promptText = currentLanguage === 'ca'
            ? "Introdueix un nom de fitxer PDF per a simular la pujada:"
            : "Enter a mock PDF file name to upload:";
        
        const docName = prompt(promptText, "C_Sharp_Style_Guide.pdf");
        if(!docName) return;
        
        if(!docName.toLowerCase().endsWith('.pdf')) {
            const errText = currentLanguage === 'ca'
                ? "Error de seguretat: El sistema només admet desar manuals en format PDF."
                : "Security Error: The system only supports compiling and storing PDF extension guidelines.";
            alert(errText);
            return;
        }

        const randomSize = (Math.random() * 15 + 1).toFixed(1); // 1 to 16 MB
        
        const newDoc = {
            id: mockDocuments.length + 1,
            name: docName,
            size: `${randomSize} MB`,
            uploadDate: new Date().toLocaleDateString(currentLanguage === 'ca' ? 'ca-ES' : 'en-US', { month: 'short', day: '2-digit', year: 'numeric' })
        };

        mockDocuments.unshift(newDoc);
        renderDocumentsList();
        
        const successText = currentLanguage === 'ca'
            ? `Binaris convertits! "${docName}" s'ha registrat correctament a PostgreSQL.`
            : `Binary converted and stored! "${docName}" is successfully registered in PostgreSQL.`;
        alert(successText);
    });
}

// Sync Locked Views & User Profile Labels with Active Manual Role
function syncSimulatorWithRole(roleKey) {
    const avatar = document.getElementById("sim-user-avatar");
    const alias = document.getElementById("sim-user-alias");
    const roleLabel = document.getElementById("sim-user-role-label");
    
    const lockEditor = document.getElementById("lock-editor");
    const lockUploader = document.getElementById("lock-uploader");
    const lockAdmin = document.getElementById("lock-admin");
    const uploaderHeader = document.getElementById("doc-uploader-header");

    const textDict = {
        en: {
            lectorAlias: "Lector Guest",
            lectorRole: "Reader Level",
            colabAlias: "Senior Intern",
            colabRole: "Contributor Level",
            adminAlias: "Mentor Guillem",
            adminRole: "System Admin",
            limitReq: "Upload requires Contributor/Admin",
            selectPrompt: "Select PDF to convert and upload"
        },
        ca: {
            lectorAlias: "Convidat Lector",
            lectorRole: "Nivell Lector",
            colabAlias: "Becari Sènior",
            colabRole: "Nivell Col·laborador",
            adminAlias: "Mentor Guillem",
            adminRole: "Admin del Sistema",
            limitReq: "La pujada requereix ser Col·laborador/Admin",
            selectPrompt: "Tria un PDF per convertir i pujar"
        }
    };

    const strings = textDict[currentLanguage];

    if (roleKey === "lector") {
        avatar.textContent = "L";
        avatar.style.background = "#00646e";
        alias.textContent = strings.lectorAlias;
        roleLabel.textContent = strings.lectorRole;

        lockEditor.style.display = "flex";
        lockUploader.style.display = "flex";
        lockAdmin.style.display = "flex";
        uploaderHeader.textContent = strings.limitReq;
    } 
    else if (roleKey === "colaborador") {
        avatar.textContent = "C";
        avatar.style.background = "#d4af37";
        avatar.style.color = "#003527";
        alias.textContent = strings.colabAlias;
        roleLabel.textContent = strings.colabRole;

        lockEditor.style.display = "none";
        lockUploader.style.display = "none";
        lockAdmin.style.display = "flex";
        uploaderHeader.textContent = strings.selectPrompt;
    } 
    else if (roleKey === "admin") {
        avatar.textContent = "A";
        avatar.style.background = "#ba1a1a";
        avatar.style.color = "white";
        alias.textContent = strings.adminAlias;
        roleLabel.textContent = strings.adminRole;

        lockEditor.style.display = "none";
        lockUploader.style.display = "none";
        lockAdmin.style.display = "none";
        uploaderHeader.textContent = strings.selectPrompt;
    }
}

// Render list of Articles
function renderArticlesFeed() {
    const container = document.getElementById("articles-feed-container");
    container.innerHTML = "";
    
    mockArticles[currentLanguage].forEach((art, index) => {
        const card = document.createElement("div");
        card.className = "sim-card";
        card.innerHTML = `
            <div class="sim-card-meta">
                <div style="display:flex; align-items:center; gap:0.35rem;">
                    <div class="sim-user-avatar" style="width:20px; height:20px; font-size:0.6rem; background:${art.avatarColor}; color:white;">
                        ${art.author.charAt(0).toUpperCase()}
                    </div>
                    <strong>${art.author}</strong>
                </div>
                <span>${art.timeAgo}</span>
            </div>
            <h4>${art.title}</h4>
            <p>${art.body.replace(/<[^>]*>/g, '').substring(0, 100)}...</p>
        `;
        
        card.addEventListener("click", () => {
            openArticleDetails(art, index);
        });
        
        container.appendChild(card);
    });
}

// Open Article Detail Pane
function openArticleDetails(art, index) {
    const panes = document.querySelectorAll(".sim-content-pane");
    const detailContent = document.getElementById("article-detail-content");
    
    panes.forEach(p => p.classList.remove("active"));
    document.getElementById("pane-article-detail").classList.add("active");
    
    const commentsTitle = currentLanguage === 'ca' ? 'Notes col·laboratives' : 'Collaborative Notes';
    const noCommentsText = currentLanguage === 'ca' ? 'Sense comentaris. Afegeix la teva pregunta a sota!' : 'No remarks posted. Add the first question below!';
    const commentPlaceholder = currentLanguage === 'ca' ? 'Escriu una nota o pregunta a un mentor...' : 'Type a note or ask a mentor...';
    const commentPostBtn = currentLanguage === 'ca' ? 'Publicar' : 'Post';

    detailContent.innerHTML = `
        <h2 class="sim-article-title">${art.title}</h2>
        <div class="sim-article-meta">
            ${currentLanguage === 'ca' ? 'Publicat per' : 'Posted by'} <b>${art.author}</b> ${currentLanguage === 'ca' ? 'el' : 'on'} ${art.date} (${art.timeAgo})
        </div>
        <div class="sim-article-body">
            ${art.body}
        </div>
        
        <div class="sim-comments-section">
            <h5>${commentsTitle} (${art.comments.length})</h5>
            <div class="sim-comment-list" id="detail-comments-list">
                ${art.comments.map(c => `
                    <div class="sim-comment">
                        <div class="sim-comment-meta">
                            <span>${c.author}</span>
                            <span style="font-size:0.65rem; color:#6f797a;">${c.time}</span>
                        </div>
                        <p style="font-size:0.8rem; color:#1b1c1c;">${c.text}</p>
                    </div>
                `).join("")}
                ${art.comments.length === 0 ? `<p style="font-size:0.8rem; font-style:italic; color:#6f797a;" id="no-comments-label">${noCommentsText}</p>` : ""}
            </div>
            <div class="sim-comment-input">
                <input type="text" class="sim-input" placeholder="${commentPlaceholder}" id="new-comment-text">
                <button class="sim-btn" id="btn-post-comment" style="padding:0.4rem 1rem;">${commentPostBtn}</button>
            </div>
        </div>
    `;

    document.getElementById("btn-back-to-articles").onclick = () => {
        panes.forEach(p => p.classList.remove("active"));
        document.getElementById("pane-articles").classList.add("active");
    };

    // Comment submission logic
    const postComment = () => {
        const input = document.getElementById("new-comment-text");
        const val = input.value.trim();
        if(!val) return;
        
        let commentAuthor = "";
        if (currentActiveRole === 'admin') {
            commentAuthor = currentLanguage === 'ca' ? 'Mentor Guillem' : 'Mentor Guillem';
        } else if (currentActiveRole === 'colaborador') {
            commentAuthor = currentLanguage === 'ca' ? 'Becari Sènior' : 'Senior Intern';
        } else {
            commentAuthor = currentLanguage === 'ca' ? 'Convidat Lector' : 'Lector Guest';
        }

        const timeString = currentLanguage === 'ca' ? 'Ara mateix' : 'Just now';

        const newC = {
            author: commentAuthor,
            text: val,
            time: timeString
        };
        
        // Save in state (both languages to keep in sync if switching)
        mockArticles.en[index].comments.push(newC);
        mockArticles.ca[index].comments.push(newC);
        
        // Remove empty comments text if any
        const noC = document.getElementById("no-comments-label");
        if(noC) noC.remove();

        const commentDiv = document.createElement("div");
        commentDiv.className = "sim-comment";
        commentDiv.innerHTML = `
            <div class="sim-comment-meta">
                <span>${newC.author}</span>
                <span style="font-size:0.65rem; color:#6f797a;">${newC.time}</span>
            </div>
            <p style="font-size:0.8rem; color:#1b1c1c;">${newC.text}</p>
        `;
        
        document.getElementById("detail-comments-list").appendChild(commentDiv);
        input.value = "";
        
        // Dynamic animation
        commentDiv.style.animation = "fadeIn 0.4s ease";
        
        // Update comments badge number
        const count = document.querySelector(".sim-comments-section h5");
        count.textContent = `${commentsTitle} (${art.comments.length})`;
    };

    document.getElementById("btn-post-comment").onclick = postComment;
    document.getElementById("new-comment-text").onkeydown = (e) => {
        if(e.key === "Enter") postComment();
    };
}

// Render list of Documents
function renderDocumentsList() {
    const list = document.getElementById("sim-doc-list");
    list.innerHTML = "";
    
    mockDocuments.forEach(doc => {
        const row = document.createElement("div");
        row.className = "doc-row";
        
        const deleteBtnText = currentLanguage === 'ca' ? 'Eliminar' : 'Delete';
        const viewBtnText = currentLanguage === 'ca' ? 'Veure' : 'View';
        const uploadedText = currentLanguage === 'ca' ? 'Pujat' : 'Uploaded';

        row.innerHTML = `
            <div class="doc-info">
                <i class="fa-regular fa-file-pdf doc-icon"></i>
                <div>
                    <span class="doc-name">${doc.name}</span>
                    <div style="font-size: 0.7rem; color:#6f797a;">${uploadedText}: ${doc.uploadDate} | Filesize: ${doc.size}</div>
                </div>
            </div>
            <div class="doc-actions">
                <button class="sim-btn" style="padding:0.25rem 0.75rem; font-size:0.75rem;" onclick="viewSimulatedDocument('${doc.name}')">${viewBtnText}</button>
                <button class="sim-btn" style="padding:0.25rem 0.75rem; font-size:0.75rem; background:#ba1a1a;" id="btn-delete-doc-${doc.id}">${deleteBtnText}</button>
            </div>
        `;
        
        list.appendChild(row);
        
        // Delete button listener with permission boundary
        document.getElementById(`btn-delete-doc-${doc.id}`).addEventListener("click", () => {
            if(currentActiveRole !== 'admin') {
                const adminErr = currentLanguage === 'ca'
                    ? "Error de seguretat: Només els administradors estan autoritzats a esborrar binaris permanents de PostgreSQL."
                    : "Security Error: Only administrators are authorized to hard delete files from PostgreSQL bytea memory.";
                alert(adminErr);
                return;
            }
            
            const confirmText = currentLanguage === 'ca'
                ? `Estàs segur que vols eliminar "${doc.name}" de la memòria PostgreSQL permanent?`
                : `Are you sure you want to remove "${doc.name}" from PostgreSQL database permanent logs?`;

            if(confirm(confirmText)) {
                mockDocuments = mockDocuments.filter(d => d.id !== doc.id);
                renderDocumentsList();
                document.getElementById("doc-preview-modal").style.display = "none";
            }
        });
    });
}

function viewSimulatedDocument(name) {
    const modal = document.getElementById("doc-preview-modal");
    const previewTitle = document.getElementById("preview-doc-title");
    const previewText = document.getElementById("preview-iframe-text");
    
    const downloadLabel = currentLanguage === 'ca' ? 'Descarregar' : 'Download';
    const previewLabel = currentLanguage === 'ca' ? 'Flux del visor de PDF simulat via iframe...' : 'Simulated PDF rendering via iframe viewport...';

    modal.style.display = "block";
    previewTitle.innerHTML = `PDF Viewport — ${name} <a href="#" id="btn-download-pdf" class="sim-btn" style="padding:0.15rem 0.5rem; font-size:0.7rem; background:#004a52; margin-left:1rem;"><i class="fa-solid fa-download"></i> ${downloadLabel}</a>`;
    previewText.textContent = previewLabel;
    
    // Highlight effect
    modal.style.animation = "scaleUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards";
    modal.scrollIntoView({ behavior: 'smooth' });
}

// ==========================================
// 5. STACK VISUALIZER CODE BLOCKS
// ==========================================
const stackNodeData = {
    en: {
        frontend: {
            title: "Frontend Shell — Blazor WebAssembly",
            desc: "Compiled entirely into static file arrays (.wasm, .html, .css). Serves the user interface directly on client browsers, which allows zero-cost static hosting on <strong>GitHub Pages</strong>. Performs client-side routing, filtered indexing, and markdown renders seamlessly.",
            code: `// Blazor Webassembly client routing
@page "/dashboard"
@inject HttpClient Http

<h3>Dashboard Feed</h3>

@if (Articles == null) {
    <p>Loading static UI threads...</p>
} else {
    <div class="card-grid">
        @foreach (var article in Articles) {
            <ArticleCard Item="article" />
        }
    </div>
}`
        },
        backend: {
            title: "Backend Core — ASP.NET Core Web API",
            desc: "A secure, robust logic API written in C#. Handles authorization JWT token validation, coordinates data requests, and interacts with PostgreSQL. Deployed efficiently on the <strong>Render</strong> cloud server, managing endpoint traffic under optimized thread execution.",
            code: `// ASP.NET Web API endpoint validation
[HttpPost("upload")]
[Authorize(Roles = "Admin,Contributor")]
public async Task<IActionResult> UploadDocument([FromForm] IFormFile file) 
{
    if (file.Length > 20 * 1024 * 1024) 
        return BadRequest("Payload exceeds hard limit of 20MB.");

    using var memoryStream = new MemoryStream();
    await file.CopyToAsync(memoryStream);
    
    var doc = new Document { FileData = memoryStream.ToArray() };
    await _db.Documents.AddAsync(doc);
    await _db.SaveChangesAsync();

    return Ok();
}`
        },
        database: {
            title: "Database Warehouse — PostgreSQL",
            desc: "A highly robust, normalized data relational engine. Binary records representing PDF manual formats are directly encoded and written as raw sequences in PostgreSQL <strong>BYTEA</strong> tables. Speeds up query executions by utilizing optimized indices.",
            code: `-- PostgreSQL Relational Entity Schema
CREATE TABLE "Documents" (
    "Id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "Title" VARCHAR(255) NOT NULL,
    "FileData" BYTEA NOT NULL,
    "ContentType" VARCHAR(100) NOT NULL,
    "UploadDate" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
        }
    },
    ca: {
        frontend: {
            title: "Interfície d'Usuari — Blazor WebAssembly",
            desc: "Compilat completament en fitxers estàtics (.wasm, .html, .css). Serveix la interfície directament al navegador del client, fet que permet un allotjament estàtic a **GitHub Pages** sense cap cost. Realitza encaminament i renderitzat de dades sense retard.",
            code: `// Enrutament del client Blazor WebAssembly
@page "/dashboard"
@inject HttpClient Http

<h3>Dashboard Feed</h3>

@if (Articles == null) {
    <p>Carregant fils de la interfície...</p>
} else {
    <div class="card-grid">
        @foreach (var article in Articles) {
            <ArticleCard Item="article" />
        }
    </div>
}`
        },
        backend: {
            title: "API de Lògica — ASP.NET Core Web API",
            desc: "Una API de lògica robusta i segura escrita en C#. Gestions de validació de rols JWT, coordinació de dades amb PostgreSQL i processament de binaris. Desplegat a la plataforma de **Render**, gestionant fils asíncrons de forma optimitzada.",
            code: `// Validació d'endpoints d'ASP.NET Web API
[HttpPost("upload")]
[Authorize(Roles = "Admin,Contributor")]
public async Task<IActionResult> UploadDocument([FromForm] IFormFile file) 
{
    if (file.Length > 20 * 1024 * 1024) 
        return BadRequest("L'arxiu supera el límit màxim de 20MB.");

    using var memoryStream = new MemoryStream();
    await file.CopyToAsync(memoryStream);
    
    var doc = new Document { FileData = memoryStream.ToArray() };
    await _db.Documents.AddAsync(doc);
    await _db.SaveChangesAsync();

    return Ok();
}`
        },
        database: {
            title: "Magatzem de Dades — PostgreSQL",
            desc: "Un motor de dades relacional robust. Els manuals en PDF es converteixen i s'emmagatzemen com a binaris en columnes de tipus **BYTEA** a PostgreSQL, aconseguint cerques molt ràpides gràcies a l'optimització d'índexs.",
            code: `-- Esquema de PostgreSQL per a manuals
CREATE TABLE "Documents" (
    "Id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "Title" VARCHAR(255) NOT NULL,
    "FileData" BYTEA NOT NULL,
    "ContentType" VARCHAR(100) NOT NULL,
    "UploadDate" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
        }
    }
};

function initStackVisualizer() {
    const nodes = document.querySelectorAll(".stack-node");
    
    nodes.forEach(node => {
        node.addEventListener("click", () => {
            const key = node.getAttribute("data-node");
            renderStackNodeDetails(key);
        });
    });
}

function renderStackNodeDetails(key) {
    const container = document.getElementById("stack-node-details");
    const data = stackNodeData[currentLanguage][key];
    
    container.style.display = "block";
    container.setAttribute("data-active-node", key); // Track active node for language switch
    
    container.innerHTML = `
        <h3 style="font-size: 1.5rem; color: var(--primary-emerald); margin-bottom: 0.5rem;">${data.title}</h3>
        <p style="margin-bottom: 1.5rem;">${data.desc}</p>
        <div style="background:#1e1e1e; border-radius:10px; padding:1.5rem; position:relative; overflow-x:auto;">
            <div style="position:absolute; top:8px; right:12px; font-size:0.7rem; color:#858585; font-weight:700;">SOURCE CODE</div>
            <pre><code style="font-family:monospace; color:#abb2bf; font-size:0.85rem;">${escapeHtml(data.code)}</code></pre>
        </div>
    `;
    container.scrollIntoView({ behavior: 'smooth' });
}

function escapeHtml(text) {
    return text
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}

// ==========================================
// 6. GAMIFIED SKILL QUIZ
// ==========================================
const quizQuestions = {
    en: [
        {
            q: "What is the primary tech stack used for the frontend client shell?",
            options: ["Blazor WebAssembly", "React JS Framework", "Angular Framework", "Vue JS Framework"],
            correct: 0
        },
        {
            q: "What is the security size limit for technical PDF manual uploads?",
            options: ["10 MB", "20 MB", "100 MB", "1 GB"],
            correct: 1
        },
        {
            q: "Which of the following actions requires Administrador (Admin) permissions?",
            options: ["Upload new documents", "Write article guides", "Modify user account privilege tags", "Ask comments in the articles log"],
            correct: 2
        },
        {
            q: "Where are the compiled static Blazor WASM files hosted for cost-efficiency?",
            options: ["Render Servers", "GitHub Pages", "AWS S3 Instances", "Vercel Hosting"],
            correct: 1
        },
        {
            q: "How does the database encode PDF files inside PostgreSQL tables?",
            options: ["Encrypted VARCHAR hashes", "Text JSON collections", "Binary BYTEA memory rows", "External file system directory links"],
            correct: 2
        }
    ],
    ca: [
        {
            q: "Quina és la tecnologia principal utilitzada per al frontend del client?",
            options: ["Blazor WebAssembly", "Entorn de React JS", "Angular Framework", "Vue JS Framework"],
            correct: 0
        },
        {
            q: "Quin és el límit de seguretat de mida de pujada per als manuals PDF?",
            options: ["10 MB", "20 MB", "100 MB", "1 GB"],
            correct: 1
        },
        {
            q: "Quina de les accions següents requereix permisos d'Administrador?",
            options: ["Pujar nous documents", "Escriure guies d'articles", "Modificar privilegis de comptes d'usuaris", "Afegir comentaris al canal d'articles"],
            correct: 2
        },
        {
            q: "On s'allotgen els fitxers Blazor WASM estàtics per major eficiència de costos?",
            options: ["Servidors de Render", "GitHub Pages", "Instàncies d'AWS S3", "Allotjament de Vercel"],
            correct: 1
        },
        {
            q: "Com codifica la base de dades els fitxers PDF a les taules de PostgreSQL?",
            options: ["Hax de tipus VARCHAR", "Col·leccions de text JSON", "Files binàries de memòria BYTEA", "Enllaços externs al sistema de fitxers"],
            correct: 2
        }
    ]
};

let currentQuestionIndex = 0;
let quizScore = 0;

function initQuiz() {
    renderQuestion();

    document.getElementById("btn-restart-quiz").addEventListener("click", () => {
        currentQuestionIndex = 0;
        quizScore = 0;
        document.getElementById("quiz-results-pane").style.display = "none";
        document.getElementById("quiz-active-pane").style.display = "block";
        renderQuestion();
    });
}

function renderQuestion() {
    const qData = quizQuestions[currentLanguage][currentQuestionIndex];
    
    // UI elements update
    const qLabel = currentLanguage === 'ca' ? 'Pregunta' : 'Question';
    const scoreLabel = currentLanguage === 'ca' ? 'Punts' : 'Score';

    document.getElementById("quiz-question-num").textContent = `${qLabel} ${currentQuestionIndex + 1} de ${quizQuestions[currentLanguage].length}`;
    document.getElementById("quiz-score-indicator").textContent = `${scoreLabel}: ${quizScore}`;
    document.getElementById("quiz-question-text").textContent = qData.q;
    
    const progressPerc = ((currentQuestionIndex) / quizQuestions[currentLanguage].length) * 100;
    document.getElementById("quiz-progress-indicator").style.width = `${progressPerc}%`;
    
    const optionsCont = document.getElementById("quiz-options-container");
    optionsCont.innerHTML = "";
    
    qData.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-option";
        btn.innerHTML = `<span style="color:var(--secondary-gold); font-family:'Playfair Display'; margin-right: 0.5rem;">${idx + 1}.</span> ${opt}`;
        
        btn.addEventListener("click", () => {
            handleAnswerSelection(idx, btn);
        });
        
        optionsCont.appendChild(btn);
    });
}

function handleAnswerSelection(selectedIdx, clickedBtn) {
    const qData = quizQuestions[currentLanguage][currentQuestionIndex];
    const optionsBtns = document.querySelectorAll(".quiz-option");
    
    // Disable further clicks
    optionsBtns.forEach(b => b.disabled = true);
    
    if (selectedIdx === qData.correct) {
        clickedBtn.classList.add("correct");
        quizScore++;
        const scoreLabel = currentLanguage === 'ca' ? 'Punts' : 'Score';
        document.getElementById("quiz-score-indicator").textContent = `${scoreLabel}: ${quizScore}`;
    } else {
        clickedBtn.classList.add("incorrect");
        optionsBtns[qData.correct].classList.add("correct"); // Highlight correct choice
    }
    
    // Stagger transition to next question
    setTimeout(() => {
        currentQuestionIndex++;
        if(currentQuestionIndex < quizQuestions[currentLanguage].length) {
            renderQuestion();
        } else {
            showQuizResults();
        }
    }, 1800);
}

function showQuizResults() {
    document.getElementById("quiz-active-pane").style.display = "none";
    
    const results = document.getElementById("quiz-results-pane");
    results.style.display = "block";
    
    document.getElementById("quiz-score-final").textContent = `${quizScore}/${quizQuestions[currentLanguage].length}`;
    document.getElementById("quiz-progress-indicator").style.width = "100%";
    
    const title = document.getElementById("quiz-verdict-title");
    const desc = document.getElementById("quiz-verdict-desc");
    
    if (currentLanguage === 'ca') {
        if(quizScore === quizQuestions.ca.length) {
            title.textContent = "Puntuació Perfecta! ✦";
            desc.textContent = "Ets un mestre de l'arquitectura i dels rols de seguretat de l'Intern Knowledge Portal.";
        } else if (quizScore >= 3) {
            title.textContent = "Molt Bé! ✦";
            desc.textContent = "Tens una bona comprensió de les bases de dades PostgreSQL i dels nivells d'onboarding.";
        } else {
            title.textContent = "Continua Aprenent!";
            desc.textContent = "Revisa el simulador o llegeix les preguntes freqüents per millorar la teva puntuació.";
        }
    } else {
        if(quizScore === quizQuestions.en.length) {
            title.textContent = "Flawless Score! ✦";
            desc.textContent = "You are a master of the Intern Knowledge Portal system architecture and security roles.";
        } else if (quizScore >= 3) {
            title.textContent = "Well Done! ✦";
            desc.textContent = "You have a solid understanding of the database rules and onboarding levels.";
        } else {
            title.textContent = "Keep Learning!";
            desc.textContent = "Try reviewing the simulator features or read the FAQs below to improve your score.";
        }
    }
}

// ==========================================
// 7. ACCORDION FAQS INTERACTIVE STATES
// ==========================================
function initFAQs() {
    const faqItems = document.querySelectorAll(".faq-item");
    
    faqItems.forEach(item => {
        const trigger = item.querySelector(".faq-trigger");
        trigger.addEventListener("click", () => {
            const isActive = item.classList.contains("active");
            
            // Close other tabs
            faqItems.forEach(i => i.classList.remove("active"));
            
            if(!isActive) {
                item.classList.add("active");
            }
        });
    });
}
