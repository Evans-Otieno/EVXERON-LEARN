const courses = [
  {id:1,name:"Computer Science",category:"Computing",description:"Programming, algorithms, computer systems and computational theory."},
  {id:2,name:"Data Science",category:"Computing",description:"Statistics, data analysis, Python and machine learning."},
  {id:3,name:"Computer Forensics",category:"Computing",description:"Digital investigations, evidence collection and cybercrime."},
  {id:4,name:"Cybersecurity",category:"Computing",description:"Network security, cryptography and information protection."},
  {id:5,name:"Software Engineering",category:"Computing",description:"Software design, testing, development and maintenance."},
  {id:6,name:"Artificial Intelligence",category:"Computing",description:"Machine learning, neural networks and intelligent systems."},
  {id:7,name:"Nursing",category:"Health Sciences",description:"Patient care, anatomy, physiology and nursing practice."},
  {id:8,name:"Medicine and Surgery",category:"Health Sciences",description:"Human health, diseases, diagnosis and medical science."},
  {id:9,name:"Gynecology",category:"Health Sciences",description:"Female reproductive health and gynecological sciences."},
  {id:10,name:"Mortuary Science",category:"Health Sciences",description:"Mortuary management, anatomy and postmortem care."},
  {id:11,name:"Pharmacy",category:"Health Sciences",description:"Medicines, pharmacology and pharmaceutical sciences."},
  {id:12,name:"Medical Laboratory Science",category:"Health Sciences",description:"Clinical laboratory testing and diagnostic techniques."},
  {id:13,name:"Public Health",category:"Health Sciences",description:"Disease prevention, epidemiology and community health."},
  {id:14,name:"Civil Engineering",category:"Engineering",description:"Structures, roads, bridges and construction."},
  {id:15,name:"Mechanical Engineering",category:"Engineering",description:"Machines, mechanics, thermodynamics and manufacturing."},
  {id:16,name:"Electrical Engineering",category:"Engineering",description:"Electricity, circuits, electronics and power systems."},
  {id:17,name:"Chemical Engineering",category:"Engineering",description:"Chemical processes, industrial production and materials."},
  {id:18,name:"Computer Engineering",category:"Engineering",description:"Computer hardware, embedded systems and digital electronics."},
  {id:19,name:"Aviation Management",category:"Aviation",description:"Airline operations, airport management and aviation safety."},
  {id:20,name:"Aeronautical Engineering",category:"Aviation",description:"Aircraft design, aerodynamics and propulsion."},
  {id:21,name:"Aircraft Maintenance Engineering",category:"Aviation",description:"Aircraft inspection, maintenance systems and airworthiness."},
  {id:22,name:"Air Traffic Management",category:"Aviation",description:"Air navigation, flight coordination and airspace management."},
  {id:23,name:"Business Administration",category:"Business",description:"Management, leadership and organizational strategy."},
  {id:24,name:"Accounting and Finance",category:"Business",description:"Financial reporting, accounting and financial management."},
  {id:25,name:"Economics",category:"Business",description:"Microeconomics, macroeconomics and economic analysis."},
  {id:26,name:"Entrepreneurship",category:"Business",description:"Business creation, innovation and enterprise development."},
  {id:27,name:"Law",category:"Social Sciences",description:"Legal systems, constitutional law and jurisprudence."},
  {id:28,name:"Psychology",category:"Social Sciences",description:"Human behaviour, cognition and mental processes."},
  {id:29,name:"Agricultural Science",category:"Agriculture",description:"Crop science, soil management and animal production."},
  {id:30,name:"Environmental Science",category:"Environment",description:"Ecology, conservation and environmental management."}
];

const courseList = document.getElementById("courseList");
const courseSearch = document.getElementById("courseSearch");

function displayCourses(items) {
  courseList.innerHTML = "";

  if (items.length === 0) {
    courseList.innerHTML = "<p>No courses found. Try another search.</p>";
    return;
  }

  items.forEach(course => {
    const card = document.createElement("article");
    card.className = "course-card";

    const title = document.createElement("h3");
    title.textContent = course.name;

    const category = document.createElement("p");
    category.textContent = course.category;

    const description = document.createElement("p");
    description.textContent = course.description;

    const link = document.createElement("a");
    link.href = `course.html?id=${course.id}`;
    link.textContent = "Explore Course →";

    card.append(title, category, description, link);
    courseList.appendChild(card);
  });
}

courseSearch.addEventListener("input", () => {
  const query = courseSearch.value.toLowerCase().trim();

  const filtered = courses.filter(course =>
    course.name.toLowerCase().includes(query) ||
    course.category.toLowerCase().includes(query) ||
    course.description.toLowerCase().includes(query)
  );

  displayCourses(filtered);
});

displayCourses(courses);
