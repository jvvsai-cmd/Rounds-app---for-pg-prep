// General Surgery syllabus index. Source: NMC guidelines for MS General Surgery (course contents and theory papers).
// The grouping and suggested years are our own plan. A topic is "Title | point; point".
;(function () {
  const rows = [
    ['sur-basic', 'Applied basic sciences', 1, 'Anatomy, physiology and pathology behind surgery.', [
      'Applied surgical anatomy | Surface marking; Fascial planes; Neurovascular relations',
      'Wound healing and scars | Phases; Factors; Keloid and hypertrophic scar',
      'Fluid, electrolyte and acid base balance | Maintenance and replacement; Blood gas interpretation',
      'Shock | Types; Resuscitation',
      'Blood and transfusion | Components; Massive transfusion; Reactions',
      'Nutrition in surgical patients | Assessment; Enteral and parenteral',
      'Metabolic response to injury and enhanced recovery | Stress response; ERAS',
      'Surgical microbiology and pathology | Common organisms; Specimen handling',
      'Surgical oncology principles and tumour biology | Staging; Margins; Multimodal care; Tumour markers'
    ]],
    ['sur-periop', 'Peri-operative care and infection', 1, 'Before, around and after the operation.', [
      'Preoperative assessment and optimisation | ASA grade; Risk assessment; Consent',
      'Anaesthesia and pain relief for surgeons | Local anaesthetics; Regional blocks; Analgesia',
      'Asepsis, sterilisation and biomedical waste | Theatre practice; Universal precautions',
      'Surgical infections and antibiotics | Surgical site infection; Prophylaxis; Resistance',
      'Tetanus, gas gangrene and necrotising infection | Recognition; Debridement',
      'Postoperative complications | Fever; Lung; Wound; Leak',
      'Sepsis and critical care in surgery | Organ support; Source control',
      'Venous thromboembolism and prophylaxis | Risk scoring; DVT and embolism',
      'Diabetes and comorbidity in the surgical patient | Glucose control; Cardiac and renal disease'
    ]],
    ['sur-operative', 'Operative surgery and technology', 1, 'Technique, instruments and equipment.', [
      'Incisions, knots, sutures and drains | Materials; Closure; Drain care',
      'Instruments, energy devices and staplers | Diathermy safety; Ultrasonic devices',
      'Minimal access surgery principles | Pneumoperitoneum; Ports; Complications',
      'Endoscopy and robotic surgery | Indications; Training',
      'Surgical imaging and interventional radiology | Ultrasound; CT; MRI; Image guided procedures',
      'Prosthetic materials, meshes and theatre design | Mesh types; Implant infection; Theatre layout'
    ]],
    ['sur-trauma', 'Trauma and burns', 1, 'The injured patient.', [
      'Trauma resuscitation, triage and mass casualties | Primary survey; Damage control; Disaster planning',
      'Head and spine injury | GCS; Compression; Referral',
      'Chest trauma | Pneumothorax; Haemothorax; Flail chest',
      'Abdominal and pelvic trauma | FAST; Solid organ injury; Laparotomy',
      'Vascular, urological and limb injuries | Arterial repair; Urethral injury; Compartment syndrome',
      'Burns | Depth and area; Fluid; Wound care',
      'Bites, stings, blast and gunshot wounds | Snake and dog bite; Missile injury'
    ]],
    ['sur-headneck', 'Skin, head and neck', 2, 'Surface, mouth and neck.', [
      'Skin and subcutaneous swellings | Cysts; Lipoma; Skin cancers',
      'Ulcers, sinuses, fistulae and pressure sores | Causes; Management',
      'Oral premalignant lesions and oral cancer | Leukoplakia; Staging; Reconstruction',
      'Salivary gland disorders | Stones; Tumours; Facial nerve',
      'Neck swellings and cervical lymph nodes | Tuberculosis; Metastasis; Lymphoma; Branchial cyst',
      'Cleft lip and palate | Timing of repair; Associated problems'
    ]],
    ['sur-endobreast', 'Endocrine and breast surgery', 2, 'Thyroid, parathyroid, adrenal and breast.', [
      'Goitre and solitary thyroid nodule | Assessment; Thyroidectomy',
      'Thyrotoxicosis and thyroglossal disorders | Preparation; Sistrunk operation',
      'Thyroid cancer | Types; Extent of surgery; Follow up',
      'Parathyroid, adrenal and endocrine pancreas | Hyperparathyroidism; Phaeochromocytoma; MEN',
      'Benign breast disease, nipple discharge and abscess | Triple assessment; Management',
      'Breast cancer | Screening; Staging; Surgery; Adjuvant therapy'
    ]],
    ['sur-uppergi', 'Oesophagus and stomach', 2, 'Upper gastrointestinal surgery.', [
      'Benign oesophageal disorders | Reflux; Achalasia; Hiatus hernia; Perforation',
      'Carcinoma oesophagus | Early detection; Staging; Surgery',
      'Peptic ulcer and upper gastrointestinal bleeding | H. pylori; Perforation; Gastric outlet obstruction',
      'Carcinoma stomach | Staging; Gastrectomy and lymph nodes',
      'Bariatric and metabolic surgery | Indications; Procedures; Follow up'
    ]],
    ['sur-hpb', 'Liver, biliary tract, pancreas and spleen', 2, 'Hepatobiliary and pancreatic surgery.', [
      'Liver abscess and hydatid disease | Amoebic; Pyogenic; Hydatid',
      'Portal hypertension and liver failure in surgery | Varices; Referral',
      'Liver tumours | Benign lesions; Hepatocellular and metastatic cancer',
      'Gallstones and cholecystitis | Laparoscopic cholecystectomy; Bile duct injury',
      'Obstructive jaundice and bile duct stones | Algorithm; ERCP; Exploration; Choledochal cyst',
      'Carcinoma gall bladder and cholangiocarcinoma | Incidental cancer; Staging',
      'Acute pancreatitis | Severity; Collections; Necrosis',
      'Chronic pancreatitis and pancreatic cancer | Pain; Whipple operation',
      'Spleen and splenectomy | Trauma; Indications; Vaccination'
    ]],
    ['sur-lowergi', 'Small bowel, colon, rectum and anus', 2, 'Lower gastrointestinal and emergency abdomen.', [
      'Acute abdomen and peritonitis | Diagnosis; Typhoid and postoperative peritonitis',
      'Intestinal obstruction and ischaemia | Causes; Volvulus; Management',
      'Abdominal tuberculosis and parasitic disease | Peritoneal and intestinal TB; Ascariasis',
      'Appendicitis and its complications | Lump; Abscess',
      'Inflammatory bowel disease and colitis | Surgical indications; Ileoanal pouch',
      'Colorectal cancer and stomas | Premalignant conditions; Resections; Colostomy',
      'Lower gastrointestinal bleeding and diverticular disease | Localisation; Management',
      'Haemorrhoids, fissure, fistula and abscess | Anal anatomy; Operative options',
      'Rectal prolapse, pilonidal disease and anal cancer | Procedures; Chemoradiation'
    ]],
    ['sur-hernia', 'Hernia and abdominal wall', 2, 'Groin and ventral hernias.', [
      'Inguinal and femoral hernia | Anatomy; Open and laparoscopic repair',
      'Ventral and incisional hernia | Component separation; Mesh placement',
      'Abdominal wall, mesentery and retroperitoneum | Desmoid; Retroperitoneal tumours'
    ]],
    ['sur-uro', 'Urology', 3, 'Urinary tract and male genitalia.', [
      'Urinary symptoms, infection and genital tuberculosis | Investigations; Management',
      'Urolithiasis | Investigation; Endourology; Prevention',
      'Benign prostatic hyperplasia and retention | LUTS; TURP; Catheterisation',
      'Kidney, bladder and prostate cancer | Haematuria; Staging; Treatment',
      'Testis and scrotum | Undescended testis; Torsion; Hydrocele; Varicocele; Tumours',
      'Penis and urethra | Phimosis; Carcinoma penis; Stricture'
    ]],
    ['sur-vascthor', 'Vascular and thoracic surgery', 3, 'Vessels, lymphatics and chest.', [
      'Arterial occlusion and limb ischaemia | Acute and chronic; Buerger disease; Amputation',
      'Diabetic foot and gangrene | Grading; Offloading; Debridement',
      'Aneurysms and vascular access | Aortic aneurysm; Fistula for dialysis',
      'Venous disorders | Varicose veins; Venous ulcer',
      'Lymphatic disorders and filariasis | Lymphangitis; Lymphoedema',
      'Chest wall, pleura and empyema | Drainage; Thoracic outlet syndrome',
      'Lung and mediastinal tumours | Tobacco control; Staging'
    ]],
    ['sur-special', 'Allied surgical specialties', 3, 'Paediatric, plastic, transplant and others.', [
      'Paediatric surgery | Oesophageal atresia; Pyloric stenosis; Hirschsprung disease; Anorectal malformations',
      'Plastic and reconstructive surgery | Grafts; Flaps; Microvascular basics',
      'Neurosurgical conditions for the general surgeon | Raised pressure; Referral',
      'Organ transplantation and brain death | Brain stem death; Transplant law; Immunosuppression',
      'Soft tissue sarcoma | Biopsy; Wide excision',
      'Ethics, consent and medicolegal issues | Consumer protection; Records',
      'Surgical audit, research and biostatistics | Study design; Thesis; Quality assurance',
      'Recent advances in surgery | Where to follow evidence'
    ]],
    ['sur-practical', 'Clinical and practical examination', 3, 'Cases, spotters and viva.', [
      'Long case and short case presentation | History; Signs; Differential diagnosis',
      'Clinical examination of swellings, ulcers, hernia, breast and thyroid | Method; Signs',
      'Abdominal and vascular examination | Lump; Jaundice; Limb ischaemia',
      'Surgical instruments and specimens | Identification; Uses',
      'Operative surgery viva | Steps; Complications',
      'Imaging and pathology stations | Radiographs; Contrast studies; CT',
      'Bedside procedures and life support | FNAC; Biopsy; Aspiration; ATLS and ACLS'
    ]]
  ]
  if (typeof module !== 'undefined') module.exports = rows
  else window.SyllabusSurgery = rows
})()
