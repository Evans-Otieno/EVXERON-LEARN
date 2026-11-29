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
}
