const distritosLima = ["Ancón", "Ate", "Barranco", "Breña", "Carabayllo", "Chaclacayo", "Chorrillos", "Cieneguilla", "Comas", "El Agustino", "Independencia", "Jesús María", "La Molina", "La Victoria", "Lima Cercado", "Lince", "Los Olivos", "Lurigancho-Chosica", "Lurín", "Magdalena del Mar", "Miraflores", "Pachacámac", "Pucusana", "Pueblo Libre", "Puente Piedra", "Punta Hermosa", "Punta Negra", "Rímac", "San Bartolo", "San Borja", "San Isidro", "San Juan de Lurigancho", "San Juan de Miraflores", "San Luis", "San Martín de Porres", "San Miguel", "Santa Anita", "Santa María del Mar", "Santa Rosa", "Santiago de Surco", "Surquillo", "Villa El Salvador", "Villa María del Triunfo"];

const availableSlots = [
    { id: 1, cost: 65, location: "San Miguel", time: "4:30 pm", doctor: "Erik" },
    { id: 2, cost: 78, location: "San Miguel", time: "8:00 am", doctor: "Clara" },
    { id: 3, cost: 79, location: "Breña", time: "7:30 pm", doctor: "Teo" },
    { id: 4, cost: 110, location: "San Isidro", time: "8:30 am", doctor: "Fidel" },
    { id: 5, cost: 70, location: "Miraflores", time: "10:00 am", doctor: "Sofía" },
    { id: 6, cost: 68, location: "Los Olivos", time: "5:15 pm", doctor: "Mateo" },
    { id: 7, cost: 85, location: "Santiago de Surco", time: "6:30 pm", doctor: "Valeria" },
    { id: 8, cost: 60, location: "San Juan de Lurigancho", time: "9:00 am", doctor: "Luis" },
    { id: 9, cost: 75, location: "Jesús María", time: "3:45 pm", doctor: "Camila" },
    { id: 10, cost: 82, location: "San Borja", time: "11:30 am", doctor: "Andrés" }
];

document.addEventListener("DOMContentLoaded", () => {
    populateLimaDistricts();
    renderAvailableBookings();
    renderLimaDistrictChips();
});

function switchPortalRole(role) {
    const isDoctor = role === "doctor";
    document.getElementById("role-btn-patient").classList.toggle("active", !isDoctor);
    document.getElementById("role-btn-doctor").classList.toggle("active", isDoctor);
    document.getElementById("patient-subtabs").classList.toggle("hidden", isDoctor);
    document.getElementById("doctor-subtabs").classList.toggle("hidden", !isDoctor);
    document.getElementById("sidebar-menu-patient").classList.toggle("hidden", isDoctor);
    document.getElementById("sidebar-menu-doctor").classList.toggle("hidden", !isDoctor);
    document.getElementById("footer-patient-card").classList.toggle("hidden", isDoctor);
    document.getElementById("footer-doctor-card").classList.toggle("hidden", !isDoctor);
    document.getElementById("sidebar-portal-subtitle").textContent = isDoctor ? "Portal de Doctores" : "Portal de Pacientes";
    switchScreen(isDoctor ? "screen-2" : "screen-1");
}

function switchScreen(screenId) {
    document.querySelectorAll(".screen-view").forEach(sec => sec.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
    document.querySelectorAll(".screen-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.target === screenId));

    if (screenId === "screen-1") {
        document.getElementById("patient-avatar-img").src = "assets/img/avatar-yanet.svg";
        document.getElementById("patient-username").textContent = "Yanet B.";
        document.getElementById("patient-userrole").textContent = "Paciente · Jornada Completa";
        setActivePatientNav("p-nav-reservas");
    } else if (screenId === "screen-3") {
        document.getElementById("patient-avatar-img").src = "assets/img/avatar-kiara.svg";
        document.getElementById("patient-username").textContent = "Kiara B.";
        document.getElementById("patient-userrole").textContent = "Paciente · Organizada";
        setActivePatientNav("p-nav-reservas");
    } else if (screenId === "screen-2") {
        document.querySelectorAll("#sidebar-menu-doctor .nav-item").forEach(el => el.classList.remove("active"));
        document.getElementById("footer-doctor-card").classList.add("profile-focused");
    }
    document.getElementById("filter-popover").classList.remove("open");
}

function setActivePatientNav(navId) {
    document.querySelectorAll("#sidebar-menu-patient .nav-item").forEach(el => el.classList.remove("active"));
    const target = document.getElementById(navId);
    if (target) target.classList.add("active");
}

function handlePatientNav(event, section) {
    event.preventDefault();
    setActivePatientNav(event.currentTarget.id);
    if (section === "reservas") showToast("Sección Paciente: Mis reservas");
    else if (section === "ubicacion") openModal("modal-lima-locations");
    else if (section === "doctores") showToast("Listado de doctores disponibles en Lima.");
    else if (section === "horario") showToast("Horarios de atención de 7:00 AM a 9:00 PM.");
    else if (section === "calendario") showToast("Calendario de tus citas médicas.");
}

function handleDoctorNav(event, section) {
    event.preventDefault();
    document.getElementById("footer-doctor-card").classList.remove("profile-focused");
    document.querySelectorAll("#sidebar-menu-doctor .nav-item").forEach(el => el.classList.remove("active"));
    event.currentTarget.classList.add("active");
    if (section === "ubicacion") { openModal("modal-lima-locations"); return; }
    const doctorLabels = {
        reservas: "Agenda de pacientes reservados con Dr. Erik.",
        horario: "Configuración de turnos médicos del Dr. Erik.",
        doctores: "Directorio de colegas especialistas.",
        calendario: "Calendario quirúrgico y de consultas."
    };
    showToast(doctorLabels[section] || "Sección Doctor");
}

function populateLimaDistricts() {
    const filterLoc = document.getElementById("filter-location");
    const bookingLoc = document.getElementById("booking-loc");
    distritosLima.forEach(distrito => {
        const opt1 = document.createElement("option");
        opt1.value = distrito;
        opt1.textContent = distrito;
        filterLoc.appendChild(opt1);

        const opt2 = document.createElement("option");
        opt2.value = distrito;
        opt2.textContent = distrito;
        if (distrito === "San Miguel") opt2.selected = true;
        bookingLoc.appendChild(opt2);
    });
}

function renderLimaDistrictChips(filterText = "") {
    const grid = document.getElementById("lima-districts-grid");
    grid.innerHTML = "";
    const filtered = distritosLima.filter(d => d.toLowerCase().includes(filterText.toLowerCase()));
    filtered.forEach(distrito => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "district-chip";
        btn.textContent = "📍 " + distrito;
        btn.onclick = () => {
            closeModal("modal-lima-locations");
            switchPortalRole("patient");
            switchScreen("screen-3");
            document.getElementById("filter-location").value = distrito;
            applyAvailableFilters();
            showToast(`Filtrando reservas disponibles en: ${distrito}, Lima`);
        };
        grid.appendChild(btn);
    });
}

function filterDistrictPills() {
    renderLimaDistrictChips(document.getElementById("lima-search-input").value);
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add("open");
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove("open");
}

window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-backdrop")) e.target.classList.remove("open");
});

let bookingCounter = 1;
function submitNewBooking(event) {
    event.preventDefault();
    bookingCounter++;
    const doc = document.getElementById("booking-doc").value;
    const loc = document.getElementById("booking-loc").value;
    const time = document.getElementById("booking-time").value;
    const topic = document.getElementById("booking-topic").value;

    const tbody = document.querySelector("#yanet-bookings-table tbody");
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td><strong>${bookingCounter}</strong></td>
        <td>${loc}</td>
        <td><strong>${doc}</strong></td>
        <td>${topic}</td>
        <td>
            <button class="btn-outline-cyan" onclick="event.stopPropagation(); selectReservationRow(${bookingCounter}, '${loc}', '${doc}', '${topic}', '${time}', '10/12/2026')">
                Seleccionar
            </button>
        </td>
    `;
    tr.onclick = () => selectReservationRow(bookingCounter, loc, doc, topic, time, "10/12/2026");
    tbody.appendChild(tr);

    document.getElementById("yanet-count-pill").textContent = `${bookingCounter} Reservas Confirmadas`;
    selectReservationRow(bookingCounter, loc, doc, topic, time, "10/12/2026");
    closeModal("modal-create-booking");
    switchScreen("screen-1");
    showToast(`¡Reserva #${bookingCounter} creada con Dr. ${doc} en ${loc}, Lima!`);
}

function selectReservationRow(num, loc, doc, topic, time, date) {
    document.getElementById("detail-num").textContent = `Reserva ${num}`;
    document.getElementById("detail-time").textContent = time;
    document.getElementById("detail-date").textContent = date;
    document.getElementById("detail-doc").textContent = `${doc} · ${loc}`;
}

function markMessagesRead() {
    document.querySelectorAll(".badge-count").forEach(b => b.textContent = "0");
    closeModal("modal-messages");
    showToast("Mensajes marcados como leídos.");
}

function toggleSection(btn, contentId) {
    const body = document.getElementById(contentId);
    const isOpen = body.classList.toggle("open");
    btn.setAttribute("aria-expanded", isOpen);
}

function submitDoctorReview(event) {
    event.preventDefault();
    const author = document.getElementById("rev-author").value;
    const text = document.getElementById("rev-text").value;
    const grid = document.getElementById("doctor-comments-list");
    const article = document.createElement("article");
    article.className = "comment-card";
    article.innerHTML = `
        <div class="comment-header">
            <img src="assets/img/avatar-kiara.svg" alt="Avatar de ${author}" class="comment-avatar-img">
            <div>
                <h4>${author}</h4>
                <span class="comment-date">Paciente verificado · Reciente</span>
            </div>
            <span class="comment-stars" aria-label="5 de 5 estrellas">★★★★★</span>
        </div>
        <p class="comment-body">"${text}"</p>
    `;
    grid.prepend(article);
    closeModal("modal-add-review");
    showToast("¡Comentario enviado al perfil del Dr. Erick Bazque!");
}

function toggleFilterPopover() {
    document.getElementById("filter-popover").classList.toggle("open");
}

function renderAvailableBookings(data = availableSlots) {
    const tbody = document.getElementById("available-bookings-tbody");
    tbody.innerHTML = "";
    if (data.length === 0) {
        const selectedDist = document.getElementById("filter-location").value;
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; padding: 22px;">
                    No hay turnos disponibles en <strong>${selectedDist}</strong>.
                    <button class="btn-outline-cyan" style="margin-left:10px;" onclick="openModal('modal-create-booking')">
                        Crear reserva en ${selectedDist} +
                    </button>
                </td>
            </tr>`;
        return;
    }
    data.forEach((item, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${index + 1}</strong></td>
            <td><span class="price-pill">S/ ${item.cost}</span></td>
            <td>${item.location}</td>
            <td><strong>${item.time}</strong></td>
            <td>${item.doctor}</td>
            <td>
                <button class="btn-outline-cyan" onclick="quickBookFromAvailable('${item.doctor}', '${item.location}', '${item.time}', ${item.cost})">
                    Elegir cita
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function applyAvailableFilters() {
    const sortOrder = document.getElementById("filter-cost-sort").value;
    const locationFilter = document.getElementById("filter-location").value;
    let filtered = [...availableSlots];
    if (locationFilter !== "all") filtered = filtered.filter(slot => slot.location === locationFilter);
    filtered.sort((a, b) => sortOrder === "asc" ? a.cost - b.cost : b.cost - a.cost);
    document.getElementById("active-filter-badge").textContent =
        `Orden: ${sortOrder === "asc" ? "Menor a mayor costo" : "Mayor a menor costo"} · Distrito: ${locationFilter === "all" ? "Todos (Lima)" : locationFilter}`;
    renderAvailableBookings(filtered);
}

function resetAvailableFilters() {
    document.getElementById("filter-cost-sort").value = "asc";
    document.getElementById("filter-location").value = "all";
    applyAvailableFilters();
    showToast("Filtros restablecidos.");
}

function quickBookFromAvailable(doctor, location, time, cost) {
    document.getElementById("booking-loc").value = location;
    showToast(`Cita seleccionada con ${doctor} (${location} · ${time}) por S/ ${cost}.`);
    openModal("modal-create-booking");
}

function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}
