const universities = [
  {
    id: "tsinghua",
    name: "Tsinghua University",
    location: "Beijing",
    scholarships: ["CSC Scholarship", "Tsinghua Global Excellence"],
    overview:
      "Leading research university with strong engineering, science, and business programs.",
    programs: ["Engineering", "Computer Science", "Business", "Design"],
  },
  {
    id: "peking",
    name: "Peking University",
    location: "Beijing",
    scholarships: ["CSC Scholarship", "PKU President Scholarship"],
    overview:
      "Comprehensive university offering humanities, science, and interdisciplinary programs.",
    programs: ["Economics", "International Relations", "Life Sciences"],
  },
  {
    id: "fudan",
    name: "Fudan University",
    location: "Shanghai",
    scholarships: ["CSC Scholarship", "Fudan International Students Scholarship"],
    overview:
      "A prestigious institution with a vibrant campus and global partnerships.",
    programs: ["Medicine", "Public Health", "Finance"],
  },
  {
    id: "zhejiang",
    name: "Zhejiang University",
    location: "Hangzhou",
    scholarships: ["CSC Scholarship", "ZJU Scholarship"],
    overview:
      "Known for innovation and technology, with expansive research facilities.",
    programs: ["Data Science", "Artificial Intelligence", "Agriculture"],
  },
];

const universityListEl = document.querySelector("[data-university-list]");
const searchInputEl = document.querySelector("[data-university-search]");
const detailContainerEl = document.querySelector("[data-university-detail]");

function renderUniversityList(list) {
  if (!universityListEl) return;
  if (!list.length) {
    universityListEl.innerHTML =
      "<div class=\"col-12\"><div class=\"alert alert-warning\">No universities match your search.</div></div>";
    return;
  }

  universityListEl.innerHTML = list
    .map(
      (university) => `
      <div class="col-md-6 col-lg-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <span class="badge badge-soft mb-2">${university.location}</span>
            <h5 class="card-title">${university.name}</h5>
            <p class="card-text">${university.overview}</p>
            <a class="btn btn-outline-primary" href="university-detail.html?id=${university.id}">View details</a>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function handleSearch() {
  if (!searchInputEl) return;
  const query = searchInputEl.value.trim().toLowerCase();
  const filtered = universities.filter((university) =>
    [university.name, university.location, ...university.programs]
      .join(" ")
      .toLowerCase()
      .includes(query)
  );
  renderUniversityList(filtered);
}

function renderUniversityDetail() {
  if (!detailContainerEl) return;
  const params = new URLSearchParams(window.location.search);
  const universityId = params.get("id") || universities[0].id;
  const university = universities.find((item) => item.id === universityId);

  if (!university) {
    detailContainerEl.innerHTML =
      "<div class=\"alert alert-danger\">University not found.</div>";
    return;
  }

  detailContainerEl.innerHTML = `
    <div class="card shadow-sm">
      <div class="card-body">
        <div class="d-flex flex-wrap gap-2 mb-3">
          <span class="badge bg-primary">${university.location}</span>
          ${university.scholarships
            .map((scholarship) => `<span class="badge bg-light text-dark">${scholarship}</span>`)
            .join("")}
        </div>
        <h2 class="card-title">${university.name}</h2>
        <p class="card-text">${university.overview}</p>
        <h5 class="mt-4">Top programs</h5>
        <ul>
          ${university.programs.map((program) => `<li>${program}</li>`).join("")}
        </ul>
        <a class="btn btn-primary" href="apply.html">Apply for scholarships</a>
      </div>
    </div>
  `;
}

if (searchInputEl) {
  searchInputEl.addEventListener("input", handleSearch);
}

if (universityListEl) {
  renderUniversityList(universities);
}

if (detailContainerEl) {
  renderUniversityDetail();
}
