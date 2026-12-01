/* X-ray Reading Simulator — the only file you edit to add a case.
   Load with a plain script tag. Do not fetch this file (file:// would block it).
   Clinical text is English. See README for the field list. */
(function () {
  const XR = window.XR = window.XR || {};
  const C = "https://commons.wikimedia.org/wiki/File:";
  const CC0 = "https://creativecommons.org/publicdomain/zero/1.0/";
  const BY20 = "https://creativecommons.org/licenses/by/2.0/";
  const BY30 = "https://creativecommons.org/licenses/by/3.0/";
  const BY40 = "https://creativecommons.org/licenses/by/4.0/";
  const SA25 = "https://creativecommons.org/licenses/by-sa/2.5/";
  const SA30 = "https://creativecommons.org/licenses/by-sa/3.0/";
  const SA40 = "https://creativecommons.org/licenses/by-sa/4.0/";

  XR.credits = [
    {file:"cxr-normal.jpg", title:"Normal PA chest radiograph", author:"Mikael Häggström, M.D.", source:C+"Normal_posteroanterior_(PA)_chest_radiograph_(X-ray).jpg", licence:"CC0 1.0", licenceUrl:CC0, commercial:"Yes — public domain dedication. Attribution not required; given anyway.", changes:"Downscaled JPEG, long edge 1200px."},
    {file:"cxr-pneumonia.jpg", title:"Right middle lobe pneumonia", author:"Mikael Häggström, M.D.", source:C+"X-ray_of_lobar_pneumonia.jpg", licence:"CC0 1.0", licenceUrl:CC0, commercial:"Yes — public domain dedication.", changes:"Downscaled only. The author's red arrow is still on the film."},
    {file:"cxr-patchy.jpg", title:"Patchy pneumonia after influenza", author:"Mikael Häggström, M.D.", source:C+"Chest_X-ray_in_influenza_and_Haemophilus_influenzae.jpg", licence:"CC0 1.0", licenceUrl:CC0, commercial:"Yes — public domain dedication.", changes:"Downscaled JPEG, long edge 1200px."},
    {file:"cxr-effusion.jpg", title:"Left pleural effusion, upright", author:"Hellerhoff", source:C+"14-02-Erguss_im_Stehen.png", licence:"CC BY-SA 3.0", licenceUrl:SA30, commercial:"Yes — with attribution. Adaptations of this image stay CC BY-SA 3.0.", changes:"Recompressed JPEG. Finding unchanged."},
    {file:"cxr-ptx.jpg", title:"Left pneumothorax", author:"Clinical Cases", source:C+"Pneumothorax_CXR.jpg", licence:"CC BY-SA 2.5", licenceUrl:SA25, commercial:"Yes — with attribution. Adaptations stay CC BY-SA 2.5.", changes:"Recompressed JPEG."},
    {file:"cxr-copd.jpg", title:"COPD exacerbation with a right-upper opacity", author:"Mikael Häggström, M.D.", source:C+"X-ray_of_COPD_exacerbation_-_anteroposterior_view.jpg", licence:"CC0 1.0", licenceUrl:CC0, commercial:"Yes — public domain dedication.", changes:"Downscaled JPEG, long edge 1200px."},
    {file:"cxr-hf.jpg", title:"Heart failure, decompensated PA", author:"Hellerhoff", source:C+"Kardiale_Dekompensation_und_Rekompensation_73W_-_CR_pa_-_001.jpg", licence:"CC BY-SA 4.0", licenceUrl:SA40, commercial:"Yes — with attribution. This crop stays CC BY-SA 4.0.", changes:"Split from the left half of a side-by-side pair, then JPEG."},
    {file:"cxr-hf-after.jpg", title:"Same patient after treatment", author:"Hellerhoff", source:C+"Kardiale_Dekompensation_und_Rekompensation_73W_-_CR_pa_-_001.jpg", licence:"CC BY-SA 4.0", licenceUrl:SA40, commercial:"Yes — with attribution. This crop stays CC BY-SA 4.0.", changes:"Split from the right half of the same pair (about 8 days later)."},
    {file:"cxr-tb.jpg", title:"Miliary tuberculosis", author:"Benjamín Herreros, Isabel Plaza, Rebeca García, Marta Chichón, Carmen Guerrero, Emilio Pintor", source:C+"Chest_radiograph_of_miliary_tuberculosis_1.jpg", licence:"CC BY 4.0", licenceUrl:BY40, commercial:"Yes — with attribution.", changes:"Recompressed JPEG."},
    {file:"cxr-ribs.jpg", title:"Multiple left rib fractures", author:"Sjoehest", source:C+"Rippenserienfraktur_R%C3%B6ntgen_Thorax.jpg", licence:"CC BY-SA 4.0", licenceUrl:SA40, commercial:"Yes — with attribution. Adaptations stay CC BY-SA 4.0.", changes:"Recompressed JPEG. Source is already a small file."},
    {file:"cxr-nodules.jpg", title:"Nodular sarcoidosis", author:"Mikael Häggström, M.D.", source:C+"Chest_X-ray_of_sarcoidosis_nodules.png", licence:"CC0 1.0", licenceUrl:CC0, commercial:"Yes — public domain dedication.", changes:"Converted to JPEG."},
    {file:"msk-wrist.jpg", title:"Normal wrist, DP", author:"Mikael Häggström, M.D.", source:C+"X-ray_of_normal_wrist_by_dorsoplantar_projection_(crop).jpg", licence:"CC0 1.0", licenceUrl:CC0, commercial:"Yes — public domain dedication.", changes:"Recompressed JPEG."},
    {file:"msk-colles.jpg", title:"Colles fracture, AP and lateral", author:"Lucien Monfils", source:C+"Colles%27_Fracture_of_Radius.jpg", licence:"CC BY-SA 4.0", licenceUrl:SA40, commercial:"Yes — with attribution. Adaptations stay CC BY-SA 4.0.", changes:"Downscaled JPEG. Both views kept."},
    {file:"msk-scaphoid.jpg", title:"Scaphoid waist fracture", author:"James Heilman, MD", source:C+"ScaphoidFrac.png", licence:"CC BY-SA 4.0", licenceUrl:SA40, commercial:"Yes — with attribution. Adaptations stay CC BY-SA 4.0.", changes:"Recompressed JPEG."},
    {file:"msk-ankle.jpg", title:"Trimalleolar ankle fracture", author:"Chaim Mintz", source:C+"Trimalleolar_Ankle_Fracture.jpg", licence:"CC BY-SA 4.0", licenceUrl:SA40, commercial:"Yes — with attribution. This crop stays CC BY-SA 4.0.", changes:"Left panel only. The post-operative film that sat beside it was removed."},
    {file:"msk-hip.jpg", title:"Femoral neck fracture", author:"Booyabazooka", source:C+"Cdm_hip_fracture_343.jpg", licence:"CC BY-SA 3.0", licenceUrl:SA30, commercial:"Yes — with attribution. Adaptations stay CC BY-SA 3.0.", changes:"Downscaled JPEG. The blue arrow on the source is unchanged."},
    {file:"msk-knee.jpg", title:"Normal knee, AP", author:"Mikael Häggström, M.D.", source:C+"X-ray_of_a_normal_knee_by_anteroposterior_projection.jpg", licence:"CC0 1.0", licenceUrl:CC0, commercial:"Yes — public domain dedication.", changes:"Downscaled JPEG, long edge 1200px."},
    {file:"msk-shoulder.jpg", title:"Anterior shoulder dislocation", author:"Mikael Häggström, M.D.", source:C+"Shoulder_dislocation,_anteroposterior_before_reduction.jpg", licence:"CC0 1.0", licenceUrl:CC0, commercial:"Yes — public domain dedication.", changes:"Recompressed JPEG."},
    {file:"msk-clavicle.jpg", title:"Displaced midshaft clavicle fracture", author:"Majorkev", source:C+"Clavicle_Fracture_Left.jpg", licence:"CC BY 3.0", licenceUrl:BY30, commercial:"Yes — with attribution.", changes:"Downscaled JPEG. The blue arrow on the source is unchanged."},
    {file:"msk-greenstick.jpg", title:"Paediatric both-bone forearm greenstick", author:"Hellerhoff", source:C+"Gruenholzfraktur_-_Unterarmfraktur.jpg", licence:"CC BY-SA 3.0", licenceUrl:SA30, commercial:"Yes — with attribution. Adaptations stay CC BY-SA 3.0.", changes:"Downscaled JPEG. The red arrows on the source are unchanged."},
    {file:"msk-supra.jpg", title:"Displaced supracondylar fracture", author:"James Heilman, MD", source:C+"Supracondylar09.JPG", licence:"CC BY-SA 3.0", licenceUrl:SA30, commercial:"Yes — with attribution. Adaptations stay CC BY-SA 3.0.", changes:"Downscaled JPEG. Arrow and H/R/U letters on the source are unchanged."},
    {file:"msk-hand.jpg", title:"Hand osteoarthritis, gull-wing DIP", author:"Mikael Häggström, M.D.", source:C+"Erosive_osteoarthritis_with_gull-wing_appearance.jpg", licence:"CC0 1.0", licenceUrl:CC0, commercial:"Yes — public domain dedication.", changes:"Radiograph panel only. A clinical photograph on the right of the source file was cropped off. A rectangle remains on one digit."},
    {file:"msk-patella.jpg", title:"Vertical patella fracture", author:"James Heilman, MD", source:C+"Patella_fracture.JPG", licence:"CC BY-SA 3.0", licenceUrl:SA30, commercial:"Yes — with attribution. Adaptations stay CC BY-SA 3.0.", changes:"Downscaled JPEG. The red arrow on the source is unchanged."},
    {file:"cxr-fold.jpg", title:"Skin folds on a portable AP chest film", author:"Hellerhoff", source:C+"Hautfalten_in_Bettlunge_87M_-_CR_ap_-_001.jpg", licence:"CC BY-SA 4.0", licenceUrl:SA40, commercial:"Yes — with attribution. Adaptations stay CC BY-SA 4.0.", changes:"Downscaled JPEG, long edge 1200px."},
    {file:"cxr-port.jpg", title:"Port-a-cath with tip in the azygos vein", author:"Mikael Häggström, M.D.", source:C+"X-ray_of_port-a-cath_in_azygos_vein_-_anteroposterior.jpg", licence:"CC0 1.0", licenceUrl:CC0, commercial:"Yes — public domain dedication.", changes:"Downscaled JPEG, long edge 1200px."},
    {file:"msk-weber.jpg", title:"Weber B ankle fracture, two views", author:"Hellerhoff", source:C+"Weber-B-Fraktur_-_Roe_ap_und_seitlich.jpg", licence:"CC BY-SA 3.0", licenceUrl:SA30, commercial:"Yes — with attribution. Adaptations stay CC BY-SA 3.0.", changes:"Downscaled JPEG, long edge 1200px. Both views kept."}
  ];

  XR.omitted = [
    {name:"Radiopaedia cases", why:"CC BY-NC-SA. Commercial use is not allowed. Kept out so a later paid or hospital build is not blocked."},
    {name:"NIH ChestX-ray14", why:"The NIH FAQ says use is unrestricted if you cite them, but redistribution of the image files inside a third-party zip is not clearly granted, and the labels are text-mined rather than teaching cases."},
    {name:"Montgomery and Shenzhen TB sets", why:"NLM asks that the sets not be shared outside the research group. A zip of the images is not allowed."},
    {name:"PadChest", why:"Research use only. Sale is prohibited and redistribution is prohibited."},
    {name:"VinDr-CXR", why:"PhysioNet credentialed licence: scientific research only, and the files may not be shared."},
    {name:"MURA", why:"Stanford research-use agreement is non-commercial and forbids redistribution. A paid commercial licence is a separate contract."},
    {name:"JSRT nodule database", why:"Research only. Copying, distribution and commercial use are prohibited."},
    {name:"Open-i", why:"A search portal, not one licence. Each image follows its own article. Not bulk-imported."},
    {name:"Knee osteoarthritis radiograph", why:"The Gonarthrose files checked were MRI. The Injurymap file is a drawing. A gold-implant film is not a plain OA radiograph. No verified knee radiograph was included."},
    {name:"Solitary lung mass", why:"No unmarked, commercial-OK chest radiograph of a single mass was verified in the files reviewed."},
    {name:"Cavitary TB photograph", why:"The available file is a pre-labeled photo (air, fluid, arrows). Dropped so the case is not a spoiler sheet."},
    {name:"Free air under the diaphragm", why:"The file is a supine chest film plus a labeled CT. Supine films are the wrong projection to teach subdiaphragmatic air."},
    {name:"Hilar sarcoidosis film (Hellerhoff 34M)", why:"Bulky hilar adenopathy was not obvious enough on that file to teach. It was not labeled as a finding the eye cannot confirm."},
    {name:"Pre-labeled rotation film and circled Colles montage", why:"Labels or white circles gave away the answer. A clean Colles pair was used instead."},
    {name:"Lightbox photo of a clavicle", why:"A photograph of a viewbox with on-image text that may identify a person. Not used."},
    {name:"File titled pneumoperitoneum by Bill Rhodes", why:"Inspected. It is not a clear erect film of subdiaphragmatic free air. Not used, so the simulator does not teach the wrong sign."},
    {name:"Photo of an endotracheal tube (not a radiograph)", why:"A device on a green background, and one file carries a GNU FDL watermark. Not a chest film. Not used."},
    {name:"Knee osteoarthritis radiograph, solitary lung mass, cavitary TB, nipple-marker film, ingested foreign body", why:"Still no verified commercial-OK radiograph that shows the finding without being MRI, a drawing, a pre-labeled spoiler, or an unclear licence. v2 does not invent them."}
  ];

  XR.glossary = [
    {en:"PA", ar:"خلفي أمامي", def:"Posteroanterior. The beam enters the back. Heart size can be judged on an erect PA film."},
    {en:"AP", ar:"أمامي خلفي", def:"Anteroposterior. Magnifies the heart. Do not call cardiomegaly from an AP film alone."},
    {en:"CTR", ar:"النسبة القلبية الصدرية", def:"Cardiothoracic ratio. On an erect PA film, under 0.5 is the usual adult cut-off."},
    {en:"CPA", ar:"الزاوية الضلعية الحجابية", def:"Costophrenic angle. Blunting suggests fluid. A meniscus that climbs the chest wall is an effusion."},
    {en:"RIPE", ar:"جودة الفيلم", def:"Rotation, inspiration, penetration, exposure. Read this before you call a disease."},
    {en:"ABCDE chest", ar:"طريقة الصدر", def:"Airway, Breathing, Cardiac, Diaphragm, Everything else (bones, soft tissue, lines)."},
    {en:"ABCS", ar:"طريقة العظام", def:"Alignment, Bone, Cartilage or joint, Soft tissue."},
    {en:"Ottawa ankle", ar:"قواعد أوتاوا للكاحل", def:"Malleolar pain plus bony tenderness at the posterior distal 6 cm of either malleolus, or inability to take four steps. Then an ankle film is indicated."},
    {en:"Ottawa knee", ar:"قواعد أوتاوا للركبة", def:"Age 55 or more, isolated patellar tenderness, fibular-head tenderness, unable to flex to 90 degrees, or unable to take four steps."},
    {en:"Weber", ar:"تصنيف ويبر", def:"Fibular fracture below (A), at (B) or above (C) the syndesmosis. B and C, and any bimalleolar injury, are treated as unstable."},
    {en:"Colles", ar:"كسر كوليس", def:"Distal radius fracture with dorsal angulation after a fall on the outstretched hand. Judge it on the lateral."},
    {en:"NOF", ar:"عنق الفخذ", def:"Neck of femur. An older person who cannot walk after a fall needs admission even if the first film looks normal."},
    {en:"Window level", ar:"مستوى النافذة", def:"Brightness. The Level slider mimics it."},
    {en:"Window width", ar:"عرض النافذة", def:"Contrast. The Width slider mimics it. Invert flips black and white."},
    {en:"Dx / Sin", ar:"يمين / يسار", def:"On some Swedish films Dx is the patient's right and Sin is the patient's left."}
  ];

  XR.mnemonics = {
    chest: ["ripe","airway","breath","heart","diaphragm","else"],
    msk: ["align","bone","joint","soft"]
  };

  function mcq(phase, quiz, q, options, answer, why, teach) {
    return {phase:phase, kind:"mcq", quiz:!!quiz, q:q, options:options, answer:answer, why:why, teach:teach||""};
  }
  function mark(phase, quiz, prompt, ids, why, teach) {
    return {phase:phase, kind:"mark", quiz:!!quiz, prompt:prompt, targetIds:ids, why:why, teach:teach||""};
  }

  XR.cases = [
    {
      id:"cxr-normal", region:"chest", credit:"cxr-normal.jpg",
      image:"assets/img/cxr-normal.jpg",
      hook:"Chest-wall pain after a minor knock. Erect film.",
      dx:"No acute cardiopulmonary abnormality",
      projection:"Erect PA. Dx = patient's right, Sin = patient's left.",
      targets:[{id:"rcpa", label:"Right costophrenic angle", cx:0.20, cy:0.80, r:0.09}],
      steps:[
        mcq("ripe", false, "Which quality statement fits this erect film?", ["Rotated: the medial clavicles are far from equidistant to the spinous processes","Inspiration and penetration are adequate for a first read, and both costophrenic angles are on the film","It is an AP film, so heart size cannot be judged"], 1, "You can see both angles, the spine behind the heart is just visible, and the clavicles are roughly symmetric. That is good enough to read.", "RIPE before any diagnosis."),
        mcq("airway", false, "Where is the trachea?", ["Pushed to the patient's left","Midline","Pulled to the patient's right by volume loss"], 1, "The tracheal air column sits on the midline. No shift to explain."),
        mark("breath", true, "Tap the patient's right costophrenic angle.", ["rcpa"], "It is sharp. A meniscus or blunting is not there.", "Lungs next. Compare zones with the other side."),
        mcq("heart", true, "What is the acute finding?", ["Right middle lobe consolidation","A large pneumothorax","No acute intrathoracic abnormality"], 2, "Lungs are clear, both angles are sharp, and the cardiac silhouette is not enlarged on this PA film (cardiothoracic ratio under 0.5).", "Heart size is fair game: this is erect PA."),
        mcq("plan", true, "She is comfortable, oxygen saturation is normal, and the pain is reproducible on the chest wall. What next?", ["Same-day emergency transfer for a CT pulmonary angiogram", "Analgesia, explain the normal film, and safety-net if breathlessness, haemoptysis or fever appears", "Start tuberculosis treatment because the film is from a Saudi clinic"], 1, "A normal film plus a chest-wall story in a well patient is not an emergency work-up. Tell her a normal film does not show every rib crack, and when to come back.")
      ],
      findings:["Adequate erect PA film","Midline trachea","Clear lungs and sharp costophrenic angles","Heart size within normal limits for PA"],
      management:"Treat the chest wall: analgesia, and breathing so she does not splint. No antibiotic from this film.",
      refer:"clinic",
      referText:"Stay in clinic if she is well. Send the same day if she is hypoxic, has pleuritic pain plus risk factors you cannot explain, or cannot take a deep breath after trauma.",
      pearl:"Markers first. On this film Dx is the patient's right (image left) and Sin is the patient's left. A normal film after trauma does not exclude an undisplaced rib fracture."
    },
    {
      id:"cxr-pneumonia", region:"chest", credit:"cxr-pneumonia.jpg",
      image:"assets/img/cxr-pneumonia.jpg",
      compare:"assets/img/cxr-normal.jpg",
      compareNote:"Different patient. Normal erect PA, for the heart border and the angles.",
      hook:"Four days of fever and a cough. Not confused.",
      dx:"Right middle lobe pneumonia",
      projection:"PA chest. The source file includes the author's red arrow.",
      targets:[{id:"rml", label:"Right middle lobe opacity", cx:0.33, cy:0.58, r:0.15}],
      steps:[
        mcq("ripe", false, "The author's red arrow is already on this CC0 film. What should you still check before naming a lobe?", ["Nothing — an arrow is a diagnosis","Rotation, inspiration, and which side is the patient's right","Only the cardiothoracic ratio"], 1, "An arrow is a hint, not a read. Confirm the side marker and that the film is inspired enough to see the heart borders.", "The red arrow ships with the Wikimedia file. Use it, then name the lobe yourself."),
        mark("breath", true, "Tap the opacity in the patient's right mid zone.", ["rml"], "The opacity sits against the right heart border. That silhouette is the right middle lobe.", "Patient's right is image left on a standard display."),
        mcq("breath", true, "Which border is lost, and which lobe does that name?", ["Right heart border — right middle lobe","Left hemidiaphragm — left lower lobe","Aortic knuckle — left upper lobe"], 0, "The right heart border is the right middle lobe. The right hemidiaphragm (right lower lobe) is a different silhouette.", "Silhouette sign: an opacity hides the border it touches."),
        mcq("plan", true, "He is 67, talking in sentences, pulse and blood pressure are acceptable, and he is not confused. Best primary-care move?", ["Discharge with no follow-up","Treat as community-acquired pneumonia using the local guideline, and safety-net for worsening","Book elective CT in six weeks and give no treatment"], 1, "This is lobar pneumonia. Severity still matters: confusion, low blood pressure, high respiratory rate, hypoxia, pregnancy or immunosuppression upgrades the place of care. A well adult can follow the local antibiotic guideline with a clear return plan.")
      ],
      findings:["Focal opacity silhouetting the right heart border","Right middle lobe","The arrow is the author's, not a new annotation"],
      management:"Local community-acquired pneumonia guideline. Do not copy a drug dose from this simulator. Review if he is not better, and think of tuberculosis if the story is weeks long, upper-lobe, or cavitary — this film is an acute middle-lobe pattern.",
      refer:"clinic",
      referText:"Clinic is reasonable only if he is not severe. Same-day hospital care if hypoxic, shocked, confused, or unable to drink.",
      pearl:"Right middle lobe erases the right heart border. Right lower lobe erases the right hemidiaphragm. Name the border you cannot see."
    },
    {
      id:"cxr-patchy", region:"chest", credit:"cxr-patchy.jpg",
      image:"assets/img/cxr-patchy.jpg",
      compare:"assets/img/cxr-normal.jpg",
      compareNote:"Different patient. Normal PA. This case film is AP, so do not compare heart size.",
      hook:"Older woman, flu, then a worsening cough. AP film.",
      dx:"Patchy right-base pneumonia on an AP film",
      projection:"AP. Heart size is magnified. Source: influenza B, then Haemophilus influenzae.",
      targets:[{id:"rbase", label:"Patchy right-base opacity", cx:0.30, cy:0.70, r:0.14}],
      steps:[
        mcq("ripe", false, "This is an AP film. Which statement is safe?", ["Cardiomegaly is proven because the heart looks wide","Heart size cannot be judged properly; read the lungs anyway","AP films cannot show pneumonia"], 1, "AP magnifies the heart. You may still call a focal airspace opacity.", "Projection before heart size."),
        mark("breath", true, "Tap the patchy opacity at the patient's right base.", ["rbase"], "Ill-defined opacity at the right base, not a sharp lobar silhouette and not a meniscus.", "Compare with the left base, which is clearer."),
        mcq("dx", true, "Best description?", ["A meniscus of pleural fluid","Patchy airspace opacity, in keeping with bronchopneumonia","A visceral pleural line with no lung markings"], 1, "The source illness was influenza followed by Haemophilus. The film shows delayed patchy infiltrates, which is how bronchopneumonia looks.", "Not every pneumonia is a dense lobe."),
        mcq("plan", true, "She is breathless but speaking, and older. Disposition?", ["Routine review in two weeks, no treatment","Same-day assessment, local pneumonia guideline, low threshold to admit","Reassurance: AP films are non-diagnostic"], 1, "Age plus breathlessness plus a new opacity is not a two-week wait. Use oxygen if you have it, and admit if she is hypoxic or tiring.")
      ],
      findings:["AP projection","Patchy right-base airspace opacity","No reliable comment on heart size"],
      management:"Assess severity in the room (respiratory rate, blood pressure, consciousness, oxygen if available). Follow the local guideline. Do not start a fluoroquinolone just in case it is tuberculosis if the story is chronic — this vignette is an acute post-viral picture.",
      refer:"urgent",
      referText:"Same-day care. Emergency transfer if she is hypoxic, shocked, or exhausted.",
      pearl:"Bronchopneumonia is patchy and often basal. Lobar pneumonia is dense and erases one border. Say which one you see."
    },
    {
      id:"cxr-effusion", region:"chest", credit:"cxr-effusion.jpg",
      image:"assets/img/cxr-effusion.jpg",
      compare:"assets/img/cxr-normal.jpg",
      compareNote:"Different patient. Normal angles, so you can see what a sharp costophrenic angle looks like.",
      hook:"Breathless for a week. Dull left base.",
      dx:"Large left pleural effusion",
      projection:"Upright chest. L marker on the patient's left.",
      targets:[{id:"meniscus", label:"Left effusion meniscus", cx:0.70, cy:0.52, r:0.16}],
      steps:[
        mcq("ripe", false, "Why does upright matter here?", ["Fluid layers and a meniscus only show when the patient is upright enough","Upright films hide effusions","Rotation creates a meniscus"], 0, "Supine fluid layers behind the lung and can look like a vague haze. This film is upright and the meniscus is obvious.", "Projection changes what fluid does."),
        mark("diaphragm", true, "Tap the meniscus of the white-out.", ["meniscus"], "The fluid climbs the lateral chest wall on the patient's left. That curve is the meniscus. The gastric bubble under it confirms the left side.", "A straight air-fluid level with no meniscus would make you think hydropneumothorax."),
        mcq("dx", true, "The left base is white and the right lung is aerated. Best label?", ["Left pneumonectomy with a normal right lung","Large left pleural effusion","Right upper lobe collapse"], 1, "A meniscus, a white left hemithorax, and preserved right lung. You cannot see the left hemidiaphragm through the fluid.", "Do not call the white side 'pneumonia' and stop."),
        mcq("plan", true, "She is breathless walking in, not shocked. Where does this go?", ["Aspirate it in the family-medicine room today","Same-day hospital assessment for ultrasound and a pleural plan","Oral antibiotic for a week and a routine film next month"], 1, "Large effusions need a pleural procedure decision, not a clinic needle. Same-day. If she is hypoxic or tiring, that is emergency transfer.")
      ],
      findings:["Upright film","Large left pleural effusion with a meniscus","Right lung still aerated","Gastric bubble on the left"],
      management:"Oxygen if hypoxic. Do not drain this in a routine clinic. The cause (infection, heart failure, cancer, tuberculosis) is not settled by the film alone.",
      refer:"urgent",
      referText:"Same-day secondary care. Emergency if hypoxic, shocked, or the trachea is pushed and she is crashing.",
      pearl:"Meniscus means fluid in the pleural space. Blunting of the angle is the early sign. A whole white hemithorax still needs you to ask which way the mediastinum moved."
    },
    {
      id:"cxr-ptx", region:"chest", credit:"cxr-ptx.jpg",
      image:"assets/img/cxr-ptx.jpg",
      compare:"assets/img/cxr-normal.jpg",
      compareNote:"Different patient. Lung markings should reach the chest wall. They do not, on the case film's left side.",
      hook:"Sudden chest pain and breathlessness.",
      dx:"Large left pneumothorax with mediastinal shift",
      projection:"Frontal chest. Patient's left is image right.",
      targets:[{id:"ptx", label:"Left pneumothorax, no lung markings", cx:0.78, cy:0.40, r:0.15}],
      steps:[
        mcq("airway", false, "Look at the trachea and the heart. What have they done?", ["Shifted toward the patient's left","Shifted toward the patient's right, away from the black lung","Stayed midline, so this cannot be a pneumothorax"], 1, "The mediastinum is pushed to the patient's right. The black side is the patient's left. Shift away from a pneumothorax is tension physiology until proved otherwise.", "Airway and mediastinum before you admire the black lung."),
        mark("breath", true, "Tap the peripheral zone with no lung markings.", ["ptx"], "A visceral pleural line, then black space with no vessels. That is the pneumothorax. ECG dots are not the disease.", "Follow a vessel out until it stops."),
        mcq("dx", true, "Best label for primary care?", ["Left pneumonia","Large left pneumothorax, treat as tension if he is unstable","Right pleural effusion"], 1, "Absent markings plus a pleural line on the left, with shift to the right. Unstable signs (low blood pressure, distended neck veins, severe distress) make it tension.", "Do not wait for a radiologist to use the word tension."),
        mcq("plan", true, "He is distressed. Next step?", ["Repeat the film tomorrow","Emergency transfer now. Oxygen if you have it. Decompress only if you are trained and he is peri-arrest","Oral analgesia and clinic review"], 1, "This does not go home and does not wait for a routine report. Needle decompression is for a trained person when he is dying, not a first skill to try on a stable patient in a corridor.")
      ],
      findings:["Visceral pleural line on the left","No lung markings peripheral to it","Mediastinum shifted to the right"],
      management:"High-flow oxygen if available. Emergency transfer. Do not send him in a private car if he is unstable.",
      refer:"emergency",
      referText:"Emergency now. A small pneumothorax in a well patient is still same-day secondary care, not a next-week clinic.",
      pearl:"No vessels outside a line means pneumothorax. Shift away from that side, hypotension, or severe distress means do not sit on it."
    },
    {
      id:"cxr-copd", region:"chest", credit:"cxr-copd.jpg",
      image:"assets/img/cxr-copd.jpg",
      compare:"assets/img/cxr-normal.jpg",
      compareNote:"Different patient. Compare diaphragm shape. Do not compare heart size: the case film is AP.",
      hook:"Known COPD. More sputum and more wheeze.",
      dx:"COPD with a right-upper-lobe opacity",
      projection:"AP. Hyperinflated, plus a focal opacity the source localises to the inferior right upper lobe.",
      targets:[{id:"rul", label:"Right upper lobe opacity", cx:0.33, cy:0.40, r:0.14}],
      steps:[
        mcq("diaphragm", false, "What do the diaphragms and the heart shape suggest?", ["Hyperinflation: flat diaphragms and a narrow heart","A large effusion: one diaphragm is a meniscus","Collapse: the diaphragms are pulled up on both sides"], 0, "Both diaphragms sit low and flat and the heart looks narrow and vertical. That is the COPD background. It is not the whole story.", "Read the chronic pattern, then look for what is new."),
        mark("breath", true, "Tap the extra opacity in the patient's right upper zone.", ["rul"], "On top of the hyperinflation there is a focal opacity. The source swab grew Haemophilus and the caption places it in the inferior right upper lobe.", "A 'COPD exacerbation' film can still hide pneumonia."),
        mcq("dx", true, "Best summary?", ["Pure hyperinflation, no infection to consider","Hyperinflation plus a focal opacity — infective exacerbation until proved otherwise","Left pneumothorax"], 1, "Do not stop at the flat diaphragms. A new focal opacity in a breathless patient with COPD is infection until you have a better explanation.", "AP film: do not add cardiomegaly to the list."),
        mcq("plan", true, "He is more breathless than his baseline but still speaking. Disposition?", ["Double his inhalers and review in a month","Same-day care: severity, oxygen target for COPD, local infective-exacerbation guideline","Immediate intubation in the clinic"], 1, "COPD patients are assessed the same day when they are worse. Oxygen, if given, is controlled, not automatically maximal, and antibiotics or steroids follow the local guideline. Admit if he is tiring, hypoxic on his new baseline, or confused.")
      ],
      findings:["Hyperinflation with flat diaphragms","Focal right-upper opacity","AP film"],
      management:"Treat as an infective exacerbation, not as 'just COPD'. Check what is new against an old film if you have one. Local guideline for steroids, antibiotics and the oxygen target.",
      refer:"urgent",
      referText:"Same-day. Emergency if he is exhausted, has a silent chest, or is severely hypoxic.",
      pearl:"Flat diaphragms are the chronic disease. A focal opacity is the reason he came today."
    },
    {
      id:"cxr-hf", region:"chest", credit:"cxr-hf.jpg",
      image:"assets/img/cxr-hf.jpg",
      compare:"assets/img/cxr-hf-after.jpg",
      compareNote:"Same patient, about eight days later, after treatment. PA pair.",
      samePatient:true,
      hook:"Orthopnoea and swollen ankles. No chest pain.",
      dx:"Decompensated heart failure",
      projection:"Erect PA. The compare frame is the same woman after treatment.",
      targets:[{id:"heart", label:"Enlarged heart and perihilar congestion", cx:0.52, cy:0.55, r:0.16}],
      steps:[
        mcq("ripe", false, "This pair is erect PA. What may you say about heart size?", ["Nothing, because only AP films show the heart","Cardiothoracic ratio can be judged, and it is increased on the first film","The heart is small"], 1, "On the first PA film the cardiac silhouette is well over half the thoracic width. The later film is smaller and the lungs are clearer.", "Use the compare button. Same patient."),
        mark("heart", true, "Tap the enlarged cardiac silhouette.", ["heart"], "The heart is broad and the hila are hazy, with upper-lobe vessels and basal veiling. That is congestion, not a lobar pneumonia.", "Perihilar haze plus a big heart is the pattern."),
        mcq("dx", true, "Best label for the first film?", ["Isolated right pneumothorax","Decompensated cardiac failure","Normal inspiratory effort only"], 1, "Big heart, congested lungs, and a film days later that has improved. That sequence is heart failure treatment, which is what the source title describes.", "One hazy base can be infection. Both hila plus a big heart is the cardiac story."),
        mcq("plan", true, "She can speak, has no chest pain, and oxygen is a little low. Disposition?", ["Start a new antibiotic and discharge","Same-day heart-failure pathway: diuretic if overloaded and stable, urgent echo if this is new, admit if hypoxic","Elective echo in three months, no treatment today"], 1, "Pulmonary oedema is not a routine appointment. Chest pain or shock makes it emergency (treat as possible acute coronary syndrome). A stable overloaded patient still needs same-day care and a plan for the cause.")
      ],
      findings:["PA film, so heart size counts","Cardiomegaly","Perihilar congestion","Clearer, smaller heart on the follow-up frame"],
      management:"Sit her up. Oxygen if hypoxic. Diuretic only if you are following a heart-failure pathway and she is not shocked. Look for the cause: ischaemia, arrhythmia, valve disease, missed medicines.",
      refer:"urgent",
      referText:"Same-day. Emergency if shocked, severely hypoxic, or the pain sounds cardiac.",
      pearl:"Hold Compare. Same patient, days apart, is more honest than a different person's normal film. Upper-lobe blood diversion and a big heart beat a single label of 'infection'."
    },
    {
      id:"cxr-tb", region:"chest", credit:"cxr-tb.jpg",
      image:"assets/img/cxr-tb.jpg",
      compare:"assets/img/cxr-normal.jpg",
      compareNote:"Different patient. A normal lung is not full of tiny nodules.",
      hook:"Three weeks of fever, night sweats and weight loss.",
      dx:"Miliary tuberculosis pattern",
      projection:"Frontal chest. Diffuse micronodules.",
      targets:[
        {id:"rnod", label:"Right-lung micronodules", cx:0.32, cy:0.40, r:0.13},
        {id:"lnod", label:"Left-lung micronodules", cx:0.70, cy:0.46, r:0.12}
      ],
      steps:[
        mcq("breath", false, "How are the opacities spread?", ["One dense lobe","Innumerable tiny nodules through both lungs","A single cavity at the apex only"], 1, "Both lungs are seeded with tiny nodules. That is miliary, not lobar pneumonia.", "Step back. If every zone looks the same, think diffuse disease."),
        mark("breath", true, "Tap a cluster of the tiny nodules.", ["rnod","lnod"], "They are everywhere, more obvious in the upper and mid zones on this film. You do not need to find one 'main' nodule.", "Miliary means millet seeds: many, small, both lungs."),
        mcq("dx", true, "In a Saudi primary-care clinic, the pattern plus this story is first?", ["Typical viral bronchitis","Miliary tuberculosis until proved otherwise","Healed rib fractures"], 1, "Weeks of fever, sweats and weight loss with a miliary film is tuberculosis until the work-up says otherwise. Fungi and metastatic disease can look similar and are not clinic diagnoses.", "Do not file this as ordinary pneumonia."),
        mcq("plan", true, "She is unwell and febrile. What do you not do?", ["Send her today for isolation, sputum or other samples, and hospital assessment","Start a fluoroquinolone alone and review next month","Check glucose and HIV status as part of the hospital work-up, not instead of referral"], 1, "A fluoroquinolone can make tuberculosis harder to culture and delays the right drugs. This pattern needs same-day secondary care, infection control, and a full work-up. Miliary disease can deteriorate quickly.")
      ],
      findings:["Diffuse bilateral micronodules","Clinical story of weeks, not days","Not a lobar pneumonia"],
      management:"Mask, same-day referral, do not start a single antibiotic that treats tuberculosis badly. Household screening is the TB programme's job once the diagnosis is confirmed.",
      refer:"emergency",
      referText:"Same-day hospital care. Treat as emergency if she is hypoxic, confused, or has neck stiffness (miliary disease can involve the meninges).",
      pearl:"In the Kingdom, tuberculosis is still a primary-care diagnosis to suspect. Miliary disease is a can't-miss pattern: tiny nodules, both lungs, a systemic story."
    },
    {
      id:"cxr-ribs", region:"chest", credit:"cxr-ribs.jpg",
      image:"assets/img/cxr-ribs.jpg",
      compare:"assets/img/cxr-normal.jpg",
      compareNote:"Different patient. Use it to see smooth cortical rib lines.",
      hook:"Fell onto the left chest. Tender over several ribs.",
      dx:"Multiple left rib fractures",
      projection:"Upright chest. R marker on the patient's right, so the injured side is image right.",
      targets:[{id:"ribs", label:"Left lateral rib fractures", cx:0.82, cy:0.40, r:0.13}],
      steps:[
        mcq("else", false, "Which side is injured, using the R marker?", ["Patient's right, image left","Patient's left, image right","The marker is decorative"], 1, "The R marker is on the image left, which is the patient's right on a standard frontal film. The cortical breaks are on the opposite, left, side. The source describes fractures of the left 2nd to 10th ribs.", "Everything else: bones are part of a chest read."),
        mark("else", true, "Tap the disrupted left ribs.", ["ribs"], "The lateral left cortex is buckled and discontinuous, worst around the mid ribs. That is not a normal vessel.", "Trace each rib like a ring. A break in the white line is a fracture."),
        mcq("breath", true, "What else must you look for on this film?", ["A left pneumothorax or contusion under the fractures","Only the clavicles","Cardiomegaly as the main diagnosis"], 0, "Rib fractures hurt, but the danger is the lung underneath: pneumothorax, contusion, or a flail segment if a segment of chest wall is free. Do not stop at the bone.", "Two injuries live on one film."),
        mcq("plan", true, "Several ribs, he is sore, and you are not sure the lung is clear. Disposition?", ["Bind the chest tightly and see him in a month","Same-day emergency assessment, analgesia, and a proper look for pneumothorax","No analgesia, because pain helps him breathe"], 1, "Multiple ribs in an older or breathless patient go to hospital the same day. Tight binding causes pneumonia. Analgesia and deep breaths are the treatment when the lung is safe.")
      ],
      findings:["Multiple left rib fractures","Must exclude pneumothorax and contusion","Upright film with a side marker"],
      management:"Analgesia that lets him breathe. Incentive breathing. Do not strap the chest. Low threshold for ED review when more than one rib is broken.",
      refer:"urgent",
      referText:"Same-day ED. Emergency ambulance if hypoxic, shocked, or the chest wall is flail.",
      pearl:"A chest film after trauma is a lung film that happens to show ribs. Count the broken ribs, then look again at the pleural line."
    },
    {
      id:"cxr-nodules", region:"chest", credit:"cxr-nodules.jpg",
      image:"assets/img/cxr-nodules.jpg",
      compare:"assets/img/cxr-normal.jpg",
      compareNote:"Different patient. Normal vessels are not discrete nodules.",
      hook:"Cough for two months. He feels otherwise well. Known sarcoidosis on the source film.",
      dx:"Diffuse nodular opacities (sarcoidosis pattern)",
      projection:"AP chest. Nodules, mostly lower zones, from verified sarcoidosis.",
      targets:[
        {id:"rnod", label:"Right-base nodules", cx:0.30, cy:0.72, r:0.12},
        {id:"lnod", label:"Left-base nodules", cx:0.68, cy:0.70, r:0.12}
      ],
      steps:[
        mcq("ripe", false, "This is AP. What will you not claim?", ["There are multiple nodules","The cardiothoracic ratio proves a cardiomyopathy","The bases are more involved than the apices"], 1, "You can describe nodules on an AP film. You cannot measure heart size on it.", "Separate what the film can and cannot say."),
        mark("breath", true, "Tap a cluster of nodules.", ["rnod","lnod"], "Soft-tissue nodules sit in both lower zones. They are larger and rounder than normal vessels.", "Nodules have edges. Vessels branch."),
        mcq("dx", true, "A well man with a chronic cough and many nodules. Worst first move?", ["One week of amoxicillin and no follow-up","Refer for a proper work-up: sarcoid, tuberculosis, metastases and others are not separated on this film","Call it a solitary lung cancer and book surgery"], 1, "This source film is sarcoidosis, but you must not make that diagnosis from the pattern alone in clinic. Multiple nodules are a referral, not a course of ordinary pneumonia treatment. Tuberculosis is on the list in Saudi practice.", "There is no single mass on this film. Do not invent one."),
        mcq("plan", true, "He is well, afebrile, and not hypoxic. Disposition?", ["Emergency intubation","Prompt respiratory referral, not a month of blind antibiotics","Ignore, because he is comfortable"], 1, "Well does not mean no disease. He needs a planned, prompt work-up. Same-day admission is for the unwell, the hypoxic, or the person you suspect of active contagious tuberculosis with a cavitary film.")
      ],
      findings:["Multiple bilateral nodules, basal predominance","AP film","Not a solitary mass and not lobar pneumonia"],
      management:"Do not give a fluoroquinolone 'to cover atypical infection' if tuberculosis is possible. Refer. Old films, if any, change the pace.",
      refer:"urgent",
      referText:"Prompt specialty referral. Emergency only if he is unwell, hypoxic, or haemoptysis is significant.",
      pearl:"Many nodules are a different disease from one spiculated mass. This pack has no verified solitary-mass film; say 'nodules' when you see nodules."
    },
    {
      id:"msk-wrist", region:"msk", credit:"msk-wrist.jpg",
      image:"assets/img/msk-wrist.jpg",
      hook:"Fall on the hand. Snuffbox is not tender. He can use the thumb.",
      dx:"Normal wrist radiograph",
      projection:"Dorsoplantar wrist. Adult.",
      targets:[{id:"scaph", label:"Scaphoid", cx:0.48, cy:0.50, r:0.10}],
      steps:[
        mcq("align", false, "Alignment of the radius, lunate and capitate on this single view?", ["There is an obvious dislocation","The carpus lines up and no bone is grossly displaced","The lunate is spilled forward"], 1, "On this DP view the carpal arcs are smooth and nothing is dislocated. A lateral would still be needed if the story was a real dislocation.", "ABCS starts with alignment, even when you expect normal."),
        mark("bone", true, "Tap the scaphoid. You are checking that its cortex is intact.", ["scaph"], "The scaphoid waist has no lucent line on this film. That does not finish the exam: snuffbox tenderness would still be treated as a fracture.", "Find the scaphoid every time, normal or not."),
        mcq("joint", false, "Joint spaces and soft tissue?", ["Destroyed carpus","Preserved spaces, no dramatic swelling", "A gull-wing distal interphalangeal joint"], 1, "Spaces are even. There is no gouty or erosive pattern. This is a normal adult wrist from the source caption.", "Cartilage is the gap. Soft tissue is the grey around the bones."),
        mcq("plan", true, "Snuffbox is not tender and the film is normal. Plan?", ["Thumb spica for six weeks anyway","Symptomatic treatment and a return instruction if snuffbox pain appears","Same-day CT of every FOOSH"], 1, "Clinical scaphoid tenderness beats a normal film. Without that tenderness, do not immobilise everyone. Say what would bring him back.")
      ],
      findings:["No fracture line","Intact scaphoid on this view","No dislocation"],
      management:"Sprain care if the exam agrees. Document the snuffbox. A second view (lateral) is still the standard pair when you are worried.",
      refer:"clinic",
      referText:"Clinic. Same-day imaging review or a spica if the snuffbox is tender, even when the film is normal.",
      pearl:"Ottawa-style thinking applies: the exam orders the film, and a normal film does not erase a tender snuffbox."
    },
    {
      id:"msk-colles", region:"msk", credit:"msk-colles.jpg",
      image:"assets/img/msk-colles.jpg",
      compare:"assets/img/msk-wrist.jpg",
      compareNote:"Different patient, DP only. Use it for a normal distal radius, not as a matched lateral.",
      hook:"Older woman, fall on the outstretched hand. Dinner-fork wrist.",
      dx:"Colles fracture of the distal radius",
      projection:"AP and lateral. L marker on the lateral.",
      targets:[
        {id:"ap", label:"Distal radius on the AP", cx:0.32, cy:0.55, r:0.09},
        {id:"lat", label:"Dorsal tilt on the lateral", cx:0.74, cy:0.46, r:0.10}
      ],
      steps:[
        mcq("align", false, "Which view shows the dorsal tilt that defines Colles?", ["The AP on the left","The lateral on the right","Neither — Colles is a clinical diagnosis only"], 1, "The lateral shows the distal fragment tilted dorsally, the dinner fork. The AP shows the break but not the direction of tilt.", "Two views are the case, not a luxury."),
        mark("bone", true, "Tap the distal radius fracture on either view.", ["ap","lat"], "The metaphysis is impacted and the lateral shows dorsal displacement. Check the ulnar styloid on the AP as well; it is often avulsed.", "The break is in the bone, not in the marker."),
        mcq("dx", true, "Name the injury.", ["Smith fracture (volar tilt)","Colles fracture (dorsal tilt of the distal radius)","Scaphoid waist fracture only"], 1, "Fall on the outstretched hand, dorsal tilt, distal radius: Colles. Smith tilts the other way and is a different mechanism.", "Direction of tilt is the name."),
        mcq("plan", true, "The fracture is displaced. Median nerve is a must-check. Disposition?", ["Futura splint in clinic and review in three weeks","Same-day fracture care for reduction assessment", "No immobilisation because the lateral already proves it"], 1, "Displaced Colles fractures need a same-day decision about reduction. Check and write down median-nerve function (sensation in the index finger, thenar power) before and after any splint.")
      ],
      findings:["Distal radius fracture","Dorsal angulation on the lateral","Displaced — not a buckle"],
      management:"Immobilise for comfort, elevate, check the median nerve and the skin. Do not send a displaced wrist to a routine week-later clinic.",
      refer:"urgent",
      referText:"Same-day ED or fracture clinic. Emergency if the hand is pale, pulseless, or the skin is threatened.",
      pearl:"If you only had the AP you would know there was a break and still not know Colles from Smith. Ask for the lateral."
    },
    {
      id:"msk-scaphoid", region:"msk", credit:"msk-scaphoid.jpg",
      image:"assets/img/msk-scaphoid.jpg",
      compare:"assets/img/msk-wrist.jpg",
      compareNote:"Different patient. Normal scaphoid, for the waist.",
      hook:"Fall. Anatomical snuffbox is tender.",
      dx:"Scaphoid waist fracture",
      projection:"DP wrist, magnified on the carpus.",
      targets:[{id:"waist", label:"Scaphoid waist fracture line", cx:0.46, cy:0.51, r:0.12}],
      steps:[
        mcq("bone", false, "Why is the scaphoid the bone you look for twice?", ["It never fractures","The waist has a poor blood supply and a missed fracture risks avascular necrosis","It is outside the snuffbox"], 1, "Proximal fractures and waist fractures can lose blood supply. A tender snuffbox is treated even if you cannot see a line.", "Know why the bone matters before you hunt the line."),
        mark("bone", true, "Tap the fracture line across the scaphoid.", ["waist"], "A lucent line crosses the waist. Compare with the normal wrist if you want the intact version.", "The line is inside the bone, not the joint space next to it."),
        mcq("dx", true, "Best label?", ["Distal radius Colles fracture","Scaphoid waist fracture","First metacarpal base fracture"], 1, "The radius cortex here is not the dinner-fork injury. The line is in the scaphoid.", "Name the bone, then the part of the bone."),
        mcq("plan", true, "Plan?", ["Buddy-tape and discharge with no follow-up","Thumb spica and same-day or next fracture-clinic review","Immediate surgery in the family clinic"], 1, "Immobilise the thumb, do not call it a sprain, and hand it to someone who manages scaphoid fractures. A cast in clinic without follow-up is how avascular necrosis is missed.")
      ],
      findings:["Lucent line across the scaphoid waist","Tender snuffbox in the story","Not a distal-radius Colles injury"],
      management:"Thumb spica, elevation, written advice. Document the exam. Further views or MRI are the specialist's choice if a later film is still 'normal' but the snuffbox stays tender.",
      refer:"urgent",
      referText:"Fracture clinic promptly. Emergency if the hand is ischaemic, which is rare for an isolated scaphoid.",
      pearl:"Snuffbox tenderness plus a normal film is still a scaphoid fracture until a specialist says otherwise. This film happens to show the line."
    },
    {
      id:"msk-ankle", region:"msk", credit:"msk-ankle.jpg",
      image:"assets/img/msk-ankle.jpg",
      hook:"Twisted ankle. Cannot take four steps. Tender on both malleoli.",
      dx:"Trimalleolar ankle fracture (unstable)",
      projection:"Mortise / AP ankle. Post-operative film from the same source was cropped off.",
      targets:[{id:"mortise", label:"Broken ankle mortise", cx:0.42, cy:0.66, r:0.16}],
      steps:[
        mcq("align", false, "Ottawa ankle rule, before you even admire the film: does this exam need a radiograph?", ["No, because he can hop","Yes: malleolar pain, bony tenderness, and he cannot take four steps","Only if he is over 55"], 1, "Pain in the malleolar zone plus inability to walk four steps is enough. Age over 55 is a knee rule, not an ankle rule.", "Rules decide who gets the film. He already has one, and it is not subtle."),
        mark("bone", true, "Tap the fracture at the mortise.", ["mortise"], "The distal fibula is broken at the level of the joint, the medial malleolus is a separate fragment, and the posterior tibial lip is involved. That is a trimalleolar injury.", "Look at both malleoli, not only the swollen side."),
        mcq("joint", true, "Weber, in one line: a fibular fracture at the syndesmosis with a broken medial side is?", ["Weber A, stable, boot and discharge","Unstable (Weber B/C behaviour, here trimalleolar)","A sprain, because the talus is still visible"], 1, "Weber A is below the syndesmosis and can be stable. A break at or above the syndesmosis, or any second malleolus, is unstable. This source is a trimalleolar fracture.", "Stability decides the boot versus the operating theatre."),
        mcq("plan", true, "Disposition from clinic?", ["Walking boot and review in ten days","Same-day orthopaedics. Check skin, pulses and sensation first","Reduce it yourself with no analgesia"], 1, "Unstable ankle fractures are same-day hospital injuries. Document circulation and nerves. Do not put a displaced ankle in a clinic boot and hope.")
      ],
      findings:["Fibular fracture at the joint line","Medial malleolus fragment","Posterior malleolus involved","Ottawa positive"],
      management:"Splint for comfort, elevate, neurovascular observations, nil by mouth if theatre is likely. Same-day ortho.",
      refer:"urgent",
      referText:"Same-day ED or ortho. Emergency ambulance if the foot is ischaemic or the skin is breaking over bone.",
      pearl:"Ottawa gets the film. Weber plus the number of malleoli decides urgency. One intact mortise is not a sprain when two cortices are broken."
    },
    {
      id:"msk-hip", region:"msk", credit:"msk-hip.jpg",
      image:"assets/img/msk-hip.jpg",
      hook:"80-year-old, fell in the bathroom. Leg short and externally rotated. Cannot stand.",
      dx:"Femoral neck fracture",
      projection:"AP hip. The source image includes a blue arrow.",
      targets:[{id:"neck", label:"Femoral neck fracture", cx:0.60, cy:0.46, r:0.12}],
      steps:[
        mcq("align", false, "The leg is short and turned out. That story plus inability to walk means?", ["A groin strain until the film is perfect","A hip fracture until proved otherwise, including by further imaging if the film looks normal","Osteoarthritis only"], 1, "The clinical hip fracture is admitted even when the first film is subtle. This film is not subtle, but the rule is the point.", "The story is the diagnosis. The film confirms it."),
        mark("bone", true, "Tap the fracture in the femoral neck. Ignore the arrow if you can — find the cortex.", ["neck"], "The neck is broken between the head and the trochanters. The head no longer sits in a smooth line with the neck.", "Trace Shenton's line: the curve under the neck into the obturator foramen."),
        mcq("dx", true, "Best label?", ["Anterior shoulder dislocation","Intracapsular femoral neck fracture","Isolated pubic ramus fracture as the only injury"], 1, "The break is in the femoral neck. Blood supply to the head is at risk, which is why the garden of classifications exists and why ortho, not clinic follow-up, owns it.", "Pubic rami can break too. They are not this film's main injury."),
        mcq("plan", true, "Disposition?", ["Analgesia and send home with a frame if the family can cope","Emergency admission, pain relief, and ortho. Do not send her home on this film","Physiotherapy referral in a fortnight"], 1, "Neck-of-femur fractures are admitted. Pain relief in the room is part of the job. A normal film with this story is still admitted for MRI or CT.")
      ],
      findings:["Femoral neck fracture","Clinical shortening and external rotation","Not a clinic discharge"],
      management:"Analgesia, pressure areas, nil by mouth, tell ortho. Look for why she fell: blood pressure, infection, medicines, heart rhythm.",
      refer:"emergency",
      referText:"Emergency admission. A 'normal' film does not cancel this story.",
      pearl:"If she cannot walk after a fall, a broken hip is the diagnosis until imaging, sometimes more than one test, says no."
    },
    {
      id:"msk-knee", region:"msk", credit:"msk-knee.jpg",
      image:"assets/img/msk-knee.jpg",
      hook:"25-year-old, twisted the knee. Walks four steps, flexes fully, patella and fibular head are not tender.",
      dx:"Normal knee — Ottawa negative",
      projection:"AP right knee. Dx marker. Adult, no injury on the source caption.",
      targets:[{id:"joint", label:"Preserved tibiofemoral joint", cx:0.52, cy:0.57, r:0.09}],
      steps:[
        mcq("align", false, "Ottawa knee: which finding is NOT a reason for a film?", ["Age 55 or older","Isolated tenderness of the patella","Ability to walk four steps and flex to 90, with no bony tenderness"], 2, "The rule asks for a film if age is 55 or more, the patella or fibular head is tender in isolation, flexion fails at 90, or he cannot take four steps. This vignette has none of those.", "Say the rule out loud. It is short."),
        mark("joint", true, "Tap the tibiofemoral joint space.", ["joint"], "The gap is preserved on both sides. No osteophyte, no fracture line, the fibular head is intact.", "Cartilage is the dark gap. Bone is the white cortex."),
        mcq("dx", true, "Best report?", ["Medial compartment osteoarthritis","No fracture and a preserved joint on this AP film","Tibial plateau fracture"], 1, "This is a normal adult AP knee. One view does not exclude every injury, but nothing on this film is a fracture or established osteoarthritis.", "Do not call joint-space loss that you cannot see."),
        mcq("plan", true, "Exam is Ottawa negative and the film, already taken, is normal. Plan?", ["Knee immobiliser for six weeks","Symptom care and red-flag advice (locking, giving way, a tense effusion)","Same-day MRI for every twist"], 1, "A negative rule and a normal film is a sprain or soft-tissue injury until a new sign appears. A tense effusion or a locked knee is a different disposition.")
      ],
      findings:["Ottawa knee negative","Preserved joint space","No fracture of the patella, plateau or fibular head on this view"],
      management:"Rest, ice as comfort, movement as pain allows. No immobiliser by default.",
      refer:"clinic",
      referText:"Clinic. Same-day review if he cannot straight-leg raise, the knee is locked, or a large effusion appears.",
      pearl:"Ottawa knee: 55, patella, fibular head, 90 degrees, four steps. This case is the 'do not over-image' twin of the patella fracture."
    },
    {
      id:"msk-shoulder", region:"msk", credit:"msk-shoulder.jpg",
      image:"assets/img/msk-shoulder.jpg",
      hook:"Young man, shoulder popped out getting out of bed. Holds the arm.",
      dx:"Anterior shoulder dislocation",
      projection:"AP left shoulder, before reduction. Sin marker.",
      targets:[{id:"head", label:"Dislocated humeral head", cx:0.50, cy:0.55, r:0.14}],
      steps:[
        mcq("align", false, "Where should the humeral head sit?", ["On the glenoid, under the acromion","Below the coracoid, in the axilla, as on this film","In the elbow joint"], 0, "Normal is a head facing the glenoid. Here the head has dropped down and in, and the glenoid is empty. The source confirms an anterior dislocation; a Y view, if you had one, would show it sitting in front.", "Alignment is the whole diagnosis."),
        mark("bone", true, "Tap the humeral head where it is now.", ["head"], "The round head is inferior to the glenoid. That position is the dislocation. Look also for a fracture of the greater tuberosity, which often comes with it.", "The empty socket is the negative of the same finding."),
        mcq("soft", true, "Which nerve do you test before and after reduction?", ["Axillary nerve, sensation over the deltoid badge area","Olfactory nerve","Femoral nerve"], 1 ? 0 : 0, "The axillary nerve wraps the neck of the humerus. Badge-area sensation and deltoid activation. Also check pulses. Write it down before anyone reduces the shoulder.", "Soft tissue includes nerve and vessel, not only swelling."),
        mcq("plan", true, "Disposition?", ["Sling and fracture clinic in two weeks, still dislocated","Emergency reduction in a place that can sedate and re-image","Family-clinic reduction with no monitoring, because it is common"], 1, "An acute dislocation is reduced the same day by someone who does it, with sedation, a check film, and a nerve exam. A clinic that cannot do that transfers. Do not send him home dislocated.")
      ],
      findings:["Humeral head off the glenoid","Anterior dislocation on the source Y-view description","Axillary nerve must be examined"],
      management:"Support the arm, check nerve and pulse, transfer for reduction. Ask about seizures or electric shock if the story is odd (those can be posterior).",
      refer:"emergency",
      referText:"Emergency department now, not a next-week clinic.",
      pearl:"Empty glenoid, head below the coracoid: anterior until a second view says otherwise. Badge-area sensation every time."
    },
    {
      id:"msk-clavicle", region:"msk", credit:"msk-clavicle.jpg",
      image:"assets/img/msk-clavicle.jpg",
      hook:"Direct blow to the shoulder. Skin is intact. Hand is pink, sensation normal.",
      dx:"Displaced midshaft clavicle fracture",
      projection:"AP clavicle. The source includes a blue arrow.",
      targets:[{id:"clav", label:"Midshaft clavicle fracture", cx:0.46, cy:0.22, r:0.11}],
      steps:[
        mcq("align", false, "Most clavicle fractures, including this one, sit in which third?", ["Middle third","Medial end only","They are all lateral"], 0, "The middle third takes most clavicle fractures. Lateral-third fractures behave more like acromioclavicular injuries and displace differently.", "Say the third. It changes follow-up."),
        mark("bone", true, "Tap the break in the clavicle, not the arrow.", ["clav"], "The cortex is overlapped and displaced in the middle third. The arrow on the source points at it; the break is the white bone above the arrow.", "Follow the S of the clavicle until the line stops."),
        mcq("soft", true, "Skin intact, pulse and sensation normal. What are you still worried about?", ["Nothing else exists","Skin tenting, neurovascular compromise, and an open injury — none of which this vignette has","A mandatory pneumothorax with every clavicle fracture"], 1, "Look at the skin and the hand. A pneumothorax is possible with a violent mechanism but is not automatic. This story is a closed, neurovascularly intact midshaft break.", "Soft tissue decides emergency versus clinic."),
        mcq("plan", true, "Disposition for this closed, sensate, pink arm?", ["No sling, because movement heals bone","Sling, analgesia, and fracture-clinic follow-up","Same-night surgery in every midshaft fracture"], 1, "Most closed midshaft fractures are sling and clinic, even when displaced, unless the skin is tented, the fracture is open, the vessels or nerves are out, or it is a floating shoulder. The orthopaedic team decides about fixation. Do not promise an operation in the corridor.")
      ],
      findings:["Displaced middle-third clavicle fracture","Skin and neurovascular exam intact in the vignette","Arrow is part of the source file"],
      management:"Sling, analgesia, pendular movements when comfortable, written skin advice. Fracture clinic.",
      refer:"urgent",
      referText:"Fracture clinic within a few days. Emergency department now if the skin is white over the fragment, the hand is pale, or sensation is lost.",
      pearl:"Middle third, closed, nerves intact: sling and a proper clinic. Tenting skin or a dead hand: that hour, not that week."
    },
    {
      id:"msk-greenstick", region:"msk", credit:"msk-greenstick.jpg",
      image:"assets/img/msk-greenstick.jpg",
      hook:"Child fell off a bike onto the forearm. Fingers are pink and moving.",
      dx:"Greenstick fracture of radius and ulna",
      projection:"Paediatric forearm. Red arrows on the source point at the cortical bends.",
      targets:[
        {id:"ulna", label:"Ulnar greenstick", cx:0.38, cy:0.55, r:0.09},
        {id:"radius", label:"Radial greenstick", cx:0.58, cy:0.54, r:0.09}
      ],
      steps:[
        mcq("bone", false, "A greenstick fracture in a child is?", ["Both cortices snapped through, as in an adult","One cortex broken, the other bent, because the periosteum is thick","A Salter-Harris injury of the growth plate only"], 1, "Children bend. One side of the cortex fails and the other holds. This film shows that in both forearm bones.", "Say 'greenstick' only when one cortex is intact."),
        mark("bone", true, "Tap either cortical bend in the shaft.", ["ulna","radius"], "Both the ulna and the radius have a buckle in the shaft. The source arrows sit beside them. The growth plates at the wrist are a different line: they are smooth and matched, not a fracture.", "Shaft first, growth plate second, so you do not call the physis a break."),
        mcq("dx", true, "How is this different from the supracondylar case?", ["It is an elbow emergency with brachial-artery risk","It is a forearm shaft injury. Neurovascularly intact, it is a fracture-clinic problem, not a brachial-artery emergency","It does not need any follow-up"], 1, "Supracondylar fractures threaten the brachial artery and the forearm compartments. A greenstick forearm needs a proper plaster and a children's fracture clinic, urgently but not as a vascular emergency when the hand is pink.", "Place the bone. Urgency follows the place."),
        mcq("plan", true, "Fingers pink, moving, sensation present. Plan?", ["Advise the family it will remodel with no review","Immobilise and fracture-clinic review within a day or two","Manipulate in the family clinic with no image intensifier"], 1, "Angled both-bone forearm fractures in children are reduced by people who do paediatric orthopaedics, often the same day or next day. Remodelling is real and is not a reason to skip follow-up.")
      ],
      findings:["Both-bone forearm","Greenstick cortical breach","Hand neurovascularly intact in the vignette"],
      management:"Immobilise, elevate, check fingers. Do not send home with a crepe bandage.",
      refer:"urgent",
      referText:"Children's fracture service the same day or next day. Emergency if the fingers are pale, numb, or the pain is escalating (compartment).",
      pearl:"Growth plates are supposed to be there. A greenstick is a kink in the shaft cortex. Supracondylar is a different bone and a different clock."
    },
    {
      id:"msk-supra", region:"msk", credit:"msk-supra.jpg",
      image:"assets/img/msk-supra.jpg",
      hook:"Child, fall onto the elbow. Refusing to move it.",
      dx:"Displaced supracondylar humerus fracture",
      projection:"Lateral elbow. Source letters: H humerus, R radius, U ulna. Arrow marks the fracture.",
      targets:[{id:"supra", label:"Supracondylar fracture", cx:0.46, cy:0.40, r:0.12}],
      steps:[
        mcq("align", false, "On a normal lateral elbow, the anterior humeral line passes through?", ["The middle third of the capitellum","The radial head only","The olecranon and nowhere else"], 0, "Draw a line down the front of the humerus. It should cut the middle third of the capitellum. If the capitellum sits behind that line, the fracture is displaced backwards.", "The line is the test, even when an arrow is already printed."),
        mark("bone", true, "Tap the supracondylar break.", ["supra"], "The distal humerus is fractured and the capitellum is displaced. This is not a subtle sail-sign case; it is a displaced supracondylar fracture.", "H is the humerus. The break is at its far end, above the joint."),
        mcq("soft", true, "What do you examine and write down now?", ["Only the knee","Radial pulse, capillary refill, and median, radial and ulnar nerve function","Vision"], 1, "The brachial artery and the nerves cross this fracture. A pink hand can still hide an evolving compartment syndrome. Pain on passive finger extension is a red flag.", "Soft tissue is the emergency, not the cortex."),
        mcq("plan", true, "Disposition?", ["Sling and next week's clinic","Emergency orthopaedics now. Keep him nil by mouth","Reassure: children's elbows always look like this"], 1, "Displaced supracondylar fractures (Gartland III pattern of displacement) go to theatre-capable orthopaedics the same hour, not the same week. Even an undisplaced one is a same-day specialist decision.")
      ],
      findings:["Displaced supracondylar humerus fracture","Posterior displacement","Neurovascular exam is mandatory"],
      management:"Immobilise as found, nil by mouth, urgent transfer, serial nerve and pulse checks on the way. Analgesia.",
      refer:"emergency",
      referText:"Emergency transfer to orthopaedics. Do not pass through a routine fracture clinic next week.",
      pearl:"Anterior humeral line and a sail sign catch the undisplaced ones. A pulseless white hand is an emergency even before the film is up."
    },
    {
      id:"msk-hand", region:"msk", credit:"msk-hand.jpg",
      image:"assets/img/msk-hand.jpg",
      hook:"76-year-old with stiff fingers for years. No morning stiffness of an hour, no hot swollen wrist.",
      dx:"Osteoarthritis of the hand",
      projection:"DP hand. A rectangle on one digit is part of the source file.",
      targets:[
        {id:"dip1", label:"DIP osteoarthritis", cx:0.70, cy:0.15, r:0.09},
        {id:"dip2", label:"Another DIP", cx:0.48, cy:0.10, r:0.08}
      ],
      steps:[
        mcq("joint", false, "Which joints does typical hand osteoarthritis prefer?", ["Distal interphalangeal joints and the thumb base","Metacarpophalangeal joints and the wrist, like rheumatoid arthritis","Only the elbow"], 0, "Osteoarthritis of the hand lives at the DIPs (Heberden nodes) and often the thumb carpometacarpal joint. Rheumatoid arthritis prefers the MCPs and the wrist and spares the DIPs.", "Cartilage and distribution before the label."),
        mark("joint", true, "Tap a distal interphalangeal joint that is worn.", ["dip1","dip2"], "The joint space is narrow and the bone is peaked. The boxed digit shows the gull-wing contour the source describes. Other DIPs are involved too.", "Gull-wing is the shape of the worn DIP, not a diagnosis of infection."),
        mcq("dx", true, "Best label, given a chronic story and this distribution?", ["Acute septic arthritis","Hand osteoarthritis","A scaphoid fracture"], 1, "Years of stiffness, DIPs, no hot joint. The source case was a farmer with no tests for rheumatoid arthritis or gout. You still separate septic arthritis clinically: one hot joint is not this story.", "Distribution is the diagnosis."),
        mcq("plan", true, "She wants pain relief and can use the hand. Plan?", ["Same-day emergency surgery","Primary care: education, topical anti-inflammatory if her stomach and kidneys allow, splint for the thumb base, refer if function fails","Methotrexate started today from the film"], 1, "Osteoarthritis is a clinic disease. Refer for injection or surgery when pain beats function. Do not start a disease-modifying drug from a film, and do not miss a single hot joint, which is septic until proved otherwise.")
      ],
      findings:["DIP joint-space loss and osteophytes","Gull-wing contour","Not an MCP-wrist rheumatoid pattern"],
      management:"Explain, hand exercises, topical NSAID if safe, thumb splint if the base of the thumb is the painful joint. Review medicines (kidney, stomach, heart) before any oral NSAID.",
      refer:"clinic",
      referText:"Stay in clinic. Refer electively if the thumb base or a DIP stops her working. Same-day if one joint is hot and you suspect infection or crystal arthritis.",
      pearl:"DIPs and the thumb base: osteoarthritis. MCPs and the wrist: think rheumatoid. One hot joint: think sepsis, whatever the film shows."
    },
    {
      id:"msk-patella", region:"msk", credit:"msk-patella.jpg",
      image:"assets/img/msk-patella.jpg",
      compare:"assets/img/msk-knee.jpg",
      compareNote:"Different patient. Normal AP knee. The patella sits over the femur; this case is the fracture film.",
      hook:"Direct blow to the kneecap. He cannot hold the leg straight against gravity.",
      dx:"Vertical patella fracture",
      projection:"Knee, centred on the patella. Source arrow marks the fracture line.",
      targets:[{id:"pat", label:"Patella fracture line", cx:0.58, cy:0.40, r:0.13}],
      steps:[
        mcq("align", false, "Ottawa knee and this story: a film is indicated because of?", ["Age under 30 alone","Isolated tenderness of the patella, and he cannot straight-leg raise","A normal gait"], 1, "Isolated patellar tenderness is an Ottawa knee criterion. Loss of straight-leg raise means the extensor mechanism may be out, which matters more than the rule.", "The rule and the extensor mechanism are different questions."),
        mark("bone", true, "Tap the fracture line in the patella.", ["pat"], "A vertical lucent line runs through the patella. The source marks it with an arrow. Do not confuse it with the fabella or a growth line; this is an adult patella split.", "The patella is the sesamoid in the tendon. A break there is an extensor injury."),
        mcq("soft", true, "He cannot straight-leg raise. That means?", ["The extensor mechanism is disrupted until proved otherwise","The anterior cruciate ligament is certainly torn and the patella is irrelevant","No immobilisation is needed"], 0, "Straight-leg raise failing after a patella fracture means the quadriceps tendon–patella–patellar tendon chain is not holding. That is a same-day orthopaedic problem.", "Soft tissue function beats the shape of the line."),
        mcq("plan", true, "Disposition?", ["Crepe bandage and football next week","Immobilise straight, same-day ortho, do not let him walk it off","Aspirate the knee in clinic and discharge"], 1, "Vertical or transverse, a patella fracture with a failed straight-leg raise is immobilised in extension and seen the same day. A transverse fracture displaces more; this source image is the vertical type, and the function still decides urgency.")
      ],
      findings:["Vertical patella fracture","Failed straight-leg raise in the vignette","Ottawa knee positive on patellar tenderness"],
      management:"Knee immobiliser in extension, ice, analgesia, non-weight-bearing until ortho says otherwise. Check the skin.",
      refer:"urgent",
      referText:"Same-day orthopaedics or ED. Emergency if the skin is open or the foot is ischaemic.",
      pearl:"Ottawa knee includes the patella on purpose. Then ask him to lift the heel off the bed. If he cannot, the tendon chain is the emergency, not the lucent line alone."
    },
    {
      id:"cxr-fold", region:"chest", credit:"cxr-fold.jpg",
      image:"assets/img/cxr-fold.jpg",
      compare:"assets/img/cxr-ptx.jpg",
      compareNote:"Different patient. A real left pneumothorax, for the missing lung markings. This case is the mimic.",
      hook:"Portable film after a fall. Someone has called it a pneumothorax.",
      dx:"Skin folds on a rotated AP film, not a pneumothorax",
      projection:"AP portable, slightly rotated. Several skin folds.",
      targets:[{id:"fold", label:"Skin fold", cx:0.78, cy:0.48, r:0.14}],
      steps:[
        mcq("ripe", true, "Before you treat a pneumothorax, what does this film fail?", ["It is an erect PA with perfect inspiration","It is an AP portable film and it is rotated, so a line at the edge is not automatically a pleural line","Penetration is the only thing that matters"], 1, "RIPE first. This is not an erect PA. Rotation and a portable AP film manufacture lines. Count them before you call air.", "A deliberately poor film. The trap is the line."),
        mark("breath", true, "Tap one of the lines over the patient's left chest.", ["fold"], "Several near-vertical lines cross the left hemithorax. Lung markings continue beyond them. A pneumothorax has one visceral pleural line and then no vessels.", "Number of lines is the clue. A pleural line is usually one."),
        mcq("dx", true, "Best report?", ["Left tension pneumothorax","Skin folds mimicking a pneumothorax. No visceral pleural line with absent markings","Right lower lobe collapse"], 1, "The source caption says the same thing: multiple border lines, and the number alone separates them from a pneumothorax. Do not needle this chest.", "The compare film is a real pneumothorax. Hold it."),
        mcq("plan", true, "He is comfortable, talking, and the saturation is normal. Plan?", ["Immediate needle decompression","Do not decompress. Repeat an erect PA if a pneumothorax is still the clinical question","Chest drain in the primary-care room"], 1, "Treating a skin fold as tension is a classic harm. If the story is still worrying, get a proper erect film or ask radiology. A well patient with folds does not get a cannula.")
      ],
      findings:["AP portable, rotated","Several skin folds","Lung markings extend past the lines","Not a pneumothorax"],
      management:"Tell the colleague what you see and why it is not air. If breathlessness or low saturation does not match the film, get a better film the same day rather than guessing.",
      refer:"clinic",
      referText:"Stay, if he is well and you are sure the lines are folds. Same-day chest film or ED if he is breathless or you remain unsure. Never decompress a fold.",
      pearl:"A pleural line is one line, then black, with no vessels outside it. Skin folds are often many, and vessels run through them. RIPE before the needle."
    },
    {
      id:"cxr-port", region:"chest", credit:"cxr-port.jpg",
      image:"assets/img/cxr-port.jpg",
      compare:"assets/img/cxr-normal.jpg",
      compareNote:"Different patient, no line. Use it only to remember where the lower SVC should sit.",
      hook:"New port for chemotherapy. The ward asks if the film is fine to use.",
      dx:"Port-a-cath malposition, tip in the azygos vein",
      projection:"AP chest. The source documents the tip in the azygos vein.",
      targets:[{id:"tip", label:"Catheter tip, not in the lower SVC", cx:0.47, cy:0.46, r:0.10}],
      steps:[
        mcq("else", false, "Where should a port tip sit before it is used?", ["In the lower SVC or at the cavo-atrial junction","In the neck veins","Coiled in the azygos vein"], 0, "Follow every line from the skin to the tip. The tip of an infusion port should be in the lower superior vena cava, not up a side vein.", "Lines and tubes are part of E, everything else."),
        mark("else", true, "Tap the tip of the catheter.", ["tip"], "The line does not run down the SVC into the right atrium. The tip turns into the azygos, which the source confirms. The round port on the chest wall is the reservoir, not the tip.", "Find the end of the white line, not the drum."),
        mcq("dx", true, "Can they use it for chemotherapy today?", ["Yes, the lungs are clear","No. The tip is malpositioned. The team that placed it must review it before use","Only if the patient has no fever"], 1, "A clear lung does not make a misplaced line safe. Infusion into the azygos can fail or injure. This is not a finding to sign off in passing.", "The trap is reporting 'no pneumonia' and stopping."),
        mcq("plan", true, "Disposition from a primary-care or ward review?", ["Ignore and book a routine film in six weeks","Same-day contact with the placing service. Do not use the port until it is repositioned or accepted","Pull the line yourself in clinic"], 1, "You do not remove a port in a primary-care room. You stop use and send the film to the people who can move it.")
      ],
      findings:["Port reservoir on the chest wall","Catheter tip projects over the azygos, not the lower SVC","Lungs are not the story"],
      management:"Document the tip position in words, not 'line noted'. Hold chemotherapy or infusion. Same-day review by the inserting team.",
      refer:"urgent",
      referText:"Same day. Emergency only if the line was just placed and there is chest pain, dropping saturation, or a new pleural collection suggesting a complication of insertion.",
      pearl:"Follow the line to the tip and say where the tip is. 'No acute lung finding' is not a line report."
    },
    {
      id:"msk-weber", region:"msk", credit:"msk-weber.jpg",
      image:"assets/img/msk-weber.jpg",
      hook:"Inversion injury. Cannot take four steps. Tender over the posterior lateral malleolus.",
      dx:"Weber B ankle fracture with syndesmosis widening",
      projection:"AP and lateral. Source: widened tibia-fibula distance, syndesmosis rupture.",
      targets:[
        {id:"fib", label:"Fibular fracture at the syndesmosis", cx:0.18, cy:0.55, r:0.10},
        {id:"mort", label:"Widened mortise on the AP", cx:0.30, cy:0.62, r:0.10}
      ],
      steps:[
        mcq("align", true, "Ottawa ankle: does this story need a film?", ["No, age is under 55","Yes. Malleolar-zone pain, posterior lateral malleolar tenderness, and he cannot take four steps","Only a foot film, for the fifth metatarsal"], 1, "Ottawa asks for an ankle film when there is malleolar pain plus bony tenderness at the posterior distal 6 cm of either malleolus, or inability to walk four steps. A foot film is a separate rule (navicular or base of fifth metatarsal).", "Request the right view: AP or mortise, and a lateral. Not a foot series alone."),
        mark("bone", true, "Tap the fibular fracture or the widened mortise on the AP.", ["fib","mort"], "The fibula is broken at the level of the tibial plafond (Weber B). The gap between tibia and fibula is wide, which the source reads as syndesmosis rupture. The lateral view is the second plane, not optional.", "Weber A is below the joint, B at it, C above it."),
        mcq("joint", true, "How do you classify it, and is it stable?", ["Weber A, stable, walking boot from clinic","Weber B with syndesmosis widening, unstable","A sprain, because the lateral view looks busy"], 1, "Weber B is at the syndesmosis. Widening means the syndesmosis has failed. That is an unstable ankle, the same urgency as the trimalleolar case, even though only one malleolus is obviously broken.", "Stability is the syndesmosis and the medial clear space, not the number of fragments alone."),
        mcq("plan", true, "Disposition?", ["Elastic bandage and football next week","Same-day orthopaedics. Check skin, pulses and sensation. Do not weight-bear","Reduce it in the pharmacy"], 1, "Unstable Weber B injuries are same-day hospital decisions, often fixation. Document circulation. A clinic boot is for a stable Weber A or an isolated avulsion after a specialist has said so.")
      ],
      findings:["Weber B fibular fracture","Widened syndesmosis on the AP","Lateral view included","Ottawa positive"],
      management:"Splint, elevate, non-weight-bearing, neurovascular notes, nil by mouth if theatre is likely.",
      refer:"urgent",
      referText:"Same-day ED or ortho. Emergency ambulance if the foot is white or the skin is open over bone.",
      pearl:"Name the Weber level and look at the syndesmosis on the AP. Two views. Ottawa decides who is filmed; Weber decides who must not go home in a boot."
    }
  ];

  /* Fix a typo-safe answer in the shoulder nerve question: the intended answer is the axillary nerve, index 0.
     The line above used a redundant ternary. Set it explicitly. */
  XR.cases.forEach(function (c) {
    c.steps.forEach(function (s) {
      if (s.q && s.q.indexOf("Which nerve do you test") === 0) s.answer = 0;
    });
  });
})();
