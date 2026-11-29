const courseMaterials = {
  1: {
    title: "Computer Science",
    description: "Explore the foundations of computing, programming, algorithms, databases and computer systems.",
    objectives: [
      "Understand the fundamentals of computer science.",
      "Explain computer hardware and software.",
      "Understand algorithms and problem-solving.",
      "Develop basic programming skills.",
      "Understand databases and computer networks."
    ],
    units: [
      {
        title: "Unit 1: Introduction to Computer Science",
        lessons: [
          {
            title: "1.1 Meaning and Scope of Computer Science",
            content: `
Computer Science is the study of computers, computational systems,
information processing and problem-solving using technology.

It covers:
- Programming and software development
- Computer hardware and architecture
- Data structures and algorithms
- Databases and information systems
- Artificial intelligence
- Computer networks and cybersecurity

Importance of Computer Science:
1. Automates repetitive tasks.
2. Supports scientific research.
3. Enables communication and information sharing.
4. Helps organisations manage information.
5. Supports innovation in medicine, engineering and business.

A computer system consists of hardware, software, data and users.
            `
          },
          {
            title: "1.2 Components of a Computer",
            content: `
A computer system has several important components.

1. Input devices
These allow users to enter data.
Examples: keyboard, mouse, scanner and microphone.

2. Processing unit
The Central Processing Unit (CPU) executes instructions.
Its major components include:
- Arithmetic Logic Unit (ALU)
- Control Unit (CU)
- Registers

3. Memory
RAM temporarily stores data and instructions currently in use.
ROM stores instructions that are retained when power is off.

4. Storage
Examples include hard disk drives, solid-state drives and flash drives.

5. Output devices
These present processed information.
Examples: monitor, printer and speakers.

The basic information-processing cycle is:
Input → Processing → Output → Storage
            `
          },
          {
            title: "1.3 Hardware and Software",
            content: `
Hardware refers to the physical components of a computer.

Examples:
- Motherboard
- Processor
- Keyboard
- Monitor
- Storage devices

Software refers to programs and instructions that tell a computer
what to do.

Two major categories are:

1. System software
Examples: Windows, Linux, Android and device drivers.

2. Application software
Examples: web browsers, word processors and spreadsheets.

Hardware and software depend on each other to make a computer useful.
            `
          }
        ]
      },
      {
        title: "Unit 2: Introduction to Programming",
        lessons: [
          {
            title: "2.1 What Is Programming?",
            content: `
Programming is the process of writing instructions that a computer
can execute to perform tasks.

A programming language provides rules and structures for writing
these instructions.

Examples:
- Python
- Java
- C
- C++
- JavaScript

A program commonly follows this process:
1. Receive input.
2. Process the input.
3. Produce output.

Example in Python:

name = input("Enter your name: ")
print("Welcome", name)

This program receives a name and displays a welcome message.
            `
          },
          {
            title: "2.2 Variables and Data Types",
            content: `
A variable is a named storage location used to hold a value.

Example in Python:

student = "Evance"
age = 20
marks = 85.5
is_registered = True

Common data types include:

String: text, such as "Computer Science"
Integer: whole numbers, such as 25
Float: decimal numbers, such as 8.5
Boolean: True or False

Choosing appropriate data types helps a program handle information
correctly.
            `
          },
          {
            title: "2.3 Conditional Statements and Loops",
            content: `
Conditional statements allow a program to make decisions.

Example:

marks = 70

if marks >= 50:
    print("Pass")
else:
    print("Fail")

Loops repeat instructions.

A for loop:

for number in range(1, 6):
    print(number)

A while loop repeats while its condition remains true.
            `
          }
        ]
      },
      {
        title: "Unit 3: Algorithms and Problem Solving",
        lessons: [
          {
            title: "3.1 Understanding Algorithms",
            content: `
An algorithm is a finite sequence of clear steps used to solve
a problem or complete a task.

Characteristics of a good algorithm:
- It has clearly defined inputs.
- Its instructions are unambiguous.
- It produces an expected output.
- It terminates after a finite number of steps.
- Its steps are practical to execute.

Example: Finding the larger of two numbers.

1. Start.
2. Read A and B.
3. Compare A and B.
4. Display the larger number.
5. Stop.
            `
          },
          {
            title: "3.2 Flowcharts and Pseudocode",
            content: `
A flowchart represents an algorithm using standard symbols.

Common symbols:
- Oval: Start or end.
- Rectangle: Process.
- Parallelogram: Input or output.
- Diamond: Decision.
- Arrow: Direction of flow.

Pseudocode describes program logic using simple,
structured language without requiring a specific programming syntax.

Example:

START
INPUT age
IF age >= 18
  DISPLAY "Adult"
ELSE
  DISPLAY "Minor"
END IF
STOP
            `
          }
        ]
      },
      {
        title: "Unit 4: Databases and Computer Networks",
        lessons: [
          {
            title: "4.1 Database Fundamentals",
            content: `
A database is an organised collection of information.

A Database Management System (DBMS) is software used to create,
store, retrieve and manage data.

Examples include MySQL, PostgreSQL and SQLite.

A relational database organises information into tables.
Tables contain rows and columns.

A primary key uniquely identifies a record.
A foreign key connects related tables.

SQL is commonly used to manage relational databases.
            `
          },
          {
            title: "4.2 Computer Networking",
            content: `
A computer network is a group of connected devices that
communicate and share resources.

Types of networks:
- PAN: Personal Area Network.
- LAN: Local Area Network.
- MAN: Metropolitan Area Network.
- WAN: Wide Area Network.

Important networking devices include routers, switches and access points.

Common concepts include IP addresses, protocols, bandwidth
and network security.
            `
          }
        ]
      },
      {
        title: "Unit 5: Computer Security and Ethics",
        lessons: [
          {
            title: "5.1 Computer Security",
            content: `
Computer security protects computer systems, networks and data
from unauthorised access, damage and disruption.

Important principles:
- Confidentiality: information is accessed only by authorised people.
- Integrity: information remains accurate and trustworthy.
- Availability: systems and information remain accessible when needed.

Good security practices include strong passwords, software updates,
backups and multi-factor authentication.
            `
          },
          {
            title: "5.2 Computer Ethics",
            content: `
Computer ethics concerns responsible use of technology.

Important topics include:
- Respecting privacy.
- Protecting intellectual property.
- Avoiding unauthorised access.
- Preventing plagiarism.
- Using information responsibly.
- Respecting digital rights and applicable laws.
            `
          }
        ]
      }
    ],
    assessments: [
      "Explain five areas covered by Computer Science.",
      "Differentiate between hardware and software.",
      "Describe the functions of the CPU.",
      "Write a simple algorithm for calculating the average of three numbers.",
      "Explain the difference between RAM and ROM.",
      "Define a database and explain the role of a DBMS."
    ],
    references: [
      {
        name: "CS50 – Introduction to Computer Science",
        url: "https://cs50.harvard.edu/x/"
      },
      {
        name: "Python Official Documentation",
        url: "https://docs.python.org/3/"
      },
      {
        name: "MIT OpenCourseWare",
        url: "https://ocw.mit.edu/"
      },
      {
        name: "MDN Web Docs",
        url: "https://developer.mozilla.org/"
      }
    ]
  }
};

const courseTitles = {
  1: "Computer Science",
  2: "Data Science",
  3: "Computer Forensics",
  4: "Cybersecurity",
  5: "Software Engineering",
  6: "Artificial Intelligence",
  7: "Nursing",
  8: "Medicine and Surgery",
  9: "Gynecology",
  10: "Mortuary Science",
  11: "Pharmacy",
  12: "Medical Laboratory Science",
  13: "Public Health",
  14: "Civil Engineering",
  15: "Mechanical Engineering",
  16: "Electrical Engineering",
  17: "Chemical Engineering",
  18: "Computer Engineering",
  19: "Aviation Management",
  20: "Aeronautical Engineering",
  21: "Aircraft Maintenance Engineering",
  22: "Air Traffic Management",
  23: "Business Administration",
  24: "Accounting and Finance",
  25: "Economics",
  26: "Entrepreneurship",
  27: "Law",
  28: "Psychology",
  29: "Agricultural Science",
  30: "Environmental Science"
};

const courseId = new URLSearchParams(window.location.search).get("id");
const course = courseMaterials[courseId];

const titleElement = document.getElementById("courseTitle");
const descriptionElement = document.getElementById("courseDescription");
const objectivesElement = document.getElementById("objectives");
const unitsElement = document.getElementById("courseUnits");
const lessonElement = document.getElementById("lessonContent");
const assessmentsElement = document.getElementById("assessments");
const referencesElement = document.getElementById("references");

function addText(parent, tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  parent.appendChild(element);
}

function showLesson(lesson) {
  lessonElement.replaceChildren();

  addText(lessonElement, "h3", lesson.title);
  const paragraph = document.createElement("p");
  paragraph.style.whiteSpace = "pre-line";
  paragraph.textContent = lesson.content;
  lessonElement.appendChild(paragraph);
}

function showCourse() {
  const name = course
    ? course.title
    : courseTitles[courseId];

  if (!name) {
    titleElement.textContent = "Course not found";
    descriptionElement.textContent =
      "Please return to the course catalogue and select a valid course.";
    return;
  }

  titleElement.textContent = name;
  descriptionElement.textContent = course
    ? course.description
    : "This course is part of the EVXERON LEARN university learning programme. Its detailed lecture notes, practical activities and assessments will be added progressively.";

  if (!course) {
    addText(unitsElement, "p",
      "Detailed learning materials for this course are being prepared.");
    return;
  }

  course.objectives.forEach(item => {
    addText(objectivesElement, "li", item);
  });

  course.units.forEach((unit, index) => {
    const section = document.createElement("section");
    addText(section, "h3", unit.title);

    unit.lessons.forEach(lesson => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = lesson.title;
      button.addEventListener("click", () => showLesson(lesson));
      section.appendChild(button);
    });

    unitsElement.appendChild(section);

    if (index === 0 && unit.lessons.length > 0) {
      showLesson(unit.lessons[0]);
    }
  });

  course.assessments.forEach(item => {
    addText(assessmentsElement, "li", item);
  });

  course.references.forEach(reference => {
    const link = document.createElement("a");
    link.href = reference.url;
    link.textContent = reference.name;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    referencesElement.appendChild(link);
    referencesElement.appendChild(document.createElement("br"));
  });
}

showCourse();
