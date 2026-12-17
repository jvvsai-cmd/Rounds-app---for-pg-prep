// MS Orthopaedics Paper III (elective or cold orthopaedics), typed from a compilation of scanned papers
// supplied by a resident. Wording and spellings are as printed. The papers belong to the universities.
// Each question is [topic id on the syllabus, text].
;(function () {
  const P = (id, univ, year, session, questions, note) => ({ id, univ, year, session, note: note || '', questions })
  const NO_NAME = 'The page does not name the university. It is part of the NTRUHS list.'

  const papers = [
    P('knruhs-2026-03', 'knruhs', 2026, 'March (supplementary)', [
      ['spondylolisthesis', 'Scottish terrier sign.'],
      ['cartilage-tumours', 'Osteochondroma.'],
      ['clubfoot', 'Posteromedial soft tissue release.'],
      ['osteomyelitis', 'Management of chronic osteomyelitis.'],
      ['patellar-instability', 'Habitual dislocation of patella.'],
      ['metabolic-bone', 'Osteomalacia.'],
      ['osteotomy-arthrodesis', 'High tibial osteotomy.'],
      ['rare-bone-disorders', 'Candle bone disease.'],
      ['clubfoot', 'Ponsetti method.'],
      ['frozen-shoulder', 'Frozen shoulder.']
    ]),
    P('knruhs-2025-10', 'knruhs', 2025, 'October', [
      ['bone-tumours', 'Classification of primary Bone tumours.'],
      ['spine-tb', 'Management of a case of Tuberculosis of the spine at D8-D9 level with paraplegia.'],
      ['contractures', 'Deformities produced by an Ilo-Tibial band contracture.'],
      ['flatfoot-coalition', 'Congenital vertical talus.'],
      ['congenital-hand', 'Types of Syndactyly.'],
      ['osteotomy-arthrodesis', 'Indications of Triple Arthrodesis.'],
      ['contractures', 'Treatment of Quadriceps contracture.'],
      ['synovial-disorders', 'Pigmented Villonodular synovitis.'],
      ['synovial-disorders', 'Baker’s cyst.'],
      ['rare-bone-disorders', 'Ochronosis.']
    ]),
    P('knruhs-2025-05', 'knruhs', 2025, 'May (supplementary)', [
      ['ddh', 'Describe the clinical features of Developmental Dysplasia of the Hip and discuss its management in the age group of 6-18 months.'],
      ['low-back-pain', 'Discuss the differential diagnosis of backache in an adolescent athlete.'],
      ['nerve-compression', 'Discuss the clinical features, evaluation, and management of Ulnar nerve injury at the wrist.'],
      ['tumour-radiology', 'Discuss the differential diagnosis of a radiologically lytic lesion of the distal femur in the second decade of life.'],
      ['hallux-valgus', 'Discuss the pathogenesis and management of Hallux Valgus.'],
      ['hip-preservation', 'Discuss Femoroacetabular impingement (FAI).'],
      ['revision-arthroplasty', 'Discuss the etiology of component loosening in TKR and management of an infected TKR (Total Knee Replacement).'],
      ['epicondylitis', 'Discuss the pathogenesis and management of lateral epicondylitis of the elbow.'],
      ['nonunion-malunion', 'Discuss the management of infected non-union of the Tibia.'],
      ['perilunate', 'Outline the stages of scapholunate instability and enumerate the management options in a case of SLAC (Scapholunate Advanced Collapse).']
    ]),
    P('ntruhs-2016-05', 'ntruhs', 2016, 'May', [
      ['rheumatoid', 'Differences between the clinical and radiological features of OA knees and Rheumatoid knees'],
      ['synovial-disorders', 'Pigmented Villonodular Synovitis'],
      ['spinal-deformity', 'Evaluation, principles and management of adolescent scoliosis'],
      ['myeloma-marrow', 'Multiple Myeloma'],
      ['amputations', 'Krukenberg’s amputation'],
      ['lumbar-degenerative', 'Neurogenic Vs Vascular claudication'],
      ['spine-instrumentation', 'Technical steps for pedicle screw insertion'],
      ['spine-tb', 'Late onset tubercular paraplegia'],
      ['blount-genu', 'Windswept deformity at knee, its causes and management'],
      ['metabolic-bone', 'Renal osteodystrophy']
    ], 'Printed as questions 11 to 20.'),
    P('ntruhs-2015-10', 'ntruhs', 2015, 'October', [
      ['ilizarov-deformity', 'Ilizarov Hip Reconstruction (IHR).'],
      ['pathological-fractures', 'Features of secondary metastases in the skeleton. What are the criteria for indications of prophylactic fixation?'],
      ['congenital-limb', 'Congenital radioulnar synostosis.'],
      ['flatfoot-coalition', 'Peroneal spastic flat feet.'],
      ['hip-arthroplasty', 'Combined angle of anteversion during THR'],
      ['osteomyelitis', 'Chronic recurrent multifocal osteomyelitis (CRMO).'],
      ['tumour-staging-biopsy', 'Enneking’s classification for bone tumors.'],
      ['rotational-profile', 'Intoeing gait.'],
      ['clubfoot', 'Principles and steps of Ponseti’s method of CTEV correction.'],
      ['orthoses-prosthetics', 'Thermoplastic splints.']
    ]),
    P('ntruhs-2015-06', 'ntruhs', 2015, 'June (internal assessment)', [
      ['nf-cpt', 'Congenital Pseudoarthrosis of Tibia'],
      ['rotational-profile', 'Femoral anteversion'],
      ['septic-arthritis', 'Septic Arthritis of HIP'],
      ['cartilage-tumours', 'Multiple metaphyseal aclasia'],
      ['arthritis', 'Osteoarthritis of knee'],
      ['coxa-vara-cfd', 'Congenital coxa vara'],
      ['osteosarcoma-ewing', 'Ewing’s sarcoma'],
      ['bone-grafts', 'Bone bank'],
      ['metabolic-bone', 'Investigation of a case of Rickets'],
      ['patellar-instability', 'Recurrent dislocation of patella']
    ]),
    P('ntruhs-2015-04', 'ntruhs', 2015, 'April', [
      ['tb-hip-knee', 'Diagnosis and management of Tuberculosis of hip.'],
      ['tendon-transfers', 'Management of Ulnar claw hand.'],
      ['flatfoot-coalition', 'Metatarsus adductus.'],
      ['tendon-transfers', 'Principles of tendon transfers.'],
      ['osteotomy-arthrodesis', 'High Tibial osteotomy.'],
      ['perilunate', 'Carpal instability.'],
      ['lumbar-degenerative', 'Cauda Equina Syndrome.'],
      ['spondylolisthesis', 'Spondylolisthesis and its surgical correction'],
      ['nf-cpt', 'Congenital Pseudoarthrosis of Tibia.'],
      ['tumour-like-lesions', 'Aneurysmal bone cyst (ABC).']
    ]),
    P('ntruhs-2014-10', 'ntruhs', 2014, 'October', [
      ['spondylolisthesis', 'Describe degenerative Spondylolisthesis of the lower lumbar spine outline management'],
      ['perthes-scfe', 'Perthes’ disease of hip – clinical presentation, radiological features and management'],
      ['osteosarcoma-ewing', 'Osteo sarcoma'],
      ['hallux-valgus', 'Hallux valgus deformity'],
      ['hip-arthroplasty', 'Surface replacement arthroplasty'],
      ['tb-hip-knee', 'Tuberculosis knee joint'],
      ['septic-arthritis', 'Tom smith arthritis of hip'],
      ['crystal-neuropathic', 'Neuropathic joint'],
      ['blount-genu', 'Blount’s disease'],
      ['volkmann', 'Volkman’s ischemic contracture']
    ]),
    P('ntruhs-2014-06', 'ntruhs', 2014, 'June (internal assessment)', [
      ['giant-cell-tumour', 'Giant Cell variants and management of GCT.'],
      ['tb-hip-knee', 'Triple deformity of the knee.'],
      ['rheumatoid-hand-thumb', 'Hand deformities in Rheumatoid arthritis, patho-anatomy and treatment of Boutonniere’s deformity.'],
      ['torticollis-sprengel', 'Sprengel’s shoulder.'],
      ['clubfoot', 'Rigid Club Foot'],
      ['tendon-transfers', 'Principles of Tendon transfer.'],
      ['lumbar-degenerative', 'Lumbar canal stenosis.'],
      ['minimal-access', 'Principles of Arthroscopy.'],
      ['ddh', 'Clinical features investigations and management of CDH.'],
      ['rehab-principles', 'Short wave diathermy.']
    ]),
    P('ntruhs-2014-04', 'ntruhs', 2014, 'April', [
      ['pathological-fractures', 'Pathological fractures.'],
      ['giant-cell-tumour', 'Giant cell tumor of bone.'],
      ['lumbar-degenerative', 'Lumbar spinal stenosis.'],
      ['perthes-scfe', 'Slipped capital femoral epiphysis – clinical presentation, radiology and management.'],
      ['congenital-hand', 'Radial club hand.'],
      ['compartment-syndrome', 'Compartment syndrome.'],
      ['nerve-compression', 'Carpal tunnel syndrome.'],
      ['nf-cpt', 'Skeletal manifestations of neurofibromatosis.'],
      ['skeletal-dysplasia', 'Achondroplasia.'],
      ['torticollis-sprengel', 'Torticollis.']
    ]),
    P('ntruhs-2013-10', 'ntruhs', 2013, 'October', [
      ['connective-tissue', 'Osteogenesis Imperfecta.'],
      ['osteosarcoma-ewing', 'Osteogenic sarcoma.'],
      ['orthopaedic-imaging', 'Magnetic resonance imaging.'],
      ['amputations', 'Complications of an amputation stump.'],
      ['ddh', 'Developmental dysplasia of Hip.'],
      ['osteotomy-arthrodesis', 'Charnley compression arthrodesis.'],
      ['tendon-transfers', 'Tendon transfers for claw hand.'],
      ['ilizarov-deformity', 'Distraction histiogenesis.'],
      ['arthritis', 'Osteoarthrosis knee.'],
      ['cartilage-tumours', 'Exostosis.']
    ]),
    P('ntruhs-2013-06', 'ntruhs', 2013, 'June (internal examination)', [
      ['gait', 'Describe gait cycle and enumerate abnormal gait patterns'],
      ['spine-tb', 'Discuss the etiopathology and management of tuberculosis of the dorsal spine. Management of paraplegia of sudden onset.'],
      ['osteosarcoma-ewing', 'Discuss Pathology, Clinical features, Radiological features of osteosarcoma and management of osteosarcoma lower end of femur in a boy aged 15 years.'],
      ['hand-conditions', 'Write short notes on: a) Madelung’s deformity b) Sudeck’s osteodystrophy'],
      ['dupuytren', 'Write short notes on: a) Caudaequina syndrome b) Dupuytren’s contracture'],
      ['polio', 'Discuss the sequelae of post polio residual paralysis and various contractures and management'],
      ['perthes-scfe', 'Narrate the coaxvara group of diseases. Describe in detail slipped capital femoral epiphysis – symptoms, management, complications'],
      ['flatfoot-coalition', 'Congenital vertical talus'],
      ['hip-preservation', 'Osteotomies around pelvis.'],
      ['lumbar-degenerative', 'Lumbar canal stenosis']
    ]),
    P('ntruhs-2013-04', 'ntruhs', 2013, 'April', [
      ['synovial-disorders', 'Villonodular synovitis'],
      ['tendon-transfers', 'Partial Claw hand'],
      ['osteosarcoma-ewing', 'Ewing’s Sarcoma'],
      ['perthes-scfe', 'Perthes disease'],
      ['myeloma-marrow', 'Investigations in multiple myeloma'],
      ['rare-bone-disorders', 'Gorham’s disease'],
      ['spine-tb', 'Management of Pott’s paraplegia'],
      ['frozen-shoulder', 'Frozen shoulder'],
      ['nf-cpt', 'Congenital Pseudoarthrosis of tibia'],
      ['osteomyelitis', 'Brodie’s Abscess']
    ]),
    P('ntruhs-2012-10', 'ntruhs', 2012, 'October', [
      ['crystal-neuropathic', 'Gout.'],
      ['spondyloarthropathy', 'Ankylosing spondylitis'],
      ['synovial-disorders', 'Loose bodies in knee'],
      ['myeloma-marrow', 'Multiple myeloma'],
      ['avascular-necrosis', 'AVN'],
      ['nerve-compression', 'Median nerve compression'],
      ['rehab-principles', 'Short wave therapy'],
      ['low-back-pain', 'Low backache evaluation'],
      ['tb-hip-knee', 'TB arthritis knee'],
      ['bone-grafts', 'Bone grafting']
    ]),
    P('ntruhs-2012-04', 'ntruhs', 2012, 'April', [
      ['synovial-disorders', 'Synovial chondromatosis.'],
      ['cartilage-tumours', 'Chondrosarcoma.'],
      ['coxa-vara-cfd', 'Adolescent coxa-vara.'],
      ['septic-arthritis', 'Septic arthritis of hip in infancy.'],
      ['foot-drop', 'Causes and management of foot drop.'],
      ['connective-tissue', 'Osteogenesis imperfecta.'],
      ['kienbock-wrist', 'Kienböck’s disease.'],
      ['crystal-neuropathic', 'Neuropathic joint of knee.'],
      ['rotator-cuff', 'Rotator cuff injury.'],
      ['ilizarov-deformity', 'Chondro diastasis.']
    ]),
    P('ntruhs-2011-10', 'ntruhs', 2011, 'October/November', [
      ['tendon-transfers', 'Principles of Tendon Transfer.'],
      ['ddh', 'Developmental dysplasia of hip.'],
      ['patellar-instability', 'Recurrent dislocation of patella.'],
      ['compartment-syndrome', 'Compartmental syndrome.'],
      ['spondylolisthesis', 'Spondylolisthesis.'],
      ['malunion-upper-limb', 'Cubitus varus.'],
      ['limb-salvage', 'Limb salvage procedures in bone tumors.'],
      ['osteotomy-arthrodesis', 'Triple arthrodesis.'],
      ['perthes-scfe', 'Surgical containment of femoral head in Perthe’s disease.'],
      ['extensor-tendon', 'Mallet finger.']
    ]),
    P('ntruhs-2011-04', 'ntruhs', 2011, 'April', [
      ['perthes-scfe', 'Slipped upper capital femoral epiphysis.'],
      ['leprosy', 'Role of surgery in leprosy hand.'],
      ['osteosarcoma-ewing', 'Osteo sarcoma.'],
      ['septic-arthritis', 'Infantile septic arthritis.'],
      ['spinal-deformity', 'Radiological findings in scoliosis.'],
      ['shoulder-instability', 'Recurrent dislocation shoulder.'],
      ['spine-tb', 'Surgical management of TB spine.'],
      ['hallux-valgus', 'Hallux valgus.'],
      ['avascular-necrosis', 'Avascular necrosis of head of femur.'],
      ['neuromuscular-sb', 'Arthrogryposis multiplexa congenital.']
    ]),
    P('ntruhs-2010-10', 'ntruhs', 2010, 'October/November', [
      ['perthes-scfe', 'Perthe’s diseases.'],
      ['giant-cell-tumour', 'Describe Giant Cell Variants.'],
      ['osteomyelitis', 'Chronic Osteomyelitis.'],
      ['spinal-deformity', 'Scoliosis.'],
      ['spine-tb', 'Pott’s Paraplegia.'],
      ['synovial-disorders', 'Loose Bodies.'],
      ['crystal-neuropathic', 'Neuropathic joint of knee.'],
      ['metabolic-bone', 'Barlow’s disease.'],
      ['osteochondroses', 'Osgood – Schattler’s Disease.'],
      ['dequervain-trigger', 'Trigger Finger.']
    ]),
    P('ntruhs-2010-04', 'ntruhs', 2010, 'April', [
      ['perthes-scfe', 'Slipped upper femoral capital epiphysis.'],
      ['osteosarcoma-ewing', 'Ewing’s sarcoma.'],
      ['orthopaedic-imaging', 'Radio isotopes in orthopaedics.'],
      ['septic-arthritis', 'Tom Smiths’ Arthritis (Infantile Septic Arthritis Hip)'],
      ['clubfoot', 'Congenital talipes equino varus (Idiopathic)'],
      ['nf-cpt', 'Pseudarthrosis Tibia'],
      ['ilizarov-deformity', 'Bone transport'],
      ['tendon-transfers', 'Tendon transfers for radial nerve paralysis.'],
      ['spondylolisthesis', 'Spondylolisthesis L5 over S1.'],
      ['spinal-deformity', 'Primary and secondary curves in scoliosis.']
    ]),
    P('ntruhs-2009-11', 'ntruhs', 2009, 'November', [
      ['ddh', 'CDH.'],
      ['shoulder-instability', 'Recurrent Anterior Dislocation of shoulder.'],
      ['osteosarcoma-ewing', 'Ewing Sarcoma.'],
      ['tb-hip-knee', 'T.B. Knee.'],
      ['lumbar-degenerative', 'Lumbar Disc Prolapse and its management.'],
      ['osteotomy-arthrodesis', 'High tibial Osteotomy.'],
      ['rheumatoid', 'Rheumatoid factor.'],
      ['crystal-neuropathic', 'Pseudogout.'],
      ['osteochondroses', 'Sever’s disease.'],
      ['heel-pain', 'Plantar fascitis.']
    ]),
    P('ntruhs-2009-04', 'ntruhs', 2009, 'April/May', [
      ['congenital-hand', 'Describe reduction anomalies and management of Radial Club Hand.'],
      ['osteomyelitis', 'Describe management and complications of chronic osteomyelitis.'],
      ['torticollis-sprengel', 'Torticollis.'],
      ['congenital-limb', 'Radio-Ulnar synostosis.'],
      ['tb-hip-knee', 'Stages of Tuberculosis of Hip.'],
      ['metabolic-bone', 'Osteomalacia.'],
      ['arthritis', 'Osteoarthrosis – Management Knee.'],
      ['spondyloarthropathy', 'Seronegative spondyloarthritis.'],
      ['giant-cell-tumour', 'Giant Cell Tumor.'],
      ['nerve-compression', 'Carpal Tunnel Syndrome.']
    ]),
    P('ntruhs-2008-11', 'ntruhs', 2008, 'November', [
      ['spine-tb', 'Discuss Etiopathology and management of Tuberculosis of Dorsal Spine.'],
      ['osteosarcoma-ewing', 'Write clinical features and management of osteosarcoma of lower end of femur.'],
      ['myeloma-marrow', 'Multiple myeloma.'],
      ['osteotomy-arthrodesis', 'High Tibial Osteotomy.'],
      ['septic-arthritis', 'Tom – Smith’s disease.'],
      ['frozen-shoulder', 'Frozen shoulder.'],
      ['crystal-neuropathic', 'Gout'],
      ['connective-tissue', 'Osteogenesis Imperfecta.'],
      ['coxa-vara-cfd', 'Congenital Coxa vara.'],
      ['torticollis-sprengel', 'Sprengel’s shoulder.']
    ]),
    P('ntruhs-2008-06', 'ntruhs', 2008, 'June', [
      ['clubfoot', 'C.T.E.V.'],
      ['tumour-like-lesions', 'Classify cystic lesions of bone. Management of simple bone cyst.'],
      ['septic-arthritis', 'Septic arthritis of hip in infancy.'],
      ['spondylolisthesis', 'Discuss the management of spondylolisthesis.'],
      ['avascular-necrosis', 'AVN of femoral head. Etiology and Management'],
      ['synovial-disorders', 'Synovial chondromatosis'],
      ['bone-joint-tb', 'T.B. Elisa.'],
      ['crystal-neuropathic', 'GOUT'],
      ['osteochondroses', 'Kohler’s disease'],
      ['epicondylitis', 'Tennis Elbow']
    ]),
    P('ntruhs-2007-05', 'ntruhs', 2007, 'May/June', [
      ['metabolic-bone', 'Osteoporosis'],
      ['articular-cartilage', 'Articular cartilage and osteoarthritis.'],
      ['rheumatoid', 'Role of surgery in rheumatoid arthritis.'],
      ['clubfoot', 'Congenital talipes equino varus.'],
      ['pathological-fractures', 'Pathological fracture'],
      ['tumour-like-lesions', 'Cystic lesions of bone'],
      ['cartilage-ocd', 'Osteochondritis desicans'],
      ['osteomyelitis', 'Sequestrum'],
      ['tb-hip-knee', 'Tuberculosis of Hip joint in a 12 year old.'],
      ['spinal-deformity', 'Radiological signs of scoliosis.']
    ]),
    P('ntruhs-2006-11', 'ntruhs', 2006, 'November', [
      ['clubfoot', 'Describe C.T.E.V. and its management in a child aged about one year'],
      ['coxa-vara-cfd', 'Describe about adolescent coxavara'],
      ['rheumatoid', 'Describe modifying drugs in Rheumatoid Arthritis'],
      ['osteosarcoma-ewing', 'Ewings tumour'],
      ['blount-genu', 'Genuvalgum'],
      ['osteotomy-arthrodesis', 'High Tibial Osteotomy'],
      ['frozen-shoulder', 'Periarthritis Shoulder Joint'],
      ['synovial-disorders', 'Villondular synovitis'],
      ['paraplegia-care', 'Neurogenic Bladder'],
      ['nerve-compression', 'Maralgia Parasthesis']
    ], NO_NAME),
    P('ntruhs-2006-05', 'ntruhs', 2006, 'May/June', [
      ['spine-tb', 'Discuss Potts Paraplegia'],
      ['ddh', 'Describe about C.D.H. and its management on a child aged Two years'],
      ['minimal-access', 'Arthroscopy'],
      ['spine-infection-tumour', 'Discitis'],
      ['perthes-scfe', 'Perthes disease'],
      ['congenital-limb', 'Superior Radio ulnar synostosis'],
      ['tumour-like-lesions', 'Aneurismal Bonecyst'],
      ['meniscus-knee', 'Discoid meniscus'],
      ['patellar-instability', 'Chondromalacia patella'],
      ['rare-bone-disorders', 'Gorhams disease']
    ], NO_NAME),
    P('ntruhs-2005-04', 'ntruhs', 2005, 'April/May', [
      ['frozen-shoulder', 'Frozen shoulders'],
      ['connective-tissue', 'Marfan’s syndrome'],
      ['tb-hip-knee', 'Tuberculosis Arthritis of Knee joint'],
      ['metabolic-bone', 'Osteoporosis and management'],
      ['cerebral-palsy', 'Adductor spasm'],
      ['bone-tumours', 'Plan the management of Malignant bone Tumours'],
      ['bone-grafts', 'Role of Tissue transplantation of bone disease'],
      ['nerve-injury', 'Nerve conduction studies'],
      ['spinal-deformity', 'Spinal instrumentation in idiopathic adolescent scoliosis'],
      ['periprosthetic', 'Common complications of total Knee arthroplasty']
    ], NO_NAME),
    P('ntruhs-2004-09', 'ntruhs', 2004, 'September/October', [
      ['examination-skills', 'How do you investigate possible source of referred symptoms?'],
      ['orthopaedic-imaging', 'Radioisotopes scanning'],
      ['low-back-pain', 'Psychogenic or stress disorders'],
      ['lld', 'Equalisation of leg length'],
      ['osteomyelitis', 'Chronic osteomyelitis pathology and management'],
      ['neuromuscular-sb', 'Arthrogryposis multiplex congenital'],
      ['tumour-like-lesions', 'Cystic lesions of bone and management'],
      ['giant-cell-tumour', 'Giant cell tumours of bone'],
      ['crystal-neuropathic', 'Gouty Arthritis and Pseudogout'],
      ['meniscus-knee', 'Internal derangements of joints']
    ], NO_NAME),
    P('ntruhs-2004-03', 'ntruhs', 2004, 'March/April', [
      ['spondylolisthesis', 'Spondylolisthesis and Management'],
      ['frozen-shoulder', 'Periarthritis shoulder'],
      ['connective-tissue', 'Osteogenesis Imperfecta'],
      ['tb-hip-knee', 'Tuberculous Arthritis of the Hip Joint'],
      ['metabolic-bone', 'Osteoporosis and management'],
      ['metabolic-bone', 'Parathyroid Osteodystrophy'],
      ['cerebral-palsy', 'Obturator Neurectomy'],
      ['bone-tumours', 'Chemotherapy of Malignancy'],
      ['myeloma-marrow', 'Bone marrow Transplantation'],
      ['nerve-injury', 'Electromyography']
    ], NO_NAME),
    P('ntruhs-2003-09-or', 'ntruhs', 2003, 'September/October (old regulations)', [
      ['osteosarcoma-ewing', 'Describe the clinico pathological features of Osteosarcoma. Discuss its management when the tumor is in distal end of Femur.'],
      ['spine-tb', 'Discuss aetiopathology, clinical features. Investigations and management of Pott’s Paraplegia.'],
      ['orthopaedic-imaging', 'Write short: a) Osteocastoma b) Ulnar Paradox c) Discoid Cartilage d) Bone Scan in Orthopaedics.']
    ], NO_NAME),
    P('ntruhs-2003-09-nr', 'ntruhs', 2003, 'September/October (new regulations)', [
      ['implants-devices', 'Discuss the various causes of implant failure in Orthopaedic practice'],
      ['tumour-radiology', 'Osteolytic Lesions of Long Bones'],
      ['bone-tumours', 'ImmunoTherapy'],
      ['fat-embolism-crush', 'Crush Syndrome'],
      ['bone-grafts', 'Bone Bank'],
      ['articular-cartilage', 'Proteoglycans'],
      ['osteomyelitis', 'Sequestrum'],
      ['minimal-access', 'Arthroscope'],
      ['bone-joint-tb', 'Spina Ventosa'],
      ['rehab-principles', 'Hydrotherapy']
    ], NO_NAME),
    P('ntruhs-2003-03', 'ntruhs', 2003, 'March', [
      ['tb-hip-knee', 'Classify and describe the clinical features and management of Tuberculosis of the Hip Joint.'],
      ['cervical-myelopathy', 'Describe the differential diagnosis of Cervico-brachial neuralgia and its management'],
      ['osteosarcoma-ewing', 'Write short notes on: a) Ewing’s Sarcoma b) Plantar fascitis c) Post-Polio syndrome']
    ], NO_NAME),
    P('undated-a', '', 0, 'Date not shown (first page of the file)', [
      ['avascular-necrosis', 'Discuss the etio-pathogenesis of osteonecrosis of the femoral head'],
      ['benign-bone-tumours', 'Diagnosis and management of osteoid osteoma'],
      ['limb-salvage', 'Principles of limb salvage in malignant bone tumors'],
      ['blount-genu', 'Outline presentation, diagnosis and management of tibia vara in a child'],
      ['patellar-instability', 'Patellofemoral instability'],
      ['spondylolisthesis', 'Spondylolisthesis L5 over S1'],
      ['planus-cavus', 'Management of Pes planus'],
      ['hallux-valgus', 'Hallux valgus'],
      ['nerve-compression', 'Carpal tunnel syndrome'],
      ['torticollis-sprengel', 'Sprengel’s shoulder']
    ], 'The page header with the university and date is cut off.'),
    P('undated-b', '', 0, 'Date not shown (second page of the file)', [
      ['lld', 'Discuss the management of 5 Cm Limb shortening in a 30 year old male patient following RTA.'],
      ['nerve-compression', 'Evaluation of wasting of small muscles of hand in a 50 year old female patient.'],
      ['giant-cell-tumour', 'Enumerate Giant Cell Variants and discuss the management of GCT upper Tibia in a 40 year old.'],
      ['tb-hip-knee', 'Triple Displacement of the knee.'],
      ['clubfoot', 'Management of Neglected Club foot in a 6 year old child.'],
      ['spine-tb', 'Middle Path Regime in Caries Spine.'],
      ['brachial-plexus', 'Management of Brachial Plexus Injury.'],
      ['rheumatoid-hand-thumb', 'Discuss Hand deformities in Rheumatoid Arthritis.'],
      ['septic-arthritis', 'Tom Smiths Arthritis.'],
      ['coxa-vara-cfd', 'Management of Adolescent Coxa Vara in a 19 year old boy.']
    ], 'The page does not name the university or date.')
  ]

  const api = { papers }
  if (typeof module !== 'undefined') module.exports = api
  else window.PastPapers = api
})()
