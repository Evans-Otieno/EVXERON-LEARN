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

function addText(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.appendChild(element);
  return element;
}

function addList(parent, heading, items) {
  if (!items || !items.length) return;

  addText(parent, "h3", heading);

  const list = document.createElement("ul");

  items.forEach(item => {
    addText(list, "li", item);
  });

  parent.appendChild(list);
}

function displayLesson(unitTitle, lesson, unitNumber) {
  lessonElement.innerHTML = "";

  const lessonTitle =
    typeof lesson === "string" ? lesson : lesson.title;

  addText(
    lessonElement,
    "h3",
    `Unit ${unitNumber}: ${unitTitle}`
  );

  addText(lessonElement, "h2", lessonTitle);

  if (typeof lesson === "string") {
    addText(
      lessonElement,
      "p",
      "Detailed learning materials for this lesson will be added during course development."
    );
    return;
  }

  addList(
    lessonElement,
    "Learning Objectives",
    lesson.objectives
  );

  if (lesson.content) {
    addText(lessonElement, "h3", "Lecture Notes");

    lesson.content.forEach(paragraph => {
      addText(lessonElement, "p", paragraph);
    });
  }

  addList(
    lessonElement,
    "Examples",
    lesson.examples
  );

  addList(
    lessonElement,
    "Practical Activities",
    lesson.practical
  );

  addList(
    lessonElement,
    "Revision Questions",
    lesson.questions
  );

  addList(
    lessonElement,
    "Suggested Answers",
    lesson.answers
  );

  addList(
    lessonElement,
    "References and Further Reading",
    lesson.references
  );
}

function displayCourse() {
  const materials = window.EVXERON_MATERIALS?.[fileKey];

  if (!materials) {
    titleElement.textContent = "Course Materials Not Found";
    return;
  }

  titleElement.textContent = materials.title;

  descriptionElement.textContent =
    `${materials.title} - ${materials.level}.`;

  objectivesElement.innerHTML = "";

  [
    `Understand the foundations of ${materials.title}.`,
    "Develop theoretical and practical knowledge.",
    "Apply concepts to real-world situations.",
    "Evaluate problems using academic knowledge."
  ].forEach(objective => {
    addText(objectivesElement, "li", objective);
  });

  unitsElement.innerHTML = "";

  materials.units.forEach((unit, index) => {
    const section = document.createElement("section");
    section.className = "course-unit";

    addText(
      section,
      "h3",
      `Unit ${index + 1}: ${unit.title}`
    );

    unit.lessons.forEach(lesson => {
      const button = document.createElement("button");
      button.className = "lesson-button";

      const lessonTitle =
        typeof lesson === "string" ? lesson : lesson.title;

      button.textContent = lessonTitle;

      button.addEventListener("click", () => {
        displayLesson(unit.title, lesson, index + 1);
      });

      section.appendChild(button);
    });

    unitsElement.appendChild(section);
  });

  assessmentsElement.textContent =
    "Course assessments will be developed alongside the detailed lessons.";

  referencesElement.textContent =
    "Recommended textbooks, academic publications and trusted learning resources will be added to each lesson.";

  if (materials.units.length && materials.units[0].lessons.length) {
    displayLesson(
      materials.units[0].title,
      materials.units[0].lessons[0],
      1
    );
  }
}

if (fileKey && unitsElement && lessonElement) {
  const script = document.createElement("script");

  script.src = `${fileKey}.js`;

  script.onload = displayCourse;

  script.onerror = () => {
    titleElement.textContent = "Course Could Not Load";
    descriptionElement.textContent =
      `Check that ${fileKey}.js exists in the repository's main folder.`;
  };

  document.body.appendChild(script);
} else {
  titleElement.textContent = "Course Not Found";
}
