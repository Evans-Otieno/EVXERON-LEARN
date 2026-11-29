const courses = [
  {
    id: 7,
    name: "Nursing",
    category: "Health Sciences",
    description: "Comprehensive nursing education covering patient care, clinical practice, anatomy, physiology, pharmacology and professional nursing.",
    featured: true
  },
  {
    id: 9,
    name: "Gynecology",
    category: "Medical Sciences",
    description: "Study of the female reproductive system, reproductive health, gynecological conditions, diagnosis and treatment.",
    featured: true
  },
  {
    id: 10,
    name: "Mortuary Science",
    category: "Medical and Forensic Sciences",
    description: "Study of mortuary operations, human anatomy, embalming principles, funeral services, forensic procedures and professional ethics.",
    featured: true
  },
  {
    id: 8,
    name: "Medicine and Surgery",
    category: "Medical Sciences",
    description: "Study of human diseases, diagnosis, clinical medicine, surgical principles, treatment and patient management.",
    featured: true
  },
  {
    id: 20,
    name: "Aeronautical Engineering",
    category: "Engineering",
    description: "Study of aircraft design, aerodynamics, propulsion, flight mechanics, aircraft structures and aviation technology.",
    featured: true
  }
];

const courseList = document.getElementById("courseList");
const courseSearch = document.getElementById("courseSearch");

function displayCourses(items) {
  if (!courseList) return;

  courseList.innerHTML = "";

  if (items.length === 0) {
    courseList.innerHTML = "<p>No matching courses found.</p>";
    return;
  }

  items.forEach(course => {
    const card = document.createElement("article");
    card.className = "course-card";

    card.innerHTML = `
      <div class="featured-badge">★ FEATURED</div>
      <h3>${course.name}</h3>
      <p><strong>${course.category}</strong></p>
      <p>${course.description}</p>
      <a href="course.html?id=${course.id}" class="course-button">
        Explore Course →
      </a>
    `;

    courseList.appendChild(card);
  });
}

if (courseSearch) {
  courseSearch.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase().trim();

    const filteredCourses = courses.filter(course =>
      course.name.toLowerCase().includes(searchTerm) ||
      course.category.toLowerCase().includes(searchTerm) ||
      course.description.toLowerCase().includes(searchTerm)
    );

    displayCourses(filteredCourses);
  });
}

displayCourses(courses);
