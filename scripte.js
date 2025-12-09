/*classe tache classe qui contient les taches*/ 
class Task {
  constructor(title, completed = false) {
    this.title = title;
    this.completed = completed;
  }
}
/*classe TodoApp*/ 
class TodoApp {
  constructor() {
    this.tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    this.taskList = document.getElementById("taskList");
    this.total = document.getElementById("total");
    this.completed = document.getElementById("completed");
    this.inProgress = document.getElementById("inProgress");

    document.getElementById("addTaskBtn").addEventListener("click", () => this.addTask());
    this.render();
  }

  save() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  addTask() {
    const input = document.getElementById("taskInput");
    if (input.value.trim() === "") { alert("Entrez une tâche"); return; }
    this.tasks.push(new Task(input.value));
    input.value = "";
    this.save();
    this.render();
  }

  toggleTask(index) {
    this.tasks[index].completed = !this.tasks[index].completed;
    this.save();
    this.render();
  }

  deleteTask(index) {
    if (confirm("Supprimer cette tâche ?")) {
      this.tasks.splice(index, 1);
      this.save();
      this.render();
    }
  }

  editTask(index) {
    const newTitle = prompt("Modifier la tâche :", this.tasks[index].title);
    if (newTitle !== null && newTitle.trim() !== "") {
      this.tasks[index].title = newTitle;
      this.save();
      this.render();
    }
  }

  updateStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.completed).length;
    const inProgress = total - completed;
    this.total.textContent = total;
    this.completed.textContent = completed;
    this.inProgress.textContent = inProgress;
  }

  render() {
    this.taskList.innerHTML = "";
    this.tasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `
        <div>
          <input type="checkbox" ${task.completed ? "checked" : ""}>
          <span class="${task.completed ? "text-decoration-line-through" : ""}">${task.title}</span>
        </div>
        <div>
          <button class="btn btn-sm btn-warning me-2"><i class="bi bi-pencil"></i></button>
          <button class="btn btn-sm btn-danger"><i class="bi bi-trash"></i></button>
        </div>
      `;
      li.querySelector("input").addEventListener("change", () => this.toggleTask(index));
      li.querySelector(".btn-warning").addEventListener("click", () => this.editTask(index));
      li.querySelector(".btn-danger").addEventListener("click", () => this.deleteTask(index));
      this.taskList.appendChild(li);
    });
    this.updateStats();
  }
}

const app = new TodoApp();

/*classe schedule classe qui contient le programme*/ 

class Schedule {
  constructor(title, date, time, type) {
    this.title = title;
    this.date = date;
    this.time = time;
    this.type = type;
  }
}

class ScheduleApp {
  constructor() {
    this.schedules = JSON.parse(localStorage.getItem("schedules")) || [];
    this.list = document.getElementById("scheduleList");
    this.form = document.getElementById("scheduleForm");

    this.title = document.getElementById("scheduleTitle");
    this.date = document.getElementById("scheduleDate");
    this.time = document.getElementById("scheduleTime");
    this.type = document.getElementById("scheduleType");
    this.editIndex = document.getElementById("editIndex");

    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.saveSchedule();
    });

    this.render();
  }

  saveStorage() {
    localStorage.setItem("schedules", JSON.stringify(this.schedules));
  }

  saveSchedule() {
    const title = this.title.value.trim();
    const date = this.date.value;
    const time = this.time.value;
    const type = this.type.value;

    if (title === "" || date === "" || time === "") {
      alert("Tous les champs sont obligatoires !");
      return;
    }

    if (this.editIndex.value === "") {
      this.schedules.push(new Schedule(title, date, time, type));
    } else {
      const index = this.editIndex.value;
      this.schedules[index] = new Schedule(title, date, time, type);
      this.editIndex.value = "";
    }

    this.form.reset();
    this.saveStorage();
    this.render();
    bootstrap.Modal.getInstance(document.getElementById("scheduleModal")).hide();
  }

  editSchedule(index) {
    const event = this.schedules[index];
    this.title.value = event.title;
    this.date.value = event.date;
    this.time.value = event.time;
    this.type.value = event.type;
    this.editIndex.value = index;
    new bootstrap.Modal(document.getElementById("scheduleModal")).show();
  }

  deleteSchedule(index) {
    if (confirm("Supprimer cet évènement ?")) {
      this.schedules.splice(index, 1);
      this.saveStorage();
      this.render();
    }
  }

  /*Fonction pour formater la date en jj/mm/aaaa*/
  formatDate(dateStr) {
    const d = new Date(dateStr);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }

  render() {
    this.list.innerHTML = "";

    this.schedules.forEach((event, index) => {
      const div = document.createElement("div");
      div.className = "d-flex justify-content-between align-items-center border p-2 rounded";

      div.innerHTML = `
        <div>
          <strong>${event.title}</strong><br>
          <small>${this.formatDate(event.date)} • ${event.time} • ${event.type}</small>
        </div>

        <div>
          <button class="btn btn-sm btn-warning me-2"><i class="bi bi-pencil"></i></button>
          <button class="btn btn-sm btn-danger"><i class="bi bi-trash"></i></button>
        </div>
      `;

      div.querySelector(".btn-warning").addEventListener("click", () => this.editSchedule(index));
      div.querySelector(".btn-danger").addEventListener("click", () => this.deleteSchedule(index));
      this.list.appendChild(div);
    });
  }
}

const scheduleApp = new ScheduleApp();
