/* ============================================================
   main.js — Logique partagée du Portfolio BTS SIO SLAM
   ============================================================ */

/**
 * Marque le lien de navigation actif selon la page courante.
 * Appelle cette fonction dans chaque page avec l'ID du lien actif.
 * @param {string} navId  — ex: "nav-home"
 */
function setActiveNav(navId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    const active = document.getElementById(navId);
    if (active) active.classList.add('active');
}

/* ============================================================
   CV : téléchargement
   ============================================================ */
function downloadCV() {
    // Remplacer "cv-ranya.pdf" par le vrai chemin de ton CV
    const link = document.createElement('a');
    link.href = 'assets/cv-ranya.pdf';
    link.download = 'CV_Ranya_SIO_SLAM.pdf';
    link.click();
}

/* ============================================================
   Formulaire de contact : feedback visuel
   ============================================================ */
function handleContact(event) {
    event.preventDefault();
    const btn = event.target.querySelector('[type="submit"]');
    const originalHTML = btn.innerHTML;

    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Envoi en cours…';

    // Simule l'envoi (remplace par un vrai fetch/FormData si besoin)
    setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-circle-check me-2"></i>Message envoyé !';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

        setTimeout(() => {
            btn.disabled = false;
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            event.target.reset();
        }, 3000);
    }, 1500);
}

/* ============================================================
   Filtre de projets (projects.html)
   ============================================================ */
function filterProjects(category) {
    // Mise à jour des boutons de filtre
    document.querySelectorAll('[id^="filter-"]').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.getElementById('filter-' + category);
    if (activeBtn) activeBtn.classList.add('active');

    // Affichage / masquage des cartes
    document.querySelectorAll('.project-card').forEach(card => {
        const cardCategory = card.dataset.category;
        const show = (category === 'all') || (cardCategory === category);
        card.style.display = show ? '' : 'none';
        card.style.animation = show ? 'fadeIn 0.3s ease-in-out' : '';
    });
}

/* ============================================================
   Modal de détail de projet (projects.html)
   ============================================================ */
const projectData = {
    gsb: {
        title: "Fiche E4 — Application GSB Frais",
        content: `
            <div class="mb-4">
                <h6 class="text-white fw-bold"><i class="fa-solid fa-circle-info text-primary me-2"></i>Contexte</h6>
                <p>Le laboratoire Galaxy Swiss Bourdin (GSB) souhaite optimiser la gestion des fiches de frais déclarées par ses visiteurs médicaux au cours de leurs déplacements.</p>
            </div>
            <div class="mb-4">
                <h6 class="text-white fw-bold"><i class="fa-solid fa-gears text-primary me-2"></i>Réalisation technique</h6>
                <p>Développement d'une application web <strong>MVC en PHP natif</strong> avec :</p>
                <ul>
                    <li>Sécurisation des requêtes SQL via PDO (protection injections)</li>
                    <li>Gestion des rôles utilisateurs (Visiteur / Comptable) avec sessions PHP</li>
                    <li>Interface responsive Bootstrap 5</li>
                </ul>
            </div>
            <div>
                <h6 class="text-white fw-bold"><i class="fa-solid fa-list-check text-primary me-2"></i>Compétences validées</h6>
                <span class="badge bg-secondary p-2 me-1 mb-1">C1.1 — Patrimoine applicatif</span>
                <span class="badge bg-secondary p-2 me-1 mb-1">C1.3 — Présence en ligne</span>
                <span class="badge bg-secondary p-2 me-1 mb-1">C1.5 — Mise à disposition de service</span>
            </div>
        `
    },
    cvven: {
        title: "Fiche E4 — Plateforme CVVEN Booking",
        content: `
            <div class="mb-4">
                <h6 class="text-white fw-bold"><i class="fa-solid fa-circle-info text-primary me-2"></i>Contexte</h6>
                <p>Gestion des gîtes de vacances et hébergements d'événements professionnels pour l'association CVVEN.</p>
            </div>
            <div class="mb-4">
                <h6 class="text-white fw-bold"><i class="fa-solid fa-gears text-primary me-2"></i>Réalisation technique</h6>
                <p>Application de bureau robuste en <strong>C# WPF</strong> reliée à une base MySQL centralisée :</p>
                <ul>
                    <li>Conception du MCD/MLD et modélisation de la base de données</li>
                    <li>Interface graphique WPF avec MVVM pattern</li>
                    <li>Gestion des réservations et conflits de planning</li>
                    <li>Versioning sur GitHub avec branches et pull requests</li>
                </ul>
            </div>
            <div>
                <h6 class="text-white fw-bold"><i class="fa-solid fa-list-check text-primary me-2"></i>Compétences validées</h6>
                <span class="badge bg-secondary p-2 me-1 mb-1">C1.1 — Patrimoine applicatif</span>
                <span class="badge bg-secondary p-2 me-1 mb-1">C1.4 — Travail en mode projet</span>
                <span class="badge bg-secondary p-2 me-1 mb-1">C1.5 — Mise à disposition de service</span>
            </div>
        `
    },
    stage1: {
        title: "Fiche E4 — Refonte de Plateforme (Stage 1ère année)",
        content: `
            <div class="mb-4">
                <h6 class="text-white fw-bold"><i class="fa-solid fa-circle-info text-primary me-2"></i>Contexte</h6>
                <p>Mission de refonte et d'optimisation du site vitrine d'une structure locale, incluant la sécurisation de l'infrastructure.</p>
            </div>
            <div class="mb-4">
                <h6 class="text-white fw-bold"><i class="fa-solid fa-gears text-primary me-2"></i>Réalisation technique</h6>
                <ul>
                    <li>Optimisation des performances (score Lighthouse +40 pts)</li>
                    <li>Implémentation d'une API REST sécurisée</li>
                    <li>Audit et correction de failles OWASP (XSS, CSRF)</li>
                    <li>Migration et mise à jour WordPress + plugins</li>
                </ul>
            </div>
            <div>
                <h6 class="text-white fw-bold"><i class="fa-solid fa-list-check text-primary me-2"></i>Compétences validées</h6>
                <span class="badge bg-secondary p-2 me-1 mb-1">C1.1 — Patrimoine applicatif</span>
                <span class="badge bg-secondary p-2 me-1 mb-1">C1.2 — Gestion des incidents</span>
                <span class="badge bg-secondary p-2 me-1 mb-1">C1.3 — Présence en ligne</span>
            </div>
        `
    },
    bot: {
        title: "Projet Personnel — Bot Discord Automatisé",
        content: `
            <div class="mb-4">
                <h6 class="text-white fw-bold"><i class="fa-solid fa-circle-info text-primary me-2"></i>Contexte</h6>
                <p>Développement personnel d'un bot Discord intelligent pour automatiser la modération et remonter des métriques système en temps réel.</p>
            </div>
            <div class="mb-4">
                <h6 class="text-white fw-bold"><i class="fa-solid fa-gears text-primary me-2"></i>Réalisation technique</h6>
                <ul>
                    <li>Bot Python avec library discord.py et asyncio</li>
                    <li>Intégration d'APIs publiques (météo, crypto, système)</li>
                    <li>Base de données SQLite pour la persistance des logs</li>
                    <li>Commandes slash + système de permissions par rôle</li>
                </ul>
            </div>
            <div>
                <h6 class="text-white fw-bold"><i class="fa-solid fa-list-check text-primary me-2"></i>Technologies</h6>
                <span class="badge bg-secondary p-2 me-1 mb-1">Python 3.11</span>
                <span class="badge bg-secondary p-2 me-1 mb-1">discord.py</span>
                <span class="badge bg-secondary p-2 me-1 mb-1">SQLite</span>
                <span class="badge bg-secondary p-2 me-1 mb-1">REST APIs</span>
            </div>
        `
    }
};

function showProjectDetails(projectId) {
    const project = projectData[projectId];
    if (!project) return;

    document.getElementById('projectModalTitle').textContent = project.title;
    document.getElementById('projectModalBody').innerHTML = project.content;

    const modal = new bootstrap.Modal(document.getElementById('projectModal'));
    modal.show();
}
