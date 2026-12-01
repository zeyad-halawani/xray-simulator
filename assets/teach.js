/* Clinic layer: presentation, the view to request, safety-net, model report, guideline.
   Loaded after cases.js. Original teaching text. No copied guideline wording beyond short citation. */
(function () {
  const XR = window.XR;
  const G = {
    "cxr-normal": "No disease guideline applies to a normal film. Safety-net is the intervention. A normal chest film does not exclude an undisplaced rib fracture.",
    "cxr-pneumonia": "NICE CG191 Pneumonia in adults, and the CRB-65 score used by NICE and the British Thoracic Society: confusion, respiratory rate 30 or more, low blood pressure (systolic under 90 or diastolic 60 or less), age 65 or more. Score 0 can be treated at home against the local antibiotic guideline. Score 3–4 is urgent hospital care. BTS advice is a follow-up chest film at about 6 weeks if the patient is over 50 or a smoker, to look for a persisting lesion.",
    "cxr-patchy": "Same as lobar pneumonia: NICE CG191 and CRB-65. An AP film magnifies the heart, so do not add cardiomegaly. Age plus breathlessness moves the score toward hospital even before the urea of CURB-65 is known.",
    "cxr-effusion": "BTS Pleural Disease Guideline: a new unilateral effusion is a diagnostic pathway (imaging, then a pleural procedure in hospital), not a week of oral antibiotics in clinic. Drain only where it can be done safely.",
    "cxr-ptx": "BTS pleural guidance: a breathless patient, a large pneumothorax, or suspected tension is not clinic follow-up. Tension physiology (shift, shock, severe distress) is an emergency. Primary spontaneous pneumothorax in a well, minimally breathless patient is a same-day hospital decision, not a needle in the corridor.",
    "cxr-copd": "NICE NG115 COPD. An exacerbation with a new focal opacity is treated as infection on top of COPD, the same day. Oxygen, if used, is controlled to the target saturation, not automatic high-flow in a known retainer.",
    "cxr-hf": "NICE CG187 Acute heart failure and NG106 Chronic heart failure. Pulmonary oedema is same-day care. New suspected heart failure needs natriuretic peptide where available and an echo, not a three-month wait. Chest pain or shock is treated as emergency, including possible acute coronary syndrome.",
    "cxr-tb": "NICE NG33 Tuberculosis. Miliary disease is same-day hospital care. Do not start a fluoroquinolone alone; it delays culture. In Saudi practice, link the patient to the national TB pathway and infection control.",
    "cxr-ribs": "No single NICE guideline covers rib fractures. Standard trauma teaching, and the reason BTS cares about the film, is the lung underneath: pneumothorax and contusion. Multiple ribs, age, or low saturation mean same-day hospital review. Do not strap the chest.",
    "cxr-nodules": "NICE NG12 Suspected cancer: recognition and referral. Multiple nodules are not a course of amoxicillin. Prompt chest referral. Tuberculosis stays on the list until it is excluded, so avoid a lone fluoroquinolone.",
    "cxr-fold": "This is a technical call, not a treatment guideline. Radiograph standards (RIPE) come before any pleural procedure. BTS pneumothorax care applies only after a true pleural line is seen, or the patient is unstable.",
    "cxr-port": "Follow-the-line is standard radiographic practice (RCR-style reporting): name the device and the tip. A port tip should lie in the lower SVC or at the cavo-atrial junction. Malposition is for the inserting team the same day, before the line is used.",
    "msk-wrist": "NICE Clinical Knowledge Summary, scaphoid fracture. No snuffbox tenderness and a normal film can be treated as a sprain, with written return advice. Tenderness would override the film.",
    "msk-colles": "BOAST / BOA distal radius practice: a displaced fracture needs same-day assessment for reduction. Examine and record median-nerve function. A lateral film is required to tell Colles (dorsal) from Smith (volar).",
    "msk-scaphoid": "NICE CKS scaphoid fracture. Clinical suspicion with a normal film is still immobilised in a thumb spica and re-imaged (repeat film at 10–14 days or earlier MRI). A visible waist fracture is the same pathway, not a sprain.",
    "msk-ankle": "Ottawa ankle rules (Stiell and colleagues): film the ankle for malleolar pain plus posterior malleolar tenderness or inability to walk four steps. An unstable mortise (trimalleolar, or Weber B/C with talar shift) is same-day orthopaedics, not a clinic boot.",
    "msk-weber": "Ottawa ankle rules decide the film. The Weber level and the syndesmosis decide stability. Weber B at the syndesmosis with widening is unstable and goes the same day. Weber A below the syndesmosis can be stable, and that call is not this film.",
    "msk-hip": "NICE CG124 Hip fracture. A suspected neck-of-femur fracture is admitted, even when the first film looks normal (then MRI or CT). Analgesia is part of the first hour, not a referral letter.",
    "msk-knee": "Ottawa knee rules (Stiell): film if age is 55 or more, isolated patellar tenderness, fibular-head tenderness, inability to flex to 90 degrees, or inability to take four steps. This vignette has none of those.",
    "msk-shoulder": "Acute anterior dislocation is reduced the same day where sedation and a check film exist. Examine the axillary nerve (regimental-badge sensation) before and after. Do not send a still-dislocated shoulder to next week's clinic.",
    "msk-clavicle": "Most closed midshaft fractures with a working hand are a sling and fracture clinic. Skin tenting, an open wound, or neurovascular loss is same-day emergency care. Do not promise an operation from the corridor.",
    "msk-greenstick": "Paediatric both-bone forearm fractures need a cast and a children's fracture clinic within a day or two. They are not the brachial-artery emergency of a supracondylar fracture when the hand is pink.",
    "msk-supra": "BOAST supracondylar humeral fracture in children: document radial pulse and the nerves, keep nil by mouth, and transfer as an emergency. The anterior humeral line should cross the middle third of the capitellum.",
    "msk-hand": "NICE NG226 Osteoarthritis in over 16s: education, exercise, topical NSAID if the stomach and kidneys allow. Refer when function fails. One hot joint is sepsis until proved otherwise, not osteoarthritis.",
    "msk-patella": "Ottawa knee rules include isolated patellar tenderness. Loss of straight-leg raise means the extensor mechanism is out. Immobilise in extension and refer the same day."
  };

  function fallback(c) {
    const chest = c.region === "chest";
    return {
      place: "Primary care clinic, Medina",
      who: c.hook,
      vitals: chest ? "See the case. If saturation, blood pressure or consciousness is worse than a well adult, upgrade the disposition." : "Check the limb distal to the injury: colour, pulses, sensation, movement.",
      hx: c.hook,
      exam: c.projection,
      request: chest
        ? {q: "Which film do you ask for first?", options: ["Supine AP only, because it is quicker", "Erect PA chest, unless the patient cannot sit up", "A lumbar spine series"], answer: 1, why: "Erect PA is the film on which heart size and a meniscus can be judged. Supine AP is for the patient who cannot sit, and you must say so in the report."}
        : {q: "Which imaging do you ask for first?", options: ["The painful bone, in two planes", "A chest film, because all injuries start there", "No film if the patient can smile"], answer: 0, why: "Two views of the injured part. A single view hides displacement."},
      safety: {q: "What do you tell them before they leave your room?", options: ["Nothing, the film is the whole plan", c.referText, "Come back only if the pain lasts a year"], answer: 1, why: c.referText},
      report: c.findings.join(". ") + ". " + c.dx + ".",
      keys: c.findings.slice(0, 2).map(function (s) { return s.split(" ")[0]; }),
      guide: G[c.id] || c.pearl
    };
  }

  const rich = {
    "cxr-pneumonia": {
      place: "PHC, National Guard Health Affairs, Medina",
      who: "67-year-old man",
      vitals: "T 38.4°C, RR 22, HR 96, BP 128/76, SpO2 96% on air, alert",
      hx: "Four days of fever, productive cough, and right-sided pleuritic pain. No confusion. Smoker, 20 pack-years. No tuberculosis treatment in the past.",
      exam: "Crackles in the right mid zone. Not shocked. CRB-65 = 1 (age 65 or more). The other three items are absent.",
      request: {q: "What do you request?", options: ["Erect PA chest film", "Supine abdomen", "CT head"], answer: 0, why: "Suspected pneumonia in a stable adult starts with an erect PA chest film, not a CT."},
      safety: {q: "He is treated on the local CAP guideline. What safety-net matches NICE CG191?", options: ["No review", "Return sooner if he becomes confused, more breathless, or cannot drink. Arrange a follow-up film at about 6 weeks because he is over 50 and smokes.", "A fluoroquinolone for three months in case it is tuberculosis"], answer: 1, why: "CRB-65 of 1 is not automatic admission, but the safety-net is explicit, and a 6-week film looks for a lesion that did not clear."},
      report: "Erect PA chest radiograph. The right heart border is silhouetted by a patchy-to-confluent opacity in the right middle lobe. No large effusion. No pneumothorax. Heart size is within normal limits. Conclusion: right middle lobe pneumonia. Suggest clinical correlation and a follow-up film in about 6 weeks given age and smoking.",
      keys: ["right middle", "pneumonia", "follow-up"],
      guide: G["cxr-pneumonia"],
      ctr: {ratio: 0.45, pa: true}
    },
    "cxr-ptx": {
      place: "PHC, Medina, walked in from the car park",
      who: "28-year-old man, tall, previously well",
      vitals: "RR 28, HR 120, BP 88/60, SpO2 91% on air, distressed",
      hx: "Sudden left chest pain and breathlessness while at his desk. No trauma.",
      exam: "Reduced breath sounds on the left. Trachea feels pushed to the right. This is not a stable primary pneumothorax.",
      request: {q: "He is shocked. What do you do with imaging?", options: ["Send him for an outpatient PA film tomorrow", "Do not delay transfer for a perfect film. If a film is already in front of you, read it, but resuscitation and emergency transfer come first.", "Book an MRI"], answer: 1, why: "Tension physiology is clinical. A film must not hold him in the building."},
      safety: {q: "After reading the film you have, the disposition is?", options: ["Clinic in a week", "Emergency transfer now. Oxygen if you have it. Decompress only if you are trained and he is peri-arrest.", "Oral analgesia"], answer: 1, why: G["cxr-ptx"]},
      report: "Frontal chest radiograph. Large left pneumothorax: visceral pleural line with no lung markings lateral to it. Mediastinum is shifted to the right. Conclusion: large left pneumothorax with shift. Treat as tension physiology in a shocked patient. Emergency transfer.",
      keys: ["pneumothorax", "shift", "left"],
      guide: G["cxr-ptx"]
    },
    "cxr-hf": {
      place: "PHC, Medina",
      who: "73-year-old woman",
      vitals: "RR 24, HR 104, BP 156/92, SpO2 93% on air, afebrile, alert",
      hx: "Orthopnoea for five nights, swollen ankles, more tired. No chest pain. Known hypertension. Missed her diuretic.",
      exam: "Raised JVP, bilateral crackles, pitting oedema. Not shocked.",
      request: {q: "Which film, if she can sit?", options: ["Erect PA", "Supine AP as the default", "Knee film"], answer: 0, why: "Heart size and upper-lobe diversion are judged on an erect PA. Say so if you only have an AP."},
      safety: {q: "She is hypoxic but talking, with no chest pain. Safety-net?", options: ["Routine echo in three months, no treatment today", "Same-day heart-failure pathway (NICE CG187). Admit if saturation or blood pressure falls. Echo if this is new.", "Antibiotics for six weeks"], answer: 1, why: G["cxr-hf"]},
      report: "Erect PA chest radiograph. The cardiac silhouette is enlarged. There is perihilar haze and upper-lobe blood diversion, in keeping with pulmonary venous hypertension. No focal lobar consolidation and no pneumothorax. Conclusion: decompensated cardiac failure. Clinical correlation and same-day heart-failure care.",
      keys: ["cardiomegaly", "failure", "oedema"],
      guide: G["cxr-hf"],
      ctr: {ratio: 0.62, pa: true}
    },
    "cxr-normal": {
      place: "PHC, Medina",
      who: "24-year-old woman",
      vitals: "RR 14, HR 76, BP 116/70, SpO2 99% on air, afebrile",
      hx: "Knocked the left chest on a doorframe yesterday. Pain when she presses it. No breathlessness.",
      exam: "Chest-wall tenderness. Equal breath sounds. Calves soft.",
      request: {q: "Do you need a film, and which one?", options: ["No film, ever, for chest-wall pain", "Erect PA if you are not sure the lung is clear. Not a supine film.", "CT pulmonary angiogram first"], answer: 1, why: "A well patient with reproducible chest-wall pain often needs no film. If you take one, make it erect PA."},
      safety: {q: "The film is normal. What do you say?", options: ["You cannot have broken a rib", "The film shows no acute lung or pleural abnormality. A rib crack can still be invisible. Return if breathlessness, coughing blood, or fever appears.", "Start tuberculosis treatment"], answer: 1, why: G["cxr-normal"]},
      report: "Erect PA chest radiograph. Inspiration and rotation are adequate. Trachea midline. Lungs clear. Costophrenic angles sharp. Heart size normal. No pneumothorax. Conclusion: no acute cardiopulmonary abnormality.",
      keys: ["no acute", "clear", "normal"],
      guide: G["cxr-normal"],
      ctr: {ratio: 0.45, pa: true}
    },
    "cxr-fold": {
      place: "PHC side room, patient on a trolley",
      who: "87-year-old man",
      vitals: "RR 16, HR 84, BP 142/78, SpO2 97% on air, comfortable",
      hx: "Fell at home. A colleague saw a line on the portable film and wants a needle.",
      exam: "Not distressed. Equal breath sounds. Tender chest wall.",
      request: {q: "The only film so far is a rotated AP portable. What next, given he is well?", options: ["Needle the chest now", "Do not decompress. If doubt remains, repeat an erect PA and read RIPE before any procedure.", "Ignore him"], answer: 1, why: "A well patient and a bad film is a repeat film, not a cannula."},
      safety: {q: "Safety-net?", options: ["Send him home with no advice", "Explain the lines are skin folds. Return the same day if he becomes breathless or the saturation falls.", "Six weeks of bed rest"], answer: 1, why: "You are allowed to be wrong later. The safety-net covers that."},
      report: "AP portable chest radiograph, rotated, limited inspiration. Several skin folds over the left hemithorax. Lung markings extend beyond the lines. No visceral pleural line with absent peripheral markings. Conclusion: no pneumothorax identified. Skin folds. Suggest an erect PA if clinical concern persists.",
      keys: ["skin fold", "no pneumothorax", "rotated"],
      guide: G["cxr-fold"]
    },
    "msk-scaphoid": {
      place: "PHC, Medina",
      who: "22-year-old man",
      vitals: "Afebrile. Hand pink, radial pulse present.",
      hx: "Fell onto the outstretched hand playing football yesterday.",
      exam: "Tender in the anatomical snuffbox and over the scaphoid tubercle. Axial compression of the thumb is painful.",
      request: {q: "Which views?", options: ["Finger film only", "Wrist views including a scaphoid series, not a finger film", "No film, because snuffbox tenderness is always a sprain"], answer: 1, why: "NICE CKS: image the scaphoid when the exam points there. A normal film would still mean a spica."},
      safety: {q: "Even if you had not seen the line, the safety-net is?", options: ["Buddy tape and football", "Thumb spica and planned repeat imaging. Do not call it a sprain.", "Above-elbow cast for a year with no review"], answer: 1, why: G["msk-scaphoid"]},
      report: "DP wrist radiograph. A lucent line crosses the waist of the scaphoid. Distal radius alignment is maintained on this single view. Conclusion: scaphoid waist fracture. Immobilise and refer to the fracture service. Clinical suspicion would have justified the same plan if the line were occult.",
      keys: ["scaphoid", "waist", "spica"],
      guide: G["msk-scaphoid"]
    },
    "msk-hip": {
      place: "PHC, Medina",
      who: "80-year-old woman",
      vitals: "RR 18, HR 98, BP 104/64, SpO2 96% on air, in pain",
      hx: "Slipped in the bathroom. Could not get up. Pain in the groin.",
      exam: "Leg short and externally rotated. Cannot straight-leg raise. Distal pulses present.",
      request: {q: "Which films?", options: ["AP pelvis and a lateral of the hip", "Chest film only", "No film if the family can carry her"], answer: 0, why: "NICE CG124: image the hip properly. A normal film with this story still needs MRI or CT, and she is admitted either way."},
      safety: {q: "The film shows a neck fracture. What is not acceptable?", options: ["Analgesia, nil by mouth, emergency admission", "Send her home with a frame because the fracture is 'only' the neck", "Tell ortho why she fell, not only that she fell"], answer: 1, why: G["msk-hip"]},
      report: "AP radiograph of the hip. Fracture through the femoral neck. The head does not continue in a smooth line with the neck. Conclusion: femoral neck fracture. Admit under orthopaedics. This is an emergency pathway, not clinic follow-up.",
      keys: ["femoral neck", "fracture", "admit"],
      guide: G["msk-hip"]
    }
  };

  XR.teach = {};
  XR.cases.forEach(function (c) {
    const base = {
      place: "Primary care, Medina",
      who: c.hook,
      vitals: c.region === "chest" ? "Record RR, HR, BP, SpO2, temperature, and whether they are confused." : "Record colour, pulses, sensation and movement distal to the injury.",
      hx: c.hook,
      exam: c.projection,
      request: c.region === "chest"
        ? {q: "Which film do you ask for, if they can sit?", options: ["Supine AP as a habit", "Erect PA chest", "Abdominal ultrasound"], answer: 1, why: "Erect PA is the default adult chest film. Write AP and supine in the report if that is all you could get."}
        : {q: "What do you request?", options: ["Two views of the injured part", "A chest film instead", "No imaging and no exam"], answer: 0, why: "Two planes. One view hides the displacement that changes the disposition."},
      safety: {q: "Safety-net before they leave?", options: ["No advice", c.referText, "Return in a year"], answer: 1, why: c.referText},
      report: c.findings.join(". ") + ". Conclusion: " + c.dx + ".",
      keys: [c.dx.split(" ")[0]],
      guide: G[c.id] || c.pearl
    };
    const extra = rich[c.id] || {};
    XR.teach[c.id] = Object.assign(base, extra);
  });
})();
