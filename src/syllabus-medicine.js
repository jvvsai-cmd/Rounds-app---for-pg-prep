// General Medicine syllabus index. Source: NMC competency based guidelines for MD General Medicine (2022 revision).
// Topics follow the NMC course contents. The grouping, suggested years and paper placing are our own plan.
// Each row: [subject id, title, suggested year, what it holds, topics]. A topic is "Title | point; point".
;(function () {
  const rows = [
    ['med-basic', 'Basic sciences', 1, 'Applied anatomy, physiology, biochemistry, pathology, microbiology, genetics and immunology.', [
      'Applied anatomy | Surface anatomy of viscera; Neuroanatomy; Histology of organs; Blood and nerve supply',
      'Applied physiology | Organ system function; Pathophysiology of symptoms and signs; Temperature regulation; Sleep physiology',
      'Applied biochemistry, fluids and electrolytes | Fluid and electrolyte disorders; Acid-base disorders; Carbohydrate, fat and protein metabolism; Calcium, phosphorus and iron metabolism',
      'Applied pathology | Organ changes in disease; Clinical correlation; Pathogenesis and intervention',
      'Applied microbiology and infection control | Organisms of tropical disease; Antimicrobial resistance; Antibiotic stewardship; Hospital infection control; Biomedical waste; Vaccinology',
      'Human genetics | Principles of genetics; Single gene and chromosomal disorders; Genetic counselling; Genetic analysis; Gene therapy',
      'Immunology and allergy | Innate and adaptive immunity; HLA and immunodeficiency; Anaphylaxis and allergy; Transplant immunology; Monoclonal antibodies'
    ]],
    ['med-pharm', 'Therapeutics, research and public health', 1, 'Drug therapy, research methods, national programmes and toxicology.', [
      'Clinical pharmacology and therapeutics | Pharmacokinetics and pharmacodynamics; Dosing in kidney and liver disease; Adverse drug reactions and interactions; Pharmacovigilance; Pharmacogenomics',
      'Research methodology and biostatistics | Study designs; Clinical epidemiology; Biostatistics',
      'National health programmes and public health | Outbreak investigation; Public health policy; Prevention of communicable and non-communicable disease; International health regulations; Travel medicine',
      'Poisoning, snake bite and stings | Diagnosis and management of common poisons; Snake bite; Bites and stings; Medicolegal aspects'
    ]],
    ['med-infect', 'Infectious and tropical diseases', 1, 'Infective syndromes and the organisms behind them.', [
      'Approach to infections and clinical syndromes | Community acquired syndromes; Nosocomial infections; Infection in the immunocompromised',
      'Bacterial infections | Gram positive; Gram negative; Atypical infections',
      'Tuberculosis and other mycobacterial diseases | Pulmonary and extrapulmonary TB; Drug resistant TB; Non-tuberculous mycobacteria',
      'Spirochetal, rickettsial and related infections | Leptospirosis; Syphilis; Scrub typhus and rickettsioses; Mycoplasma and Chlamydia',
      'Viral infections and HIV | DNA and RNA viruses; HIV infection; Emerging viral diseases',
      'Fungal, protozoal and helminthic infections | Fungal infections; Malaria and other protozoa; Helminths',
      'Malaria | Species and diagnosis; Severe malaria; Treatment and prophylaxis',
      'Dengue, chikungunya and other arboviral infections | Phases of dengue; Warning signs; Fluid management',
      'Enteric fever and acute undifferentiated fever | Diagnosis; Resistance; Tropical fever approach',
      'Fever of unknown origin | Definitions; Stepwise work up',
      'Sexually transmitted infections | Syndromic management; Partner treatment',
      'Hospital acquired infections and antimicrobial stewardship | Device related infection; Resistance; Stewardship'
    ]],
    ['med-cvs', 'Cardiology', 1, 'Heart and vascular disease.', [
      'Approach to cardiovascular disease and investigations | History and examination; ECG; Echocardiography; Invasive tests',
      'Heart failure | Types; Diagnosis; Drug and device treatment',
      'Arrhythmias | Tachyarrhythmias; Bradyarrhythmias; Antiarrhythmic treatment',
      'Hypertension | Classification; Target organ damage; Resistant and secondary hypertension',
      'Coronary artery disease | Chronic coronary disease; Acute coronary syndromes; Revascularisation',
      'Valvular heart disease and rheumatic heart disease | Mitral and aortic lesions; Timing of intervention',
      'Infective endocarditis | Diagnosis; Antibiotics; Surgery',
      'Myocardial and pericardial disease | Cardiomyopathies; Myocarditis; Pericarditis and tamponade',
      'Aorta and peripheral vascular disease | Aneurysm; Dissection; Peripheral arterial disease',
      'Adult congenital heart disease | Shunts; Cyanotic disease; Long term follow up',
      'Pulmonary hypertension and cor pulmonale | Classification; Diagnosis; Treatment',
      'Electrocardiography | Systematic reading; Ischaemia; Blocks and arrhythmias',
      'Syncope | Causes; Risk stratification'
    ]],
    ['med-resp', 'Respiratory medicine', 2, 'Airway, lung, pleura and chest wall.', [
      'Approach to respiratory disease and investigations | Spirometry and lung function; Chest imaging; Bronchoscopy',
      'Disorders of ventilation and sleep apnoea | Hypoventilation; Obstructive sleep apnoea; Chest wall disorders',
      'Asthma | Diagnosis; Stepwise treatment; Acute severe asthma',
      'Chronic obstructive pulmonary disease | Diagnosis; Long term care; Exacerbations',
      'Bronchiectasis and cystic fibrosis | Causes; Airway clearance; Infection',
      'Interstitial and occupational lung disease | Idiopathic pulmonary fibrosis; Hypersensitivity pneumonitis; Occupational disease',
      'Pneumonia and suppurative lung disease | Community and hospital pneumonia; Lung abscess; Empyema',
      'Pulmonary embolism | Risk scores; Diagnosis; Anticoagulation and thrombolysis',
      'Pleura, mediastinum and lung in systemic disease | Effusion; Pneumothorax; Mediastinal masses',
      'Arterial blood gas and respiratory failure | Interpretation; Oxygen therapy',
      'Lung cancer and pulmonary nodules | Types and staging; Nodule follow up'
    ]],
    ['med-neph', 'Nephrology', 2, 'Kidney and urinary tract.', [
      'Approach to kidney disease | Urinalysis; Function tests; Imaging and biopsy',
      'Acute kidney injury | Causes; Staging; Renal replacement',
      'Chronic kidney disease and kidney replacement | Staging; Complications; Dialysis; Irreversible renal failure',
      'Glomerular disease and nephrotic syndrome | Nephritic and nephrotic patterns; Common lesions; Treatment',
      'Renovascular, cystic and tubulointerstitial disease | Renovascular hypertension; Cystic disease; Tubulointerstitial disease',
      'Kidney stones, infection and obstruction | Nephrolithiasis; Urinary tract infection and pyelonephritis; Obstructive uropathy',
      'Diabetes and systemic disease in the kidney | Diabetic kidney disease; Lupus and vasculitis',
      'Sodium and water disorders | Hyponatraemia; Hypernatraemia',
      'Potassium disorders | Hyperkalaemia; Hypokalaemia',
      'Acid base disorders | Metabolic and respiratory disorders; Anion gap'
    ]],
    ['med-gi', 'Gastroenterology and hepatology', 2, 'Gut, liver, biliary tree and pancreas.', [
      'Approach to gastrointestinal disease and endoscopy | Symptoms; Endoscopy; Motility studies',
      'Oesophagus, acid peptic and functional disorders | Motility disorders; Reflux; Peptic disease; Functional disorders and irritable bowel',
      'Diarrhoea and malabsorption | Acute and chronic diarrhoea; Malabsorption syndromes',
      'Inflammatory bowel disease | Ulcerative colitis; Crohn disease; Biologics',
      'Intestinal vascular, diverticular and acute abdomen | Mesenteric ischaemia; Diverticular disease; Obstruction; Peritonitis; Anorectal disease',
      'Liver function tests and jaundice | Approach to liver disease; Hyperbilirubinaemia',
      'Viral, drug induced and chronic hepatitis | Acute viral hepatitis; Toxic injury; Chronic hepatitis',
      'Fatty and alcohol related liver disease | Alcoholic and metabolic steatohepatitis',
      'Cirrhosis, portal hypertension and liver failure | Complications; Budd-Chiari syndrome; Liver transplantation',
      'Gall bladder, bile ducts and pancreas | Gallstones; Cholangitis; Pancreatitis',
      'Gastrointestinal bleeding | Upper and lower bleeding; Risk scores',
      'Gastrointestinal and liver cancers | Stomach; Colon; Hepatocellular carcinoma',
      'Liver abscess and other liver infections | Amoebic and pyogenic abscess; Hydatid disease'
    ]],
    ['med-haem', 'Haematology and oncology', 2, 'Blood, marrow and cancer.', [
      'Haematopoiesis and anaemias | Iron, B12 and folate; Haemolytic anaemia',
      'White cell disorders and marrow failure | Leucopenia and leucocytosis; Marrow failure',
      'Myeloproliferative and plasma cell disorders | Myeloproliferative neoplasms; Myeloma and related disorders',
      'Platelets, coagulation and thrombosis | Haemostasis; Platelet disorders; Hypercoagulable states',
      'Transfusion and stem cell transplantation | Blood components; Reactions; Transplantation',
      'Haematological malignancies | Leukaemias; Lymphomas',
      'Principles of oncology and palliative care | Cancer biology; Screening and prevention; Chemotherapy; Palliative care and rehabilitation',
      'Oncological emergencies and paraneoplastic syndromes | Emergencies; Infection in cancer; Paraneoplastic and endocrine effects; Unknown primary'
    ]],
    ['med-endo', 'Endocrinology, metabolism and nutrition', 2, 'Hormones, diabetes, bone, metabolism and nutrition.', [
      'Pituitary disorders | Approach to endocrine disease; Excess and deficiency; Tumours',
      'Thyroid disorders | Hypothyroidism; Thyrotoxicosis; Nodules',
      'Adrenal disorders and phaeochromocytoma | Cushing syndrome; Adrenal insufficiency; Phaeochromocytoma',
      'Diabetes mellitus | Diagnosis; Drugs and insulin; Emergencies; Complications',
      'Hypoglycaemia, metabolic syndrome and dyslipidaemia | Causes of low glucose; Metabolic syndrome; Lipid treatment',
      'Parathyroid, bone and mineral disorders | Calcium disorders; Metabolic bone disease; Osteoporosis',
      'Reproductive endocrinology and polyendocrine syndromes | Menopause and hormone therapy; Multiple endocrine neoplasia; Autoimmune polyendocrine syndromes',
      'Inborn errors of metabolism | Haemochromatosis; Wilson disease; Porphyrias',
      'Nutrition, obesity and deficiency | Nutritional assessment; Enteral and parenteral nutrition; Obesity; Malnutrition; Vitamins and trace elements',
      'Diabetic ketoacidosis and hyperosmolar state | Diagnosis; Protocol',
      'Chronic complications of diabetes | Retinopathy; Neuropathy; Foot; Macrovascular disease'
    ]],
    ['med-rheum', 'Rheumatology', 2, 'Joints, connective tissue and vasculitis.', [
      'Approach to rheumatic disease and osteoarthritis | Pattern of joint disease; Autoantibodies; Osteoarthritis',
      'Rheumatoid arthritis and spondyloarthritis | Classification; Disease modifying drugs; Biologics',
      'Lupus, Sjogren syndrome, sclerosis and antiphospholipid syndrome | Organ involvement; Antibodies; Treatment',
      'Vasculitis, Behcet disease and inflammatory myopathy | Large, medium and small vessel; Myositis',
      'Crystal arthritis and acute rheumatic fever | Gout and crystal disease; Rheumatic fever',
      'Other systemic rheumatic conditions | Sarcoidosis; Amyloidosis; IgG4 related disease; Polymyalgia and fibromyalgia; Relapsing polychondritis'
    ]],
    ['med-neuro', 'Neurology', 2, 'Brain, cord, nerve and muscle.', [
      'Neurological localisation and diagnosis | Approach; Localisation; Diagnostic tests',
      'Headache and cranial neuropathies | Primary and secondary headache; Cranial nerves',
      'Seizures and epilepsy | Classification; Drugs; Status epilepticus',
      'Coma and disorders of sleep | Assessment of coma; Sleep disorders',
      'Cerebrovascular disease | Ischaemic stroke; Haemorrhage; Secondary prevention',
      'Dementia and movement disorders | Dementias; Parkinson disease; Ataxia and gait',
      'Meningitis, encephalitis and other CNS infection | Meningitis; Encephalitis; Brain abscess; Prion disease',
      'Demyelinating and spinal cord disease | Multiple sclerosis and related; Myelopathy',
      'Neuropathy, neuromuscular and motor neuron disease | Peripheral neuropathy; Myasthenia; Muscle disease; Motor neuron disease; Autonomic disorders'
    ]],
    ['med-crit', 'Critical care', 3, 'The critically ill patient.', [
      'Approach to critical illness and ventilation | Assessment; Mechanical ventilation',
      'Acute respiratory distress syndrome | Definition; Lung protective ventilation',
      'Shock and sepsis | Types of shock; Sepsis and septic shock',
      'Cardiac arrest, cardiogenic shock and resuscitation | Pulmonary oedema; Collapse and arrest; CPR',
      'Anaphylaxis and angioedema | Recognition; Adrenaline; Follow up',
      'Common medical emergencies | Initial approach to chest pain, breathlessness, coma and collapse'
    ]],
    ['med-other', 'Geriatrics, psychiatry, dermatology and other areas', 3, 'The remaining systemic areas in the syllabus.', [
      'Geriatric medicine | Ageing physiology; Falls and nutrition; Polypharmacy; Cognition and function; Elder abuse',
      'Psychiatric disorders in medical practice | Mood and anxiety disorders; Schizophrenia; Organic mental disorders; Self-harm; Substance use',
      'Dermatology for physicians | Skin infections; Inflammatory and bullous rashes; Drug eruptions; Skin signs of systemic disease',
      'Preventive, environmental and occupational medicine | Immunisation; Occupational and environmental disease; Heat, altitude and drowning; Bioterrorism',
      'Medical disorders in pregnancy | Hypertension, diabetes, heart and liver disease in pregnancy',
      'Peri-operative evaluation | Cardiac and pulmonary risk; Managing medicines around surgery',
      'Medical ethics, consent and law | Consent; Confidentiality; Medicolegal duties',
      'Communication skills | Breaking bad news; Counselling; Handover',
      'Recent advances in medicine | Where to follow new trials and guidelines'
    ]],
    ['med-practical', 'Clinical examination and practicals', 3, 'Cases, stations and viva for the practical examination.', [
      'Long case and short case presentation | History; Summary; Differential diagnosis',
      'General physical examination | Signs; Vital signs; Nutrition',
      'Cardiovascular system examination | Pulse and JVP; Apex; Auscultation',
      'Respiratory system examination | Inspection to auscultation; Localising signs',
      'Abdominal examination | Organomegaly; Ascites',
      'Nervous system examination | Higher functions; Cranial nerves; Motor and sensory',
      'Chest radiograph and imaging stations | Reading films; CT and MRI basics',
      'Instruments, procedures and specimens | Lines and taps; Indications and complications',
      'Drugs and OSCE stations | Spotters; Counselling stations'
    ]]
  ]
  if (typeof module !== 'undefined') module.exports = rows
  else window.SyllabusMedicine = rows
})()
