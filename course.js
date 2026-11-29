/* EVXERON LEARN - COMPLETE COURSE SYSTEM */
(() => {
"use strict";

const courses = {
"7": {
title: "Nursing",
field: "Health Sciences",
description: "University-level nursing education covering professional practice, patient care, anatomy, clinical assessment and patient safety.",
objectives: [
"Explain the role and responsibilities of a professional nurse.",
"Apply the nursing process to patient care.",
"Describe anatomy and physiology of major body systems.",
"Apply infection prevention and patient safety principles.",
"Demonstrate ethical communication and patient-centred care."
],
units: [
{
title: "Foundations of Professional Nursing",
lessons: [
["Introduction to Nursing",
"Nursing combines scientific knowledge, clinical skills, advocacy and compassionate care. Nurses work in hospitals, communities, schools and other health settings. Their responsibilities include health promotion, disease prevention, patient assessment, treatment support, rehabilitation and education.",
"Discuss five responsibilities of a professional nurse."],
["Ethics and Professional Conduct",
"Important ethical principles include autonomy, beneficence, non-maleficence and justice. Nurses must respect patient choices, protect confidentiality, maintain professional boundaries and work within their competence. They should report safety concerns and seek supervision when necessary.",
"Explain four ethical principles using nursing examples."],
["History and Development of Nursing",
"Modern nursing developed through advances in sanitation, observation, scientific education and organised healthcare. Nursing education now includes clinical practice, research, leadership, public health and evidence-based care.",
"Describe important developments in modern nursing."]
]
},
{
title: "Human Anatomy and Physiology",
lessons: [
["Organisation of the Human Body",
"The human body is organised into cells, tissues, organs and organ systems. Cells are the basic structural and functional units. Tissues form organs, while organs work together in systems. Homeostasis maintains stable internal conditions necessary for survival.",
"Draw a diagram showing the levels of body organisation."],
["The Cardiovascular System",
"The cardiovascular system consists of the heart, blood and blood vessels. The heart pumps blood through pulmonary and systemic circulation. Blood transports oxygen, nutrients, hormones and waste products. Nurses monitor pulse, blood pressure, circulation and signs of cardiovascular deterioration.",
"Explain the pathway of blood through the heart."],
["The Respiratory System",
"The respiratory system enables gas exchange. Air passes through the nose, pharynx, larynx, trachea, bronchi and lungs. Oxygen enters the bloodstream through alveoli while carbon dioxide is removed. Respiratory assessment includes rate, effort, oxygen saturation and breath sounds.",
"Explain how gaseous exchange occurs in the alveoli."],
["The Nervous System",
"The nervous system coordinates body activities. The central nervous system consists of the brain and spinal cord. The peripheral nervous system connects the central nervous system to the body. It controls sensation, movement, reflexes and many automatic functions.",
"Differentiate the central and peripheral nervous systems."],
["Digestive and Urinary Systems",
"The digestive system breaks down food and absorbs nutrients. The urinary system filters blood, regulates fluid balance and removes waste through the kidneys, ureters, bladder and urethra.",
"Describe the functions of the kidneys and digestive tract."]
]
},
{
title: "Nursing Assessment and the Nursing Process",
lessons: [
["Patient Assessment",
"Patient assessment involves collecting subjective information from the patient and objective information through observation, examination and investigations. Nurses assess symptoms, medical history, medication, allergies, vital signs and functional needs.",
"Prepare a patient assessment checklist."],
["The Nursing Process",
"The nursing process involves assessment, nursing diagnosis or problem identification, planning, implementation and evaluation. It provides a structured method for individualised patient care.",
"Explain the five stages of the nursing process."],
["Vital Signs",
"Vital signs commonly include temperature, pulse, respiratory rate, blood pressure, oxygen saturation and pain assessment. Measurements must be accurate and interpreted in the context of the patient's condition.",
"Explain the importance of monitoring vital signs."]
]
},
{
title: "Infection Prevention and Patient Safety",
lessons: [
["Principles of Infection Prevention",
"Infection prevention includes hand hygiene, standard precautions, appropriate protective equipment, environmental cleaning and safe handling of clinical waste. These measures protect patients, healthcare workers and visitors.",
"Describe the importance of standard precautions."],
["Hand Hygiene and Personal Protective Equipment",
"Hand hygiene reduces transmission of microorganisms. Gloves, masks, gowns and eye protection are selected according to the exposure risk. Gloves do not replace hand hygiene.",
"Demonstrate the correct principles of hand hygiene."],
["Medication Safety",
"Medication safety involves verifying the patient, medicine, dose, route, time, documentation, indication and response. Nurses must check allergies, clarify unclear orders and report medication incidents.",
"Discuss measures that prevent medication errors."]
]
}
],
assessment: [
"Explain the ethical principles of nursing.",
"Describe the organisation of the human body.",
"Explain the functions of the cardiovascular system.",
"Describe the five stages of the nursing process.",
"Discuss standard precautions.",
"Explain the importance of accurate nursing documentation."
],
exam: [
"SECTION A: Define nursing, autonomy, beneficence, homeostasis and patient advocacy.",
"SECTION B: Discuss the nursing process and its application in patient care.",
"SECTION C: Explain the anatomy and functions of the cardiovascular and respiratory systems.",
"SECTION D: Discuss infection prevention, medication safety and professional ethics."
],
references: [
"International Council of Nurses. ICN Code of Ethics for Nurses.",
"World Health Organization. WHO Guidelines on Hand Hygiene in Health Care.",
"Potter and Perry. Fundamentals of Nursing.",
"OpenStax. Anatomy and Physiology.",
"Relevant national nursing practice and professional regulations."
]
},

"9": {
title: "Gynecology",
field: "Medical Sciences",
description: "Study of the female reproductive system, menstrual health, reproductive disorders, prevention and clinical assessment.",
objectives: [
"Describe female reproductive anatomy and physiology.",
"Explain the menstrual cycle.",
"Recognise common gynaecological disorders.",
"Discuss reproductive health and contraception.",
"Explain screening and prevention of reproductive cancers."
],
units: [
{
title: "Female Reproductive Anatomy",
lessons: [
["Internal Reproductive Organs",
"The internal reproductive organs include the ovaries, uterine tubes, uterus, cervix and vagina. The ovaries produce oocytes and reproductive hormones. The uterine tubes provide the usual site of fertilisation. The uterus supports implantation and pregnancy.",
"Draw and label the female reproductive organs."],
["External Reproductive Organs",
"The external genital structures are collectively called the vulva. They include the labia majora, labia minora, clitoris and vestibule. These structures provide protection, sensation and support for reproductive and sexual functions.",
"Identify the external reproductive structures and their functions."]
]
},
{
title: "Menstrual Cycle and Hormonal Regulation",
lessons: [
["The Menstrual Cycle",
"The menstrual cycle involves coordinated hormonal changes involving the hypothalamus, pituitary gland and ovaries. The cycle includes follicular development, ovulation and the luteal phase. The endometrium changes in preparation for possible pregnancy.",
"Explain the phases of the menstrual cycle."],
["Hormonal Regulation",
"Follicle-stimulating hormone and luteinising hormone are produced by the pituitary gland. Oestrogen and progesterone are produced mainly by the ovaries. These hormones regulate follicular development, ovulation and endometrial changes.",
"Describe the functions of oestrogen and progesterone."]
]
},
{
title: "Common Gynaecological Disorders",
lessons: [
["Dysmenorrhoea",
"Dysmenorrhoea refers to painful menstruation. It may occur without an underlying pelvic disorder or be associated with conditions such as endometriosis. Severe, persistent or newly developing pain requires clinical assessment.",
"Discuss causes and assessment of painful menstruation."],
["Polycystic Ovary Syndrome",
"PCOS is a hormonal and metabolic condition that may involve irregular ovulation, androgen excess and polycystic ovarian morphology. Symptoms can include irregular periods, acne and excess hair growth. Diagnosis requires clinical assessment.",
"Describe common features of PCOS."],
["Endometriosis",
"Endometriosis involves tissue similar to the uterine lining growing outside the uterus. It may cause pelvic pain, painful periods, pain during intercourse and fertility difficulties.",
"Explain the possible effects of endometriosis."]
]
},
{
title: "Reproductive Health and Prevention",
lessons: [
["Contraceptive Methods",
"Contraceptive methods include barrier methods, hormonal methods, intrauterine devices, fertility-awareness methods and permanent methods. Choice should be voluntary and based on individual needs, preferences and clinical suitability.",
"Compare major contraceptive methods."],
["Sexually Transmitted Infections",
"Sexually transmitted infections can affect reproductive health. Prevention includes appropriate testing, condom use, vaccination where available, treatment and partner services. Confidentiality and non-judgemental communication are essential.",
"Explain measures used to prevent sexually transmitted infections."],
["Cervical Cancer Prevention",
"Persistent infection with high-risk human papillomavirus is the main cause of cervical cancer. HPV vaccination and appropriate screening programmes reduce risk and support early detection.",
"Explain the importance of HPV vaccination and cervical screening."]
]
}
],
assessment: [
"Describe the female reproductive organs.",
"Explain the hormonal regulation of menstruation.",
"Discuss dysmenorrhoea and endometriosis.",
"Explain the features of PCOS.",
"Discuss reproductive health education and contraception."
],
exam: [
"SECTION A: Define ovulation, menstruation, endometriosis, PCOS and dysmenorrhoea.",
"SECTION B: Explain the menstrual cycle and hormonal regulation.",
"SECTION C: Discuss common gynaecological disorders and their clinical features.",
"SECTION D: Discuss reproductive health education, contraception and cervical cancer prevention."
],
references: [
"Berek and Novak's Gynecology.",
"World Health Organization. Cervical Cancer Prevention Guidance.",
"American College of Obstetricians and Gynecologists. Clinical Guidance.",
"OpenStax. Anatomy and Physiology."
]
},
"10": {
title: "Mortuary Science",
field: "Medical and Forensic Sciences",
description: "University-level introduction to mortuary operations, human anatomy, post-mortem changes, preservation, forensic procedures and professional ethics.",
objectives: [
"Explain the principles and scope of mortuary science.",
"Describe human anatomy and post-mortem changes.",
"Apply occupational safety and infection prevention principles.",
"Explain identification, documentation and chain of custody.",
"Discuss preservation, funeral services and bereavement support."
],
units: [
{
title: "Introduction to Mortuary Science",
lessons: [
["History and Scope of Mortuary Science",
"Mortuary science combines anatomy, pathology, preservation science, public health, funeral service and forensic awareness. Professionals may work in hospital mortuaries, funeral homes, forensic facilities and academic institutions. The work requires technical knowledge, discipline, respect and ethical responsibility.",
"Discuss the major areas of mortuary science."],
["Professional Ethics and Responsibilities",
"Mortuary professionals must respect the dignity of the deceased, protect family privacy, follow legal requirements and maintain accurate records. Cultural and religious practices should be respected where possible while observing safety and applicable law.",
"Explain five ethical responsibilities of a mortuary professional."]
]
},
{
title: "Human Anatomy and Post-Mortem Changes",
lessons: [
["Human Anatomy for Mortuary Practice",
"Human anatomy studies the structures of the body. Important areas include the skeletal, muscular, cardiovascular, respiratory, digestive, nervous and urinary systems. Knowledge of anatomical regions supports identification, handling and professional communication.",
"Describe the major body systems and their functions."],
["Changes After Death",
"Post-mortem changes include algor mortis, which is cooling; livor mortis, which is dependent blood settling; rigor mortis, which is stiffening; and decomposition. Their development is affected by environmental temperature, clothing, body condition and other factors. These changes cannot provide an exact time of death on their own.",
"Differentiate algor mortis, livor mortis and rigor mortis."],
["Decomposition",
"Decomposition is the breakdown of body tissues after death through autolysis and microbial activity. Environmental conditions such as temperature, humidity, insects and access to oxygen affect its progression. Understanding these processes is important in mortuary and forensic practice.",
"Discuss environmental factors affecting decomposition."]
]
},
{
title: "Mortuary Operations and Safety",
lessons: [
["Receiving and Identification",
"Receiving a deceased person requires authorised documentation, verification of identity, accurate recording and secure handling. Identification checks must follow facility procedures. Any discrepancy should be resolved before further processing.",
"Develop a checklist for receiving a deceased person."],
["Storage and Release Procedures",
"Mortuary storage requires suitable environmental conditions, monitoring, security and traceable records. Release must follow authorisation and identity verification procedures. Documentation should identify who handled or transferred the deceased and when.",
"Explain why traceability is important in mortuary operations."],
["Infection Prevention and Occupational Safety",
"Mortuary work may involve biological, chemical, ergonomic and physical hazards. Risk assessment, standard precautions, hand hygiene, appropriate PPE, safe lifting, ventilation and cleaning help protect workers. Staff must receive appropriate training before handling hazardous materials.",
"Prepare an occupational risk assessment for a mortuary."]
]
},
{
title: "Preservation and Forensic Practice",
lessons: [
["Principles of Preservation",
"Preservation aims to delay decomposition and prepare the deceased for viewing, transfer or other authorised purposes. Different methods are used according to professional requirements and local regulations. Chemical procedures require specialised training, appropriate ventilation and protective equipment.",
"Explain the purpose and safety considerations of preservation."],
["Forensic Mortuary Practice",
"Forensic mortuary practice supports investigations into sudden, suspicious or unexplained deaths. Identification, documentation, evidence protection and authorised procedures are essential. Staff must avoid unauthorised disturbance of potential evidence.",
"Explain the role of a mortuary in forensic investigations."],
["Chain of Custody",
"Chain of custody is the documented history of possession and handling of evidence. Records identify each person who receives or transfers an item, the date and time, and the reason for transfer. It helps protect evidential integrity.",
"Construct a sample chain-of-custody record."]
]
}
],
assessment: [
"Define mortuary science and explain its scope.",
"Discuss the ethical responsibilities of mortuary personnel.",
"Differentiate the main post-mortem changes.",
"Explain the importance of identification and documentation.",
"Discuss infection prevention in a mortuary.",
"Explain chain of custody in forensic investigations."
],
exam: [
"SECTION A: Define mortuary science, decomposition, rigor mortis, algor mortis and chain of custody.",
"SECTION B: Discuss human anatomy and the main post-mortem changes.",
"SECTION C: Explain mortuary receiving, identification, storage and release procedures.",
"SECTION D: Discuss occupational hazards, preservation principles and forensic documentation."
],
references: [
"International Committee of the Red Cross. Management of the Dead with Dignity and Respect.",
"World Health Organization. Infection Prevention and Control Guidance.",
"Essential forensic pathology and death-investigation textbooks.",
"Applicable national public-health, occupational-safety and death-registration laws."
]
},

"8": {
title: "Medicine and Surgery",
field: "Medical Sciences",
description: "Foundational study of clinical medicine, pathophysiology, patient assessment, common diseases, surgical principles and perioperative care.",
objectives: [
"Explain the foundations of clinical medicine.",
"Describe the mechanisms of common diseases.",
"Apply structured approaches to clinical assessment.",
"Explain basic surgical and perioperative principles.",
"Recognise clinical deterioration and the need for escalation."
],
units: [
{
title: "Foundations of Clinical Medicine",
lessons: [
["Introduction to Clinical Medicine",
"Clinical medicine involves the prevention, diagnosis and management of disease. It integrates history-taking, physical examination, laboratory investigations, imaging, clinical reasoning and communication. Safe clinical practice also requires ethical conduct and respect for patient preferences.",
"Discuss the main components of clinical medicine."],
["Medical History Taking",
"A clinical history explores the presenting complaint, onset, duration, progression, associated symptoms, previous illnesses, medication, allergies, family history and social circumstances. A structured history helps clinicians understand the patient's condition and guide further examination.",
"Prepare a structured medical history-taking template."],
["Physical Examination",
"Physical examination involves systematic observation and examination of the patient. Common techniques include inspection, palpation, percussion and auscultation. Examination must be appropriate to the clinical problem and performed with consent, privacy and infection-control precautions.",
"Explain the four main physical examination techniques."]
]
},
{
title: "Pathophysiology and Diagnostic Investigations",
lessons: [
["Cell Injury and Inflammation",
"Cell injury occurs when harmful factors exceed the ability of cells to adapt. Causes include infection, trauma, toxins, oxygen deprivation and immune reactions. Inflammation is a protective response involving blood vessels, immune cells and chemical mediators. Persistent inflammation may cause tissue damage.",
"Explain the difference between acute and chronic inflammation."],
["Infection and Immunity",
"Infection occurs when microorganisms enter and multiply within the body. The immune system provides defence through physical barriers, innate immunity and adaptive immunity. Clinical assessment considers symptoms, severity, risk factors and relevant investigations.",
"Differentiate innate immunity from adaptive immunity."],
["Laboratory and Imaging Investigations",
"Common investigations include blood counts, electrolyte tests, renal function tests, glucose measurement, urinalysis, microbiology and imaging. Results must be interpreted alongside clinical findings. No single test should replace appropriate clinical assessment.",
"Discuss the importance and limitations of diagnostic investigations."]
]
},
{
title: "Common Medical Conditions",
lessons: [
["Cardiovascular Disorders",
"Cardiovascular diseases include hypertension, coronary artery disease and heart failure. Symptoms may include chest discomfort, breathlessness, fatigue and swelling. Sudden severe chest pain, collapse or severe breathlessness requires emergency assessment.",
"Discuss common risk factors for cardiovascular disease."],
["Respiratory Disorders",
"Common respiratory conditions include asthma, pneumonia and chronic obstructive pulmonary disease. Assessment includes respiratory rate, breathing effort, oxygen saturation and other relevant findings. Severe respiratory distress requires urgent intervention.",
"Compare asthma and pneumonia."],
["Diabetes Mellitus",
"Diabetes mellitus is a group of metabolic disorders characterised by persistent high blood glucose. Type 1 diabetes involves autoimmune destruction of pancreatic beta cells, while type 2 diabetes involves insulin resistance and progressive impairment of insulin secretion. Long-term complications may affect the eyes, kidneys, nerves and cardiovascular system.",
"Differentiate type 1 and type 2 diabetes."],
["Gastrointestinal Disorders",
"Gastrointestinal conditions may affect the oesophagus, stomach, intestines, liver, gallbladder and pancreas. Symptoms include abdominal pain, vomiting, diarrhoea, constipation and gastrointestinal bleeding. Severe abdominal pain, shock or significant bleeding requires urgent evaluation.",
"Describe common gastrointestinal symptoms and possible causes."]
]
},
{
title: "Principles of Surgery and Perioperative Care",
lessons: [
["Introduction to Surgery",
"Surgery involves operative procedures used to diagnose, treat or manage disease and injury. Operations may be elective, urgent or emergency. Surgical decisions consider expected benefits, possible complications, alternatives and patient preferences.",
"Differentiate elective, urgent and emergency surgery."],
["Informed Consent and Preoperative Assessment",
"Informed consent requires adequate explanation of the proposed procedure, expected benefits, material risks and alternatives. Preoperative assessment reviews medical history, medications, allergies, functional status and anaesthetic risks. Consent must follow applicable law and professional standards.",
"Discuss the importance of informed consent before surgery."],
["Infection Prevention in Surgery",
"Surgical infection prevention involves appropriate hand preparation, sterile technique, environmental controls, instrument processing and evidence-based antibiotic practices. Safe surgery requires teamwork and adherence to approved protocols.",
"Explain the principles of surgical asepsis."],
["Postoperative Care",
"Postoperative care includes monitoring vital signs, pain, wound condition, fluid balance, mobility and recovery from anaesthesia. Complications may include bleeding, infection, respiratory problems and thromboembolism. Deterioration requires prompt clinical assessment.",
"Describe the priorities of postoperative monitoring."]
]
}
],
assessment: [
"Explain the components of a clinical history.",
"Describe the four techniques of physical examination.",
"Discuss the mechanisms of inflammation.",
"Compare common cardiovascular and respiratory disorders.",
"Differentiate type 1 and type 2 diabetes.",
"Explain informed consent and postoperative monitoring."
],
exam: [
"SECTION A: Define pathophysiology, inflammation, diagnosis, informed consent and perioperative care.",
"SECTION B: Discuss clinical history-taking and physical examination.",
"SECTION C: Explain the pathophysiology and clinical features of diabetes mellitus.",
"SECTION D: Discuss surgical safety, infection prevention and postoperative care."
],
references: [
"Kumar and Clark's Clinical Medicine.",
"Davidson's Principles and Practice of Medicine.",
"Bailey and Love's Short Practice of Surgery.",
"World Health Organization. WHO Surgical Safety Checklist."
],
"20": {
title: "Aeronautical Engineering",
field: "Engineering",
description: "University-level introduction to aircraft design, aerodynamics, propulsion, flight mechanics, aircraft structures, systems and aviation safety.",
objectives: [
"Explain the four forces of flight.",
"Describe basic aerodynamic principles.",
"Identify aircraft structures and major systems.",
"Explain aircraft propulsion systems.",
"Apply introductory engineering mathematics to aircraft problems.",
"Discuss airworthiness, maintenance and aviation safety."
],
units: [
{
title: "Engineering Mathematics and Fundamentals",
lessons: [
["Engineering Mathematics",
"Engineering mathematics provides the foundation for aircraft design and analysis. Important topics include algebra, trigonometry, calculus, vectors, differential equations and numerical methods. Engineers use mathematical models to analyse forces, motion, energy and fluid flow.",
"Solve a basic vector problem involving aircraft velocity."],
["Engineering Units and Measurements",
"Engineering measurements must use consistent units. The International System of Units includes metres, kilograms, seconds, kelvin and newtons. Dimensional analysis helps identify incorrect equations and check engineering calculations.",
"Convert common aviation measurements between SI and other specified units."],
["Engineering Materials",
"Aircraft materials must combine strength, stiffness, low weight, fatigue resistance and corrosion resistance. Aluminium alloys, titanium, steel and fibre-reinforced composites are used in different aircraft applications. Material selection considers operating conditions, cost and safety requirements.",
"Compare aluminium alloys and composite materials."]
]
},
{
title: "Aerodynamics and Flight Mechanics",
lessons: [
["Introduction to Aerodynamics",
"Aerodynamics studies the movement of air and the forces produced when air flows around objects. Aircraft wings are designed to produce lift while limiting drag. Aerodynamic performance depends on air density, velocity, wing geometry and aircraft configuration.",
"Explain the meaning and importance of aerodynamics."],
["The Four Forces of Flight",
"The four principal forces are lift, weight, thrust and drag. Lift acts generally perpendicular to the relative airflow, while drag acts opposite the aircraft's motion through the air. Thrust provides propulsion and weight acts towards the centre of the Earth. In steady, level flight, lift balances weight and thrust balances drag.",
"Draw and label the four forces acting on an aircraft."],
["Airfoils and Angle of Attack",
"An airfoil is a cross-sectional shape designed to produce aerodynamic forces. Angle of attack is the angle between a wing reference line and the oncoming airflow. Increasing angle of attack generally increases lift up to a critical value. Beyond this value, flow separation can cause a stall.",
"Explain the relationship between angle of attack and lift."],
["Aircraft Stability and Control",
"Aircraft stability describes the tendency of an aircraft to return towards an equilibrium condition after a disturbance. Longitudinal, lateral and directional stability concern pitch, roll and yaw. Control surfaces allow pilots to command changes in aircraft attitude.",
"Differentiate longitudinal, lateral and directional stability."]
]
},
{
title: "Aircraft Structures and Systems",
lessons: [
["Aircraft Fuselage and Wings",
"The fuselage houses passengers, crew, payload and systems. Wings generate most of the aircraft's lift and may contain fuel tanks and control devices. Structures must withstand aerodynamic, landing, pressurisation and other operational loads.",
"Identify the major structural components of an aircraft."],
["Empennage and Flight Control Surfaces",
"The empennage includes the horizontal and vertical tail surfaces. Ailerons primarily control roll, elevators control pitch and the rudder controls yaw. High-lift devices such as flaps modify wing performance during take-off and landing.",
"Explain the functions of ailerons, elevators and rudder."],
["Landing Gear Systems",
"Landing gear supports an aircraft during ground operations and absorbs energy during landing. Systems may be fixed or retractable and can include wheels, tyres, brakes, shock absorbers and steering components.",
"Describe the major components of a landing gear system."],
["Aircraft Hydraulic and Electrical Systems",
"Hydraulic systems transmit power using pressurised fluid and may operate flight controls, brakes and landing gear. Electrical systems provide power to instruments, lighting, communication and other equipment. System architecture varies between aircraft types.",
"Compare the purposes of hydraulic and electrical systems."]
]
},
{
title: "Aircraft Propulsion and Safety",
lessons: [
["Piston Engine Principles",
"Piston engines convert fuel energy into mechanical power. In many aircraft, the engine drives a propeller that accelerates air backwards to produce thrust. The four-stroke cycle consists of intake, compression, power and exhaust.",
"Explain the four strokes of a piston engine."],
["Gas Turbine Engines",
"Gas turbine engines operate through intake, compression, combustion and turbine stages. They include turbojet, turbofan, turboprop and turboshaft configurations. Different designs suit different aircraft missions and performance requirements.",
"Compare turbofan and turboprop engines."],
["Aircraft Maintenance and Airworthiness",
"Airworthiness depends on approved design, proper manufacture, scheduled maintenance, inspections, authorised repairs and accurate technical records. Maintenance personnel must use approved manuals, tools and procedures and follow applicable aviation regulations.",
"Explain why aircraft maintenance records are important."],
["Human Factors and Aviation Safety",
"Human factors include fatigue, workload, communication, distraction, stress and decision-making. These factors influence maintenance and operational safety. Effective teamwork, standard procedures, checklists and a strong safety culture help reduce errors.",
"Discuss how fatigue and poor communication can affect aircraft maintenance."]
]
}
],
assessment: [
"Explain the four forces of flight.",
"Describe the relationship between angle of attack and lift.",
"Discuss aircraft stability.",
"Explain the functions of primary flight controls.",
"Compare piston and gas turbine engines.",
"Discuss the importance of airworthiness and maintenance records."
],
exam: [
"SECTION A: Define lift, drag, thrust, weight, airfoil and angle of attack.",
"SECTION B: Explain the aerodynamic forces acting on an aircraft.",
"SECTION C: Discuss aircraft structures and flight control systems.",
"SECTION D: Compare aircraft propulsion systems and discuss airworthiness and human factors."
],
references: [
"Anderson, J. D. Introduction to Flight.",
"Anderson, J. D. Fundamentals of Aerodynamics.",
"FAA. Pilot's Handbook of Aeronautical Knowledge.",
"FAA. Aviation Maintenance Technician Handbook.",
"Applicable civil aviation authority regulations and approved aircraft manuals."
]
}
};const styles = `
:root{--navy:#102b50;--blue:#0755a5;--pale:#eaf3ff;--ink:#263445;--muted:#64748b}
*{box-sizing:border-box}
body{margin:0;background:#f4f7fb;color:var(--ink);font-family:Arial,Helvetica,sans-serif;line-height:1.65}
.el-header{background:linear-gradient(120deg,#092344,#0755a5);color:white;padding:24px max(5%,calc((100% - 1100px)/2))}
.el-header h1{margin:0;font-size:25px;letter-spacing:1px}
.el-header p{margin:4px 0 0;color:#dbeafe}
.el-wrap{max-width:1100px;margin:24px auto;padding:0 16px}
.el-nav{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.el-nav a,.el-btn{display:inline-block;border:0;border-radius:8px;background:var(--blue);color:#fff;padding:10px 14px;text-decoration:none;font-weight:700;cursor:pointer}
.el-nav a.secondary,.el-btn.secondary{background:#e5edf7;color:var(--navy)}
.el-panel{background:white;border:1px solid #dce5ef;border-radius:13px;padding:20px;margin:14px 0;box-shadow:0 4px 15px #102b500d}
.el-panel h2,.el-panel h3{color:var(--navy);margin-top:0}
.el-kicker{color:var(--blue);font-weight:700;text-transform:uppercase;font-size:12px;letter-spacing:1px}
.el-badge{display:inline-block;background:var(--pale);color:var(--blue);border-radius:20px;padding:4px 10px;font-size:12px;font-weight:bold}
.el-unit{border:1px solid #dce5ef;border-radius:10px;margin:12px 0;overflow:hidden;background:white}
.el-unit summary{padding:15px 18px;background:#edf4fc;color:var(--navy);font-weight:700;cursor:pointer}
.el-lesson{padding:16px 18px;border-top:1px solid #e5eaf0}
.el-lesson h4{margin:0 0 8px;color:#173c68}
.el-task{background:#f4f8fd;border-left:4px solid #4b91d1;padding:12px;margin-top:12px}
.el-list li{margin:7px 0}
.el-footer{text-align:center;color:var(--muted);font-size:13px;padding:25px}
.el-warning{background:#fff8e8;border-left:4px solid #d69b20;padding:12px 15px;border-radius:6px}
@media(max-width:600px){.el-header h1{font-size:21px}.el-panel{padding:16px}}
`;

function el(tag, attrs = {}, html = "") {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  });
  if (html) node.innerHTML = html;
  return node;
}

function render() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "7";
  const course = courses[id] || courses["7"];

  document.title = `${course.title} | EVXERON LEARN`;

  const style = el("style");
  style.textContent = styles;
  document.head.appendChild(style);

  const root = el("div");

  root.innerHTML = `
    <header class="el-header">
      <h1>EVXERON LEARN</h1>
      <p>University Learning • Knowledge • Practical Skills</p>
    </header>

    <main class="el-wrap">
      <nav class="el-nav">
        <a class="secondary" href="index.html">← All featured courses</a>
        <a href="#objectives">Learning objectives</a>
        <a href="#units">Course units</a>
        <a href="#assessment">Assessment</a>
        <a href="#examination">Examinations</a>
        <a href="#references">Further reading</a>
      </nav>

      <section class="el-panel">
        <span class="el-badge">★ FEATURED COURSE</span>
        <p class="el-kicker">${course.field}</p>
        <h2>${course.title}</h2>
        <p>${course.description}</p>
      </section>

      <section id="objectives" class="el-panel">
        <h2>Learning objectives</h2>
        <p>By the end of this course, students should be able to:</p>
        <ul class="el-list">
          ${course.objectives.map(x => `<li>${x}</li>`).join("")}
        </ul>
      </section>

      <section id="units" class="el-panel">
        <h2>Course units and learning materials</h2>
        <p>Open each unit to study its lessons, notes and learning activities.</p>

        ${course.units.map((unit, i) => `
          <details class="el-unit" ${i === 0 ? "open" : ""}>
            <summary>Unit ${i + 1}: ${unit.title}</summary>

            ${unit.lessons.map((lesson, j) => `
              <article class="el-lesson">
                <h4>Lesson ${i + 1}.${j + 1}: ${lesson[0]}</h4>
                <p>${lesson[1]}</p>
                <div class="el-task">
                  <strong>Learning activity:</strong> ${lesson[2]}
                </div>
              </article>
            `).join("")}
          </details>
        `).join("")}
      </section>

      <section id="assessment" class="el-panel">
        <h2>Continuous assessment and revision questions</h2>
        <ol class="el-list">
          ${course.assessment.map(q => `<li>${q}</li>`).join("")}
        </ol>
      </section>

      <section id="examination" class="el-panel">
        <h2>Sample examination paper</h2>
        <p>
          <strong>Instructions:</strong>
          Answer all sections. Support your answers with relevant examples.
          This is a revision paper, not an official institutional examination.
        </p>
        <ol class="el-list">
          ${course.exam.map(q => `<li>${q}</li>`).join("")}
        </ol>
      </section>

      <section id="references" class="el-panel">
        <h2>References and further reading</h2>
        <ul class="el-list">
          ${course.references.map(r => `<li>${r}</li>`).join("")}
        </ul>
      </section>

      <section class="el-panel">
        <h3>Important academic and professional note</h3>
        <p class="el-warning">
          These materials are introductory learning resources. They do not
          replace accredited university teaching, supervised clinical or
          engineering practice, current professional guidance, approved
          technical manuals, or local laws and regulations. In health-related
          subjects, never use these notes alone to diagnose or treat a patient.
        </p>
      </section>
    </main>

    <footer class="el-footer">
      © EVXERON LEARN • Learn with purpose
    </footer>
  `;

  document.body.innerHTML = "";
  document.body.appendChild(root);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", render);
} else {
  render();
}
})();
}
