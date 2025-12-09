/*Cette classe représente un projet avec toutes ses informations*/
class Project {
    constructor(title, description, type1, type2, startDate, endDate, link = "", completed = false) {
        this.title = title;
        this.description = description;
        this.type1 = type1;
        this.type2 = type2;
        this.startDate = startDate;
        this.endDate = endDate;
        this.link = link;
        this.completed = completed;
    }
}

/*CLASSE PRINCIPALE DE L'APPLICATION*/
class ProjectApp {
    constructor() {
        /*Récupération des projets depuis le localStorage ou tableau vide*/
        this.projects = JSON.parse(localStorage.getItem("projects")) || [];

        /* Références DOM pour manipuler les éléments*/
        this.list = document.getElementById("projectList");
        this.form = document.getElementById("projectForm");
        this.title = document.getElementById("projectTitle");
        this.desc = document.getElementById("projectDesc");
        this.type1 = document.getElementById("projectType1");
        this.type2 = document.getElementById("projectType2");
        this.startDate = document.getElementById("projectStartDate");
        this.endDate = document.getElementById("projectEndDate");
        this.link = document.getElementById("projectLink");
        this.editIndex = document.getElementById("editIndex");

        /* Statistiques*/
        this.totalEl = document.getElementById("total");
        this.completedEl = document.getElementById("completed");
        this.inProgressEl = document.getElementById("inProgress");

        /* Événement de soumission du formulaire*/
        this.form.addEventListener("submit", e => {
            e.preventDefault();
            this.saveProject();
        });

        /* Affiche les projets au lancement*/
        this.render();
    }
 
    /*MÉTHODE: Sauvegarde dans le localStorage*/
    saveStorage() {
        localStorage.setItem("projects", JSON.stringify(this.projects));
    }

    /*MÉTHODE: Ajouter ou modifier un projet*/
    saveProject() {
        // Vérification des champs obligatoires
        if (
            this.title.value.trim() === "" ||
            this.desc.value.trim() === "" ||
            this.type1.value === "" ||
            this.type2.value === "" ||
            this.startDate.value === "" ||
            this.endDate.value === ""
        ) {
            alert("Tous les champs sauf le lien sont obligatoires !");
            return;
        }

        // Vérification que la date de fin est après la date de début
        if (this.startDate.value > this.endDate.value) {
            alert("La date de fin doit être supérieure à la date de début !");
            return;
        }

        // Création d'un objet Project
        const project = new Project(
            this.title.value,
            this.desc.value,
            this.type1.value,
            this.type2.value,
            this.startDate.value,
            this.endDate.value,
            this.link.value
        );

        /*Si editIndex est rempli, modification*/
        if (this.editIndex.value !== "") {
            this.projects[this.editIndex.value] = project;
            this.editIndex.value = "";
        } else {
            /*Sinon, ajout d'un nouveau projet*/
            this.projects.push(project);
        }

        /*Réinitialisation du formulaire*/
        this.form.reset();
        this.saveStorage();
        this.render();
        /*Fermeture du modal Bootstrap*/
        bootstrap.Modal.getInstance(document.getElementById("projectModal")).hide();
    }

    /* MÉTHODE: Modifier un projet*/
    editProject(index) {
         /*Récupération du projet*/
        const p = this.projects[index];
        /*Remplissage du formulaire avec les données existantes*/
        this.title.value = p.title;
        this.desc.value = p.description;
        this.type1.value = p.type1;
        this.type2.value = p.type2;
        this.startDate.value = p.startDate;
        this.endDate.value = p.endDate;
        this.link.value = p.link || "";
        this.editIndex.value = index;
        /* Ouverture du modal pour modification*/
        new bootstrap.Modal(document.getElementById("projectModal")).show();
    }

    /*MÉTHODE: Supprimer un projet*/
    deleteProject(index) {
        if (confirm("❗ Supprimer ce projet ?")) {
            this.projects.splice(index, 1);
            this.saveStorage();
            this.render();
        }
    }

    /*MÉTHODE: Marquer un projet comme terminé / non terminé*/
    toggleCompleted(index) {
        this.projects[index].completed = !this.projects[index].completed;
        this.saveStorage();
        this.render();
    }

    /*MÉTHODE: Affichage des projets*/
    render() {
        this.list.innerHTML = "";

        this.projects.forEach((p, index) => {
            const div = document.createElement("div");
            div.className = "col-md-6";

            /*HTML de la carte projet*/
            div.innerHTML = `
                <div class="card card-project p-3 shadow-sm border-start border-4 ${p.completed ? 'border-success' : 'border-primary'} h-100">
                    <div class="d-flex justify-content-between align-items-start">
                        <h5 class="${p.completed ? 'text-decoration-line-through text-success' : ''}">${p.title}</h5>
                        <input type="checkbox" ${p.completed ? 'checked' : ''} class="form-check-input mt-1">
                    </div>
                    <p>${p.description}</p>
                    <div class="d-flex justify-content-between mb-2">
                        <span class="badge badge-type1">${p.type1}</span>
                        <span class="badge badge-type2">${p.type2}</span>
                    </div>
                    <div class="mb-2 text-muted">
                        <small><strong>Date de début:</strong> ${p.startDate}</small><br>
                        <small><strong>Date de fin:</strong> ${p.endDate}</small>
                    </div>
                    <div class="mb-2">
                        ${p.link ? `<a href="${p.link}" target="_blank" class="btn-site"><i class="bi bi-link-45deg"></i> Voir le site</a>` : ""}
                    </div>
                    <div class="mt-3 d-flex gap-2">
                        <button class="btn btn-sm btn-warning"><i class="bi bi-pencil-fill"></i> Modifier</button>
                        <button class="btn btn-sm btn-danger"><i class="bi bi-trash-fill"></i> Supprimer</button>
                    </div>
                </div>
            `;

            /*Gestion des boutons et checkbox*/
            div.querySelector(".btn-warning").addEventListener("click", () => this.editProject(index));
            div.querySelector(".btn-danger").addEventListener("click", () => this.deleteProject(index));
            div.querySelector("input[type=checkbox]").addEventListener("change", () => this.toggleCompleted(index));

            this.list.appendChild(div);
        });

        this.updateStats();
    }

    /*MÉTHODE: Mise à jour des stats*/
    updateStats() {
        const total = this.projects.length;
        const completed = this.projects.filter(p => p.completed).length;
        const inProgress = total - completed;

        this.totalEl.textContent = total;
        this.completedEl.textContent = completed;
        this.inProgressEl.textContent = inProgress;
    }
}

/*INITIALISATION DE L'APPLICATION*/
const app = new ProjectApp();
