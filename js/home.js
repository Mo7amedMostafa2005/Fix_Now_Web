const techGrid = document.getElementById("techGrid");

function renderTechnicians() {
  for (let i = 0; i < techniciansData.length; i++) {
    const tech = techniciansData[i]; 

    const card = document.createElement("div");
    card.className = "tech-card";

    const imageTag = tech.image
      ? `<img src="${tech.image}" alt="${tech.name}" />`
      : "";

    card.innerHTML = `
      <div class="tech-img-box">
        ${imageTag}
      </div>
      <div>
        <p class="tech-specialty">${tech.specialty}</p>
        <h3>${tech.name}</h3>
      </div>
      <p class="tech-meta">Rating: ${tech.rating} • ${tech.experience}</p>
    `;

    card.addEventListener("click", function () {
      localStorage.setItem("selectedTechnicianId", tech.id);

<<<<<<< HEAD
      window.location.href = "tech.page";
=======
      window.location.href = tech.page;
>>>>>>> feature/login-signup
    });

    techGrid.appendChild(card);
  }
}

renderTechnicians();