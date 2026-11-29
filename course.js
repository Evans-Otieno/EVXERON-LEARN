const courseFiles = {
  1: "computerscience",
  2: "datascience",
  3: "computerforensics",
  4: "cybersecurity",
  5: "softwareengineering",
  6: "artificialintelligence",
  7: "nursing",
  8: "medicineandsurgery",
  9: "gynecology",
  10: "mortuaryscience",
  11: "pharmacy",
  12: "medicallaboratoryscience",
  13: "publichealth",
  14: "civilengineering",
  15: "mechanicalengineering",
  16: "electricalengineering",
  17: "chemicalengineering",
  18: "computerengineering",
  19: "aviationmanagement",
  20: "aeronauticalengineering",
  21: "aircraftmaintenanceengineering",
  22: "airtrafficmanagement",
  23: "businessadministration",
  24: "accountingandfinance",
  25: "economics",
  26: "entrepreneurship",
  27: "law",
  28: "psychology",
  29: "agriculturalscience",
  30: "environmentalscience"
};

const params = new URLSearchParams(window.location.search);
const courseId = params.get("id");
const fileKey = courseFiles[courseId];

const titleElement = document.getElementById("courseTitle");
const descriptionElement = document.getElementById("courseDescription");
const objectivesElement = document.getElementById("objectives");
const unitsElement = document.getElementById("courseUnits");
const lessonElement = document.getElementById("lessonContent");
const assessmentsElement = document.getElementById("assessments");
const referencesElement = document.getElementById("references");

function showMessage(element, message) {
  if (element) element.textContent = message;
}

function loadCourse() {
  if (!fileKey) {
    showMessage(titleElement, "Course Not Found");
    showMessage(descriptionElement, "Please return to the course catalogue.");
    return;
  }

  const script = document.createElement("script");
  script.src = `${fileKey}.js`;

  script.onload = displayCourse;

  script.onerror = function () {
    showMessage(titleElement, "Course Could Not Load");
    showMessage(
      descriptionElement,
      `Please check that ${fileKey}.js exists in your repository.`
    );
  };

  document.body.appendChild(script);
}

function displayCourse() {
  const materials = window.EVXERON_MATERIALS?.[fileKey];

  if (!materials) {
    showMessage(titleElement, "Course Materials Not Found");
    return;
  }

  showMessage(titleElement, materials.title);
  showMessage(
    descriptionElement,
    `${materials.title} - ${materials.level}. Explore the course units and lessons below.`
  );

  if (objectivesElement) {
    objectivesElement.innerHTML = `
      <li>Understand the foundations of ${materials.title}.</li>
      <li>Study the topics covered in each course unit.</li>
      <li>Develop relevant academic and practical knowledge.</li>
      <li>Prepare for further study and course assessments.</li>
    `;
  }

  unitsElement.innerHTML = "";

  let lessonNumber = 0;

  materials.units.forEach((unit, unitIndex) => {
    const unitContainer = document.createElement("section");
    unitContainer.className = "course-unit";

    const heading = document.createElement("h3");
    heading.textContent = `Unit ${unitIndex + 1}: ${unit.title}`;
    unitContainer.appendChild(heading);

    unit.lessons.forEach((lesson) => {
      lessonNumber++;

      const button = document.createElement("button");
      button.className = "lesson-button";
      button.textContent = `${lessonNumber}. ${lesson}`;

      button.addEventListener("click", () => {
        displayLesson(unit.title, lesson, unitIndex + 1);
      });

      unitContainer.appendChild(button);
    });

    unitsElement.appendChild(unitContainer);
  });

  showMessage(
    assessmentsElement,
    "Course quizzes, assignments and examinations will be added as the full learning materials are developed."
  );

  showMessage(
    referencesElement,
    "Academic textbooks, research papers and recommended learning resources will be added to the individual lessons."
  );

  if (materials.units.length > 0 && materials.units[0].lessons.length > 0) {
    displayLesson(
      materials.units[0].title,
      materials.units[0].lessons[0],
      1
    );
  }
}

function displayLesson(unitTitle, lessonTitle, unitNumber) {
  lessonElement.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = lessonTitle;

  const unitHeading = document.createElement("h3");
  unitHeading.textContent = `Unit ${unitNumber}: ${unitTitle}`;

  const message = document.createElement("p");
  message.textContent =
    "This lesson is currently part of the course outline. Detailed university-level lecture notes, explanations, examples, practical activities, references and review questions will be added during the learning-material development stage.";

  lessonElement.appendChild(unitHeading);
  lessonElement.appendChild(heading);
  lessonElement.appendChild(message);
}

if (unitsElement && lessonElement) {
  loadCourse();
} else {
  console.error("Course page elements are missing from course.html.");
}
