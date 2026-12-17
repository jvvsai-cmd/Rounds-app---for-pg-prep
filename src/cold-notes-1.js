// Paper III notes: adult joints, infection and tumours. Original summaries of standard textbook facts, written
// for short essays. Not yet checked by a specialist. Rows: [topic id, points, high yield, viva, ...MCQs].
;(function () {
  const rows = [
    ['bone-joint-tb', [
      'Haematogenous spread from a primary focus. Disease starts as synovitis or a metaphyseal or epiphyseal focus, then forms granulation tissue (pannus), cartilage loss, cold abscess and sinuses.',
      'Phemister triad on X-ray: juxta-articular osteopenia, peripheral erosions and slow narrowing of the joint space. Kissing sequestra may be seen.',
      'Diagnosis needs tissue: smear, culture, cartridge-based nucleic acid test with rifampicin resistance, and histology. Serological tests such as ELISA are not reliable and are banned for diagnosing TB in India.',
      'Treatment is mainly drugs (intensive phase then continuation, usually for 12 months or more in bone and joint disease under specialist guidance), rest in a functional position and early movement. Surgery is for doubtful diagnosis, failed response, large abscess, instability or deformity.',
      'Spina ventosa is tuberculous dactylitis: a spindle-shaped expansion of a short tubular bone in a child.'
    ], 'Say "tissue diagnosis first", then drugs, then the indications for surgery.',
    ['What is the Phemister triad?', 'Why is serology not used to diagnose tuberculosis?']],

    ['tb-hip-knee', [
      'TB hip stages: synovitis (flexion, abduction, external rotation, apparent lengthening); early arthritis (flexion, adduction, internal rotation, apparent shortening); advanced arthritis (the same with true shortening and gross restriction); then destruction with subluxation or dislocation.',
      'Radiological types of the advanced hip (Shanmugasundaram): normal, travelling acetabulum, dislocating, Perthes, protrusio, atrophic and mortar and pestle.',
      'TB knee: synovitis, early arthritis, advanced arthritis, and late triple displacement: flexion, posterior subluxation and lateral rotation of the tibia, often with valgus, because the hamstrings and iliotibial band pull a lax joint.',
      'Management: drugs, traction to correct deformity and rest the joint, then mobilisation. Synovectomy or debridement if not responding. In a healed, painful or deformed joint: arthrodesis, excision arthroplasty (Girdlestone) or total joint replacement.'
    ], 'Draw the three hip stages with the deformity and limb length in each.',
    ['Why is the limb apparently longer in the synovitis stage?', 'Which muscles produce triple displacement of the knee?'],
    ['In the synovitis stage of TB of the hip, the limb is held in:', 'Flexion, abduction and external rotation', 'Flexion, adduction and internal rotation', 'Extension and adduction', 'Full extension and internal rotation', 'This is the position of greatest joint capacity, so the limb looks apparently longer.'],
    ['Which is NOT part of triple displacement of the tuberculous knee?', 'Recurvatum', 'Flexion', 'Posterior subluxation of the tibia', 'Lateral rotation of the tibia', 'The triad is flexion, posterior subluxation and lateral rotation.'],
    ['A "mortar and pestle" appearance in TB hip means:', 'The head and neck are destroyed inside a deepened acetabulum', 'A normal joint space', 'Isolated greater trochanter disease', 'A dislocated head lying high on the ilium', 'It is one of the advanced radiological types with gross destruction of head and acetabulum.'],
    ['The first aim of traction in active TB of the hip is to:', 'Correct deformity and relieve spasm while drugs act', 'Lengthen a short femur', 'Fuse the joint', 'Avoid the need for drugs', 'Traction rests the joint, relieves spasm and corrects deformity. It supports drug treatment.']],

    ['arthritis', [
      'Osteoarthritis: loss of cartilage with subchondral bone change. X-ray shows narrowed joint space, sclerosis, subchondral cysts and osteophytes, often in the medial compartment of the knee. Kellgren-Lawrence grades 0 to 4.',
      'Rheumatoid arthritis, in contrast, is symmetrical synovitis with morning stiffness. X-ray shows periarticular osteopenia, erosions, uniform narrowing and few osteophytes.',
      'Osteoarthritis management ladder: weight loss and exercise, walking aid and brace, paracetamol or topical and oral NSAIDs, intra-articular steroid for flares.',
      'Surgery: high tibial osteotomy for a young active patient with one-compartment disease, unicompartmental replacement, then total knee replacement.'
    ], 'For comparison questions, answer in two columns: history, deformity, X-ray and laboratory findings.',
    ['How do the radiographs of osteoarthritis and rheumatoid knees differ?', 'Who is a good candidate for high tibial osteotomy?']],

    ['hip-preservation', [
      'Femoroacetabular impingement: cam (non-spherical head and neck junction, young men, alpha angle high), pincer (acetabular over-coverage, crossover sign) or mixed. It damages the labrum and cartilage and leads to early arthritis.',
      'Groin pain with sitting; the FADIR test is positive. Imaging: AP pelvis, lateral views and MR arthrogram.',
      'Treatment: activity change and physiotherapy, then arthroscopy or surgical dislocation for osteochondroplasty and labral repair.',
      'Pelvic osteotomies: redirectional (Salter in young children, triple, Ganz periacetabular after growth), reshaping (Pemberton, Dega) and salvage (Chiari, shelf).'
    ], 'Classify pelvic osteotomies as redirectional, reshaping and salvage.',
    ['What is the difference between cam and pincer impingement?', 'Why is Salter osteotomy limited to younger children?']],

    ['revision-arthroplasty', [
      'Causes of failure: aseptic loosening from wear particles and osteolysis, infection, instability, periprosthetic fracture, malalignment and implant breakage.',
      'Loosening shows as start-up pain, a progressive radiolucent line, migration or a cracked cement mantle. Always exclude infection first with ESR, CRP and aspiration.',
      'Bone loss grading: Paprosky for hip (acetabulum and femur), AORI for knee.',
      'Revision principles: remove components with minimal bone loss, restore bone with cement, augments, graft, cones or cages, use stems to bypass defects, and restore alignment, joint line and stability.'
    ], 'Every painful replacement is infected until proved otherwise.',
    ['How do you tell aseptic from septic loosening?', 'What are the zones of radiolucency you look for around a cup and a stem?']],

    ['synovial-disorders', [
      'Pigmented villonodular synovitis (tenosynovial giant cell tumour): monoarticular, usually knee; recurrent blood-stained effusion. MRI shows haemosiderin with low signal and blooming. Histology: foam cells, giant cells and haemosiderin. Treatment is complete synovectomy, with radiotherapy or CSF1R inhibitors for recurrence.',
      'Synovial chondromatosis: metaplasia of synovium into cartilage nodules that become loose and calcify. Milgram stages: active synovium only, synovium plus loose bodies, loose bodies only. Remove loose bodies and diseased synovium.',
      'Loose bodies: from osteochondritis dissecans, osteochondral fracture, osteoarthritis or chondromatosis. Locking and giving way; arthroscopic removal or fixation.',
      'Baker cyst: swelling between medial gastrocnemius and semimembranosus. In adults it usually reflects disease inside the knee, so treat that; rupture mimics deep vein thrombosis. In children it usually settles by itself.'
    ], 'Name the MRI sign of haemosiderin: blooming on gradient echo sequences.',
    ['What are the stages of synovial chondromatosis?', 'Why should an adult Baker cyst prompt a search inside the knee?'],
    ['Haemosiderin causing blooming on gradient echo MRI is typical of:', 'Pigmented villonodular synovitis', 'Synovial chondromatosis', 'Gout', 'Septic arthritis', 'Repeated bleeding leaves iron in the synovium.'],
    ['In Milgram stage 3 synovial chondromatosis there are:', 'Loose bodies without active synovial disease', 'Active synovial disease without loose bodies', 'Both active synovium and loose bodies', 'Malignant cartilage', 'Stage 3 is the burnt-out stage with loose bodies only.'],
    ['A Baker cyst lies between the:', 'Medial head of gastrocnemius and semimembranosus', 'Lateral head of gastrocnemius and biceps femoris', 'Popliteus and soleus', 'Sartorius and gracilis', 'That is where the gastrocnemius-semimembranosus bursa communicates with the joint.'],
    ['The treatment of diffuse pigmented villonodular synovitis of the knee is mainly:', 'Complete synovectomy', 'Antibiotics', 'Immobilisation alone', 'Urate-lowering drugs', 'Incomplete removal leads to recurrence.']],

    ['rare-bone-disorders', [
      'Gorham-Stout disease (vanishing bone disease): spontaneous progressive osteolysis with proliferation of lymphatic and vascular channels and no new bone. Diagnosis of exclusion with biopsy. Treatments include sirolimus, bisphosphonates, radiotherapy and reconstruction; chylothorax is a dangerous complication.',
      'Melorheostosis (candle bone disease): flowing cortical hyperostosis like dripping wax, often along one sclerotome in one limb. Linked to MAP2K1 mutations. Pain, stiffness and contracture; treat symptoms and release or correct deformity.',
      'Ochronosis: alkaptonuria from deficiency of homogentisate 1,2-dioxygenase (autosomal recessive). Dark urine on standing, pigmented sclera and ear cartilage, calcified discs and early large joint arthritis.',
      'Ochronotic arthritis: symptomatic care and joint replacement; nitisinone lowers homogentisic acid.'
    ], 'Each of these has one picture: vanishing bone, dripping wax, black cartilage.',
    ['What is the X-ray appearance of the spine in ochronosis?', 'How is melorheostosis different from osteopetrosis?'],
    ['Melorheostosis is also called:', 'Candle bone disease', 'Marble bone disease', 'Brittle bone disease', 'Vanishing bone disease', 'The cortical new bone looks like wax dripping down a candle.'],
    ['Ochronosis results from a deficiency of:', 'Homogentisate 1,2-dioxygenase', 'Phenylalanine hydroxylase', 'Alkaline phosphatase', 'Glucocerebrosidase', 'Homogentisic acid accumulates and pigments connective tissue.'],
    ['Gorham disease is characterised by:', 'Progressive osteolysis without new bone formation', 'Generalised dense bones', 'Excess flowing cortical bone', 'Multiple cartilage exostoses', 'Bone is replaced by vascular and lymphatic tissue.'],
    ['Widespread calcification of intervertebral discs with dark urine suggests:', 'Alkaptonuria', 'Ankylosing spondylitis', 'Tuberculosis', 'Fluorosis', 'This is the classical picture of ochronosis.']],

    ['myeloma-marrow', [
      'Myeloma: clonal plasma cells in an older adult with bone pain, anaemia, renal impairment and high calcium (CRAB), and recurrent infection.',
      'Work-up: serum protein electrophoresis and immunofixation, serum free light chains, urine Bence Jones protein, marrow (10 percent or more clonal plasma cells), and whole body low-dose CT, PET-CT or MRI. Bone scan is often normal because the lesions are purely lytic.',
      'Treatment: combination chemotherapy (proteasome inhibitor, immunomodulator and steroid), autologous stem cell transplant if fit, bisphosphonate, radiotherapy, and fixation for impending fracture.',
      'Related: solitary plasmacytoma (radiotherapy), lymphoma of bone and Langerhans cell histiocytosis (punched out lesion, vertebra plana).'
    ], 'Remember why the bone scan can be cold in myeloma.',
    ['What investigations confirm myeloma?', 'What does vertebra plana suggest in a child?']],

    ['benign-bone-tumours', [
      'Osteoid osteoma: young patient, night pain relieved by NSAIDs; a nidus under 2 cm with dense reactive bone, often proximal femur or posterior spine (painful scoliosis). Thin-section CT is the key test. Treat with NSAIDs, or CT-guided radiofrequency ablation, or excision.',
      'Osteoblastoma: similar histology, larger than 2 cm, commonly posterior spine, pain less relieved by NSAIDs; curettage or excision.',
      'Chondroblastoma: epiphyseal lesion in an adolescent, chicken-wire calcification; curettage and graft.',
      'Chondromyxoid fibroma: eccentric metaphyseal lytic lesion with a sclerotic rim, often proximal tibia; curettage or excision.'
    ], 'Osteoid osteoma versus osteoblastoma: size, site and response to NSAIDs.',
    ['Why does osteoid osteoma cause painful scoliosis?', 'How is radiofrequency ablation done?'],
    ['Night pain relieved by NSAIDs in a young adult with a tiny lucent nidus suggests:', 'Osteoid osteoma', 'Osteosarcoma', 'Giant cell tumour', 'Simple bone cyst', 'The nidus produces high levels of prostaglandins.'],
    ['The best test to show the nidus of osteoid osteoma is:', 'Thin-section CT', 'Plain X-ray of the whole limb', 'Ultrasound', 'DEXA', 'CT defines the small nidus and guides ablation.'],
    ['An epiphyseal tumour with chicken-wire calcification in an adolescent is:', 'Chondroblastoma', 'Ewing sarcoma', 'Aneurysmal bone cyst', 'Enchondroma', 'Chondroblastoma is the classical epiphyseal cartilage tumour of the young.'],
    ['Osteoblastoma differs from osteoid osteoma mainly by:', 'Size larger than 2 cm', 'Occurring only in the elderly', 'Always being malignant', 'Never occurring in the spine', 'The histology is similar; the lesion is larger and grows.']],

    ['spine-infection-tumour', [
      'Pyogenic spondylodiscitis: fever and severe back pain, Staphylococcus commonest; disc destroyed early. Tuberculosis spares the disc for longer and forms large abscesses.',
      'Work-up: ESR, CRP, blood cultures, MRI with contrast and CT-guided biopsy before antibiotics if stable.',
      'Treatment: culture-guided antibiotics for about six weeks or more, brace; surgery for neurology, instability, abscess or failure.',
      'Spinal metastases: assess stability with the SINS score and prognosis with the Tokuhashi score; steroids, radiotherapy and decompression with stabilisation for cord compression.'
    ], 'Disc involved early means infection; pedicle destroyed early suggests tumour.',
    ['How do you tell tuberculosis from a tumour of the spine on MRI?', 'What is the SINS score for?']],

    ['spine-instrumentation', [
      'Pedicle screw entry: lumbar, at the junction of the line through the middle of the transverse process and the lateral edge of the superior articular facet (mamillary process). Thoracic entry points vary by level.',
      'Steps: expose, mark entry, decorticate, pass a blunt probe aiming medially (more at lower lumbar levels), feel all four walls and floor with a sounder, tap, insert, and confirm with imaging or navigation and nerve monitoring.',
      'Complications: cortical breach with root or cord injury, vascular injury, dural tear, infection, screw loosening and pseudarthrosis.',
      'Fusion needs decortication, graft, stability and good biology. Interbody cages restore disc height (PLIF, TLIF, ALIF).'
    ], 'Draw the lumbar entry point and the medial angle.',
    ['What are the landmarks for an L4 pedicle screw?', 'How do you detect a medial breach?']]
  ]
  if (typeof module !== 'undefined') module.exports = rows
  else window.ColdNotes1 = rows
})()
