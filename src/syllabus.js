// Orthopaedics syllabus index: subjects and topics, with a suggested residency year and a coverage checklist.
// The structure is our own planning aid. Check it against the NMC / NBEMS curriculum and your department.
;(function () {
  const subjects = [
    {
      "id": "basic-science",
      "title": "Basic science and principles",
      "about": "Bone, cartilage, biomechanics, nerves, gait and imaging: the concepts behind every other topic."
    },
    {
      "id": "surgical-approaches",
      "title": "Surgical approaches and procedures",
      "about": "Approaches, safe zones and basic procedures: how to get to the bone and what to protect."
    },
    {
      "id": "trauma-principles",
      "title": "Trauma: principles",
      "about": "Polytrauma, open fractures, fixation methods, non-union, infection and classification systems."
    },
    {
      "id": "upper-limb-trauma",
      "title": "Upper limb trauma",
      "about": "Shoulder girdle to hand: fractures, dislocations and their complications."
    },
    {
      "id": "lower-limb-trauma",
      "title": "Lower limb trauma",
      "about": "Hip to foot: fractures and dislocations including fixation choices."
    },
    {
      "id": "paediatric",
      "title": "Paediatric orthopaedics",
      "about": "Growth, fractures in children, congenital and developmental conditions."
    },
    {
      "id": "arthroplasty",
      "title": "Joint replacement (arthroplasty)",
      "about": "Hip, knee and other replacements: indications, implants and technique."
    },
    {
      "id": "adult-joints",
      "title": "Adult joint disease and replacement problems",
      "about": "Arthritis, avascular necrosis, synovial disease, joint preservation, and infected or failed joint replacement."
    },
    {
      "id": "shoulder-elbow-sports",
      "title": "Shoulder, elbow and sports",
      "about": "Instability, cuff, labrum, arthritis and ligament injuries."
    },
    {
      "id": "spine",
      "title": "Spine",
      "about": "Cervical and thoracolumbar trauma, degenerative disease, tuberculosis and deformity."
    },
    {
      "id": "hand-nerve",
      "title": "Hand and peripheral nerve",
      "about": "Nerve compression, brachial plexus and common hand conditions."
    },
    {
      "id": "foot-ankle",
      "title": "Foot and ankle",
      "about": "Forefoot, hindfoot, ankle arthritis and nerve problems of the foot. Foot and ankle trauma sits under Lower limb trauma."
    },
    {
      "id": "infection",
      "title": "Bone and joint infection",
      "about": "Septic arthritis, osteomyelitis, tuberculosis and diabetic foot."
    },
    {
      "id": "tumour",
      "title": "Orthopaedic oncology",
      "about": "Bone and soft tissue tumours, tumour-like lesions and metastases."
    },
    {
      "id": "rehab",
      "title": "Rehabilitation, orthoses and amputation",
      "about": "Orthoses, prostheses, amputations, walking aids and disability certification."
    },
    {
      "id": "research-ethics",
      "title": "Research, ethics and medicolegal",
      "about": "Biostatistics, outcome scores, consent and thesis work that every residency examines."
    },
    {
      "id": "clinical-exam",
      "title": "Clinical examination and exam practice",
      "about": "How to examine each region, and practice for viva, OSCE and theory."
    },
    {
      "id": "practical",
      "title": "Practical exam: spotters, signs and OSCE",
      "about": "Instruments, implants, radiographs, examination routines, procedures and common cases for the practical and viva exams."
    },
    {
      "id": "residency",
      "title": "Residency basics",
      "about": "Practical skills and habits for the first months of residency."
    }
  ]
  const topics = [
    {
      "id": "bone-biology",
      "subject": "basic-science",
      "year": 1,
      "title": "Bone structure, remodelling and metabolism",
      "cover": [
        "Cells and matrix",
        "Woven vs lamellar bone",
        "Remodelling cycle",
        "Blood supply of bone",
        "Bone grafts and substitutes"
      ],
      "q": "bone biology remodeling orthopaedics"
    },
    {
      "id": "fracture-healing",
      "subject": "basic-science",
      "year": 1,
      "title": "Fracture healing",
      "cover": [
        "Primary vs secondary healing",
        "Stages and timeline",
        "Factors that delay union",
        "Growth factors",
        "Stability and strain theory"
      ],
      "q": "fracture healing orthopaedics",
      "note": "fracture-healing"
    },
    {
      "id": "articular-cartilage",
      "subject": "basic-science",
      "year": 1,
      "title": "Articular cartilage and synovial joint",
      "cover": [
        "Zones and composition",
        "Nutrition and healing",
        "Osteoarthritis changes",
        "Cartilage repair options"
      ],
      "q": "articular cartilage orthopaedics"
    },
    {
      "id": "biomechanics-implants",
      "subject": "basic-science",
      "year": 1,
      "title": "Biomechanics and implant materials",
      "cover": [
        "Stress and strain",
        "Metals and alloys",
        "Bearing surfaces",
        "Screw and plate mechanics",
        "Wear and corrosion"
      ],
      "q": "orthopaedic biomechanics implants"
    },
    {
      "id": "gait",
      "subject": "basic-science",
      "year": 1,
      "title": "Gait analysis and pathological gait",
      "cover": [
        "Phases of gait",
        "Energy and determinants",
        "Antalgic and Trendelenburg gait",
        "Gait in cerebral palsy and amputees"
      ],
      "q": "gait analysis orthopaedics"
    },
    {
      "id": "nerve-injury",
      "subject": "basic-science",
      "year": 1,
      "title": "Nerve anatomy, injury and electrodiagnosis",
      "cover": [
        "Seddon and Sunderland grading",
        "Wallerian degeneration",
        "NCV and EMG findings",
        "Timing of exploration",
        "Tendon transfers"
      ],
      "q": "peripheral nerve injury orthopaedics"
    },
    {
      "id": "orthopaedic-imaging",
      "subject": "basic-science",
      "year": 1,
      "title": "Imaging in orthopaedics",
      "cover": [
        "Reading a trauma film",
        "Radiographic signs",
        "When to order MRI or CT",
        "Bone scan and DEXA",
        "Radioisotope scanning"
      ],
      "q": "orthopaedic radiology x-ray reading"
    },
    {
      "id": "metabolic-bone",
      "subject": "basic-science",
      "year": 1,
      "title": "Metabolic bone disease",
      "cover": [
        "Rickets and osteomalacia",
        "Osteoporosis work-up and treatment",
        "Paget disease",
        "Renal osteodystrophy",
        "Hyperparathyroidism",
        "Scurvy"
      ],
      "q": "metabolic bone disease rickets osteoporosis orthopaedics"
    },
    {
      "id": "casts-traction",
      "subject": "basic-science",
      "year": 1,
      "title": "Casts, splints and traction",
      "cover": [
        "Principles of casting",
        "Complications of casts",
        "Skin and skeletal traction",
        "Common splints"
      ],
      "q": "plaster cast splint traction orthopaedics"
    },
    {
      "id": "bone-grafts",
      "subject": "basic-science",
      "year": 1,
      "title": "Bone grafts, substitutes and bone bank",
      "cover": [
        "Autograft vs allograft",
        "Osteogenic, osteoinductive, osteoconductive",
        "Vascularised fibular graft",
        "Bone morphogenetic proteins",
        "Bone bank storage and testing"
      ],
      "q": "bone graft substitutes orthopaedics"
    },
    {
      "id": "soft-tissue-biology",
      "subject": "basic-science",
      "year": 1,
      "title": "Tendon, ligament, muscle and meniscus biology",
      "cover": [
        "Tendon structure and healing",
        "Ligament healing phases",
        "Muscle injury and regeneration",
        "Meniscus blood supply and zones",
        "Myositis ossificans"
      ],
      "q": "tendon ligament muscle meniscus biology healing"
    },
    {
      "id": "synovial-fluid",
      "subject": "basic-science",
      "year": 1,
      "title": "Synovial fluid analysis and joint aspiration",
      "cover": [
        "Normal, inflammatory and septic fluid",
        "Crystal identification",
        "Cell counts and culture",
        "Aspiration technique"
      ],
      "q": "synovial fluid analysis crystal septic"
    },
    {
      "id": "anaesthesia-tourniquet",
      "subject": "basic-science",
      "year": 1,
      "title": "Anaesthesia, tourniquet and perioperative care",
      "cover": [
        "Tourniquet pressure, time and complications",
        "Nerve blocks and spinal anaesthesia",
        "DVT and pulmonary embolism prophylaxis",
        "Antibiotic prophylaxis",
        "Cement implantation syndrome",
        "Blood conservation and tranexamic acid"
      ],
      "q": "orthopaedic perioperative care tourniquet DVT prophylaxis"
    },
    {
      "id": "fluid-shock",
      "subject": "basic-science",
      "year": 1,
      "title": "Shock, fluids and nutrition in the injured",
      "cover": [
        "Classes of haemorrhagic shock",
        "Crystalloids and blood products",
        "Massive transfusion",
        "Nutritional support in trauma"
      ],
      "q": "shock fluid resuscitation trauma"
    },
    {
      "id": "ot-asepsis",
      "subject": "basic-science",
      "year": 1,
      "title": "Theatre discipline, asepsis and sterilisation",
      "cover": [
        "Sterilisation methods",
        "Laminar flow and theatre discipline",
        "Surgical site infection prevention",
        "Skin preparation and draping"
      ],
      "q": "operating theatre asepsis sterilisation orthopaedics"
    },
    {
      "id": "tribology-bearings",
      "subject": "basic-science",
      "year": 2,
      "title": "Tribology and bearing surfaces",
      "cover": [
        "Types of wear",
        "Polyethylene and cross-linking",
        "Metal-on-metal problems",
        "Ceramic bearings",
        "Osteolysis and wear particles"
      ],
      "q": "tribology bearing surfaces arthroplasty"
    },
    {
      "id": "wound-healing-flaps",
      "subject": "basic-science",
      "year": 2,
      "title": "Wound healing, skin cover and flaps",
      "cover": [
        "Phases of wound healing",
        "Split and full thickness grafts",
        "Local and fasciocutaneous flaps",
        "Free flaps",
        "Negative pressure wound therapy"
      ],
      "q": "wound healing skin graft flaps orthopaedics"
    },
    {
      "id": "minimal-access",
      "subject": "basic-science",
      "year": 3,
      "title": "Arthroscopy basics, navigation and minimal access",
      "cover": [
        "Arthroscopy set-up and portals",
        "Irrigation and instruments",
        "Computer navigation and robotics",
        "MIPO principles"
      ],
      "q": "arthroscopy principles portals"
    },
    {
      "id": "approach-principles",
      "subject": "surgical-approaches",
      "year": 1,
      "title": "Surgical anatomy: internervous planes and safe zones",
      "cover": [
        "Internervous and intermuscular planes",
        "Danger zones",
        "Positioning and tourniquet",
        "Incisions and skin care"
      ],
      "q": "internervous planes surgical anatomy orthopaedics"
    },
    {
      "id": "approach-shoulder-humerus",
      "subject": "surgical-approaches",
      "year": 1,
      "title": "Approaches to the shoulder and humerus",
      "cover": [
        "Deltopectoral",
        "Posterior shoulder (Judet)",
        "Anterolateral and posterior humerus",
        "Nerve at risk in each approach"
      ],
      "q": "deltopectoral approach shoulder humerus"
    },
    {
      "id": "approach-elbow-forearm",
      "subject": "surgical-approaches",
      "year": 1,
      "title": "Approaches to the elbow and forearm",
      "cover": [
        "Posterior elbow and olecranon osteotomy",
        "Kocher and Kaplan",
        "Henry and Thompson",
        "Radial nerve safety"
      ],
      "q": "approaches elbow forearm Kocher Henry Thompson"
    },
    {
      "id": "approach-wrist-hand",
      "subject": "surgical-approaches",
      "year": 1,
      "title": "Approaches to the wrist and hand",
      "cover": [
        "Volar and dorsal wrist",
        "Carpal tunnel release",
        "Hand incisions (Bruner)"
      ],
      "q": "approach to the wrist hand volar dorsal"
    },
    {
      "id": "approach-hip-pelvis",
      "subject": "surgical-approaches",
      "year": 1,
      "title": "Approaches to the hip and pelvis",
      "cover": [
        "Anterior (Smith-Petersen)",
        "Anterolateral (Watson-Jones)",
        "Lateral (Hardinge)",
        "Posterior (Moore, Kocher-Langenbeck)",
        "Ilioinguinal and Stoppa"
      ],
      "q": "approaches to the hip pelvis acetabulum"
    },
    {
      "id": "approach-femur-knee",
      "subject": "surgical-approaches",
      "year": 1,
      "title": "Approaches to the femur and knee",
      "cover": [
        "Lateral and posterolateral femur",
        "Medial parapatellar and subvastus",
        "Lateral approach to the knee",
        "Posterior knee"
      ],
      "q": "approaches femur knee medial parapatellar"
    },
    {
      "id": "approach-tibia-ankle-foot",
      "subject": "surgical-approaches",
      "year": 1,
      "title": "Approaches to the tibia, ankle and foot",
      "cover": [
        "Anterolateral and posterolateral tibia",
        "Anteromedial and posterolateral ankle",
        "Lateral approach to the calcaneus",
        "Medial approach"
      ],
      "q": "approaches tibia ankle foot"
    },
    {
      "id": "basic-procedures",
      "subject": "surgical-approaches",
      "year": 1,
      "title": "Basic procedures: K-wires, biopsy, aspiration, traction pins",
      "cover": [
        "K-wire and cerclage",
        "Aspiration and biopsy",
        "Incision and drainage",
        "Traction pin insertion",
        "Fasciotomy technique"
      ],
      "q": "basic orthopaedic procedures k wire biopsy"
    },
    {
      "id": "approach-spine",
      "subject": "surgical-approaches",
      "year": 2,
      "title": "Approaches to the spine",
      "cover": [
        "Anterior cervical (Smith-Robinson)",
        "Posterior cervical and lumbar",
        "Transthoracic and retroperitoneal",
        "Transpedicular"
      ],
      "q": "approaches to the spine cervical lumbar"
    },
    {
      "id": "graft-harvest",
      "subject": "surgical-approaches",
      "year": 2,
      "title": "Bone graft harvest and vascularised grafts",
      "cover": [
        "Iliac crest harvest and complications",
        "Fibular strut graft",
        "Vascularised fibula"
      ],
      "q": "iliac crest bone graft harvest fibula"
    },
    {
      "id": "polytrauma",
      "subject": "trauma-principles",
      "year": 1,
      "title": "Polytrauma and trauma survey",
      "cover": [
        "Primary survey",
        "Damage control vs early total care",
        "Fat embolism",
        "Pelvic bleeding control",
        "Scoring systems"
      ],
      "q": "polytrauma damage control orthopaedics"
    },
    {
      "id": "open-fractures",
      "subject": "trauma-principles",
      "year": 1,
      "title": "Open fractures",
      "cover": [
        "Gustilo-Anderson",
        "Antibiotics and timing",
        "Debridement and wound cover",
        "Fixation choice",
        "Ganga Hospital score"
      ],
      "q": "open fractures management gustilo",
      "note": "open-fractures"
    },
    {
      "id": "compartment-syndrome",
      "subject": "trauma-principles",
      "year": 1,
      "title": "Compartment syndrome",
      "cover": [
        "Causes",
        "Clinical signs",
        "Pressure measurement",
        "Fasciotomy technique",
        "Missed compartment syndrome"
      ],
      "q": "compartment syndrome orthopaedics",
      "note": "compartment-syndrome"
    },
    {
      "id": "fracture-classification",
      "subject": "trauma-principles",
      "year": 1,
      "title": "Fracture classification (AO/OTA)",
      "cover": [
        "Segment and type coding",
        "Articular vs metaphyseal vs diaphyseal",
        "Why classify"
      ],
      "q": "AO classification fractures"
    },
    {
      "id": "fat-embolism-crush",
      "subject": "trauma-principles",
      "year": 1,
      "title": "Fat embolism, crush syndrome and fracture complications",
      "cover": [
        "Fat embolism criteria (Gurd)",
        "Crush syndrome and rhabdomyolysis",
        "DVT and pulmonary embolism",
        "Myositis ossificans",
        "Complex regional pain syndrome"
      ],
      "q": "fat embolism crush syndrome fracture complications"
    },
    {
      "id": "fixation-principles",
      "subject": "trauma-principles",
      "year": 2,
      "title": "Fixation: plates, screws, nails and external fixators",
      "cover": [
        "Absolute vs relative stability",
        "Lag screw technique",
        "Locking plates",
        "Nailing principles",
        "External fixators"
      ],
      "q": "fracture fixation principles plates screws nails"
    },
    {
      "id": "nonunion-malunion",
      "subject": "trauma-principles",
      "year": 2,
      "title": "Non-union, malunion and bone defects",
      "cover": [
        "Hypertrophic vs atrophic",
        "Work-up",
        "Treatment options",
        "Masquelet technique",
        "Bone transport"
      ],
      "q": "nonunion malunion orthopaedics"
    },
    {
      "id": "fracture-related-infection",
      "subject": "trauma-principles",
      "year": 2,
      "title": "Fracture-related infection",
      "cover": [
        "Definition and diagnosis",
        "Staged treatment",
        "Antibiotic strategies",
        "Implant retention"
      ],
      "q": "fracture related infection"
    },
    {
      "id": "ilizarov-deformity",
      "subject": "trauma-principles",
      "year": 2,
      "title": "Ilizarov, limb lengthening and deformity correction",
      "cover": [
        "Principles of distraction osteogenesis",
        "Frame configuration",
        "Deformity analysis",
        "Complications",
        "Bone transport and chondrodiastasis"
      ],
      "q": "Ilizarov limb lengthening deformity correction"
    },
    {
      "id": "pelvis-acetabulum",
      "subject": "trauma-principles",
      "year": 2,
      "title": "Pelvis and acetabulum",
      "cover": [
        "Young-Burgess and Tile",
        "Emergency stabilisation",
        "Approaches",
        "Letournel classification"
      ],
      "q": "pelvic acetabular fractures"
    },
    {
      "id": "vascular-injuries",
      "subject": "trauma-principles",
      "year": 2,
      "title": "Vascular injuries and limb salvage",
      "cover": [
        "Hard and soft signs",
        "Ankle-brachial index",
        "Shunt and repair sequence",
        "Fasciotomy",
        "MESS score and limb salvage decisions"
      ],
      "q": "vascular injuries extremity trauma orthopaedics"
    },
    {
      "id": "implants-devices",
      "subject": "trauma-principles",
      "year": 2,
      "title": "Implants: nails, plates, screws and external fixators",
      "cover": [
        "Locked nailing principles",
        "Plate types (LC-DCP, LCP)",
        "Screw types",
        "External fixator frames",
        "Implant removal",
        "Causes of implant failure"
      ],
      "q": "orthopaedic implants nails plates external fixator"
    },
    {
      "id": "osteoporotic-fractures",
      "subject": "trauma-principles",
      "year": 2,
      "title": "Osteoporotic and fragility fractures",
      "cover": [
        "Secondary prevention and fracture liaison",
        "Hip fracture pathway",
        "Cement augmentation",
        "Vertebroplasty and kyphoplasty"
      ],
      "q": "fragility fracture orthogeriatric management"
    },
    {
      "id": "stress-fractures",
      "subject": "trauma-principles",
      "year": 2,
      "title": "Stress fractures",
      "cover": [
        "High-risk sites",
        "Imaging",
        "Female athlete triad",
        "Management and return to activity"
      ],
      "q": "stress fracture athletes military"
    },
    {
      "id": "pathological-fractures",
      "subject": "trauma-principles",
      "year": 3,
      "title": "Pathological fractures and metastatic bone disease",
      "cover": [
        "Mirels score",
        "Work-up of an unknown primary",
        "Fixation or replacement",
        "Radiotherapy and bisphosphonates"
      ],
      "q": "pathological fracture metastatic bone disease"
    },
    {
      "id": "gunshot-blast",
      "subject": "trauma-principles",
      "year": 3,
      "title": "Gunshot, blast and mass casualty injuries",
      "cover": [
        "Ballistics and energy transfer",
        "Wound care and antibiotics",
        "Management of gunshot fractures",
        "Triage in mass casualty"
      ],
      "q": "gunshot fracture ballistic orthopaedics"
    },
    {
      "id": "periprosthetic-fractures",
      "subject": "trauma-principles",
      "year": 3,
      "title": "Periprosthetic fractures",
      "cover": [
        "Vancouver classification",
        "Stem stability assessment",
        "Plating or revision",
        "Knee periprosthetic fractures"
      ],
      "q": "periprosthetic fracture Vancouver classification"
    },
    {
      "id": "clavicle-scapula",
      "subject": "upper-limb-trauma",
      "year": 2,
      "title": "Clavicle, scapula and shoulder girdle",
      "cover": [
        "Allman classification",
        "Surgical indications",
        "Floating shoulder",
        "Superior shoulder suspensory complex"
      ],
      "q": "clavicle scapula fractures floating shoulder"
    },
    {
      "id": "proximal-humerus",
      "subject": "upper-limb-trauma",
      "year": 2,
      "title": "Proximal humerus fractures",
      "cover": [
        "Neer classification",
        "Blood supply",
        "Fixation vs arthroplasty",
        "Fracture-dislocation"
      ],
      "q": "proximal humerus fracture"
    },
    {
      "id": "humeral-shaft",
      "subject": "upper-limb-trauma",
      "year": 2,
      "title": "Humeral shaft and radial nerve",
      "cover": [
        "Radial nerve palsy",
        "Nonoperative bracing",
        "Plating vs nailing"
      ],
      "q": "humeral shaft fracture radial nerve"
    },
    {
      "id": "elbow-forearm",
      "subject": "upper-limb-trauma",
      "year": 2,
      "title": "Elbow and forearm fractures",
      "cover": [
        "Terrible triad",
        "Monteggia and Galeazzi",
        "Radial head fractures",
        "Forearm plating"
      ],
      "q": "elbow forearm fractures monteggia galeazzi"
    },
    {
      "id": "distal-radius",
      "subject": "upper-limb-trauma",
      "year": 2,
      "title": "Distal radius and wrist injuries",
      "cover": [
        "Eponymous fractures",
        "Malunion consequences",
        "DRUJ injuries",
        "Fixation options"
      ],
      "q": "distal radius fracture"
    },
    {
      "id": "scaphoid-carpal",
      "subject": "upper-limb-trauma",
      "year": 2,
      "title": "Scaphoid and carpal injuries",
      "cover": [
        "Blood supply",
        "Imaging",
        "Non-union and AVN",
        "Perilunate injuries"
      ],
      "q": "scaphoid fracture carpal injuries",
      "note": "scaphoid"
    },
    {
      "id": "hand-injuries",
      "subject": "upper-limb-trauma",
      "year": 2,
      "title": "Hand fractures and tendon injuries",
      "cover": [
        "Metacarpal fractures",
        "Zones of flexor tendon injury",
        "Mallet finger",
        "Rotational malalignment"
      ],
      "q": "hand fractures tendon injuries"
    },
    {
      "id": "shoulder-girdle-dislocations",
      "subject": "upper-limb-trauma",
      "year": 2,
      "title": "AC joint, SC joint and scapulothoracic injuries",
      "cover": [
        "Rockwood types",
        "Operative options",
        "SC joint dislocation and mediastinal risk",
        "Scapulothoracic dissociation"
      ],
      "q": "acromioclavicular joint injury Rockwood classification"
    },
    {
      "id": "distal-humerus-olecranon",
      "subject": "upper-limb-trauma",
      "year": 2,
      "title": "Distal humerus, olecranon and radial head fractures",
      "cover": [
        "AO types of distal humerus fracture",
        "Plating configurations",
        "Tension band wiring",
        "Mason classification",
        "Coronoid fractures"
      ],
      "q": "distal humerus fracture olecranon radial head"
    },
    {
      "id": "elbow-dislocation",
      "subject": "upper-limb-trauma",
      "year": 2,
      "title": "Elbow dislocation and instability",
      "cover": [
        "Simple and complex dislocation",
        "Reduction and stability testing",
        "Ligament repair",
        "Chronic instability"
      ],
      "q": "elbow dislocation instability terrible triad"
    },
    {
      "id": "perilunate",
      "subject": "upper-limb-trauma",
      "year": 3,
      "title": "Perilunate injuries, carpal instability and SLAC wrist",
      "cover": [
        "Mayfield stages",
        "Scapholunate ligament injury",
        "Imaging signs",
        "Fixation and ligament repair"
      ],
      "q": "perilunate dislocation carpal instability"
    },
    {
      "id": "kienbock-wrist",
      "subject": "upper-limb-trauma",
      "year": 3,
      "title": "Kienbock disease, DRUJ and the arthritic wrist",
      "cover": [
        "Lichtman staging",
        "Ulnar variance",
        "Unloading procedures",
        "DRUJ instability",
        "SLAC wrist and salvage"
      ],
      "q": "Kienbock disease wrist DRUJ arthritis"
    },
    {
      "id": "malunion-upper-limb",
      "subject": "upper-limb-trauma",
      "year": 3,
      "title": "Malunion: cubitus varus and neglected injuries",
      "cover": [
        "Causes of cubitus varus",
        "French osteotomy",
        "Neglected Monteggia reconstruction",
        "Distal radius malunion correction"
      ],
      "q": "cubitus varus malunion neglected Monteggia"
    },
    {
      "id": "hip-dislocation",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Hip dislocation",
      "cover": [
        "Posterior vs anterior",
        "Reduction",
        "Complications and AVN"
      ],
      "q": "hip dislocation posterior"
    },
    {
      "id": "femoral-neck",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Femoral neck fractures",
      "cover": [
        "Garden and Pauwels",
        "Blood supply",
        "Fixation vs arthroplasty",
        "Young vs elderly"
      ],
      "q": "femoral neck fracture",
      "note": "femoral-neck"
    },
    {
      "id": "trochanteric-femur",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Intertrochanteric and proximal femur fractures",
      "cover": [
        "Stable vs unstable patterns",
        "DHS vs nail",
        "Subtrochanteric fractures",
        "Reverse obliquity"
      ],
      "q": "intertrochanteric fracture proximal femur"
    },
    {
      "id": "femoral-shaft",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Femoral shaft fractures",
      "cover": [
        "Antegrade vs retrograde nailing",
        "Complications",
        "Periprosthetic and atypical fractures"
      ],
      "q": "femoral shaft fracture nailing"
    },
    {
      "id": "distal-femur-patella",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Distal femur and patella fractures",
      "cover": [
        "AO classification",
        "Tension band",
        "Fixation"
      ],
      "q": "distal femur patella fracture"
    },
    {
      "id": "tibial-plateau",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Tibial plateau fractures",
      "cover": [
        "Schatzker classification",
        "Approaches",
        "Soft tissue envelope",
        "Complications"
      ],
      "q": "tibial plateau fracture"
    },
    {
      "id": "tibial-shaft",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Tibial shaft fractures",
      "cover": [
        "Nailing",
        "Compartment syndrome",
        "Non-union risk",
        "Open tibia"
      ],
      "q": "tibial shaft fracture"
    },
    {
      "id": "ankle-fractures",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Ankle fractures",
      "cover": [
        "Weber and Lauge-Hansen",
        "Syndesmosis",
        "Posterior malleolus",
        "Pilon fractures",
        "Surgical indications"
      ],
      "q": "ankle fracture classification",
      "note": "ankle-fractures"
    },
    {
      "id": "talus-calcaneus",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Talus, calcaneus and midfoot",
      "cover": [
        "Hawkins classification",
        "AVN of talus",
        "Calcaneal fractures",
        "Lisfranc injury"
      ],
      "q": "talus calcaneus lisfranc fractures"
    },
    {
      "id": "subtrochanteric",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Subtrochanteric fractures",
      "cover": [
        "Seinsheimer and Russell-Taylor classifications",
        "Biomechanics",
        "Nail or plate",
        "Atypical femoral fractures"
      ],
      "q": "subtrochanteric femur fracture nail"
    },
    {
      "id": "pilon-fractures",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Pilon fractures",
      "cover": [
        "Ruedi-Allgower classification",
        "Staged protocol",
        "Fibula fixation",
        "Complications"
      ],
      "q": "tibial pilon fracture staged"
    },
    {
      "id": "patella-extensor",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Patella fractures and extensor mechanism injuries",
      "cover": [
        "Tension band principles",
        "Partial patellectomy",
        "Quadriceps and patellar tendon rupture",
        "Extensor mechanism reconstruction"
      ],
      "q": "patella fracture tension band extensor mechanism"
    },
    {
      "id": "knee-dislocation",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Knee dislocation and multiligament injury",
      "cover": [
        "Schenck classification",
        "Popliteal artery injury",
        "Staged reconstruction",
        "Posterolateral corner"
      ],
      "q": "knee dislocation multiligament vascular"
    },
    {
      "id": "lisfranc-midfoot",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Lisfranc and Chopart injuries",
      "cover": [
        "Mechanism and classification",
        "Weight-bearing films",
        "Fixation or fusion",
        "Chopart dislocation"
      ],
      "q": "Lisfranc injury tarsometatarsal"
    },
    {
      "id": "foot-fractures",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Metatarsal, toe and forefoot fractures",
      "cover": [
        "Zones of the fifth metatarsal",
        "Jones fracture treatment",
        "Sesamoid fractures",
        "Toe fractures"
      ],
      "q": "metatarsal fracture jones"
    },
    {
      "id": "ankle-ligament",
      "subject": "lower-limb-trauma",
      "year": 2,
      "title": "Ankle sprain, syndesmosis and peroneal injuries",
      "cover": [
        "Lateral ligament complex",
        "Grading of sprains",
        "Syndesmosis tests and fixation",
        "Chronic instability",
        "Peroneal tendon injuries"
      ],
      "q": "ankle sprain syndesmosis lateral ligament"
    },
    {
      "id": "chronic-dislocations",
      "subject": "lower-limb-trauma",
      "year": 3,
      "title": "Chronic and neglected dislocations",
      "cover": [
        "Chronic unreduced shoulder, hip and elbow",
        "Open reduction options",
        "Reconstruction"
      ],
      "q": "neglected dislocation hip shoulder elbow"
    },
    {
      "id": "sacral-fractures",
      "subject": "lower-limb-trauma",
      "year": 3,
      "title": "Sacral fractures and sacroiliac injuries",
      "cover": [
        "Denis zones",
        "Sacroiliac screw",
        "Spinopelvic dissociation",
        "Neurological injury"
      ],
      "q": "sacral fracture Denis zones"
    },
    {
      "id": "growth-plate",
      "subject": "paediatric",
      "year": 1,
      "title": "Growth plate physiology and bone age",
      "cover": [
        "Zones of the physis",
        "Growth contribution by bone",
        "Bone age assessment",
        "Rickets at the physis"
      ],
      "q": "growth plate physiology orthopaedics"
    },
    {
      "id": "paediatric-fractures",
      "subject": "paediatric",
      "year": 2,
      "title": "Fractures in children and physeal injuries",
      "cover": [
        "Salter-Harris",
        "Remodelling potential",
        "Supracondylar and other common fractures",
        "Growth arrest"
      ],
      "q": "paediatric fractures physeal salter harris"
    },
    {
      "id": "supracondylar",
      "subject": "paediatric",
      "year": 2,
      "title": "Supracondylar humerus fractures",
      "cover": [
        "Gartland classification",
        "Neurovascular injury",
        "Pinning",
        "Malunion and cubitus varus"
      ],
      "q": "supracondylar fracture humerus",
      "note": "supracondylar"
    },
    {
      "id": "ddh",
      "subject": "paediatric",
      "year": 2,
      "title": "Developmental dysplasia of the hip",
      "cover": [
        "Screening",
        "Pavlik harness",
        "Closed vs open reduction",
        "Pelvic osteotomies"
      ],
      "q": "developmental dysplasia of hip"
    },
    {
      "id": "perthes-scfe",
      "subject": "paediatric",
      "year": 2,
      "title": "Perthes disease and slipped capital femoral epiphysis",
      "cover": [
        "Catterall and Herring",
        "Containment",
        "Stable vs unstable SCFE",
        "In-situ pinning"
      ],
      "q": "perthes disease slipped capital femoral epiphysis"
    },
    {
      "id": "clubfoot",
      "subject": "paediatric",
      "year": 2,
      "title": "Clubfoot (CTEV)",
      "cover": [
        "Pathoanatomy",
        "Ponseti steps",
        "Pirani score",
        "Relapse"
      ],
      "q": "clubfoot Ponseti"
    },
    {
      "id": "condyle-pulled-elbow",
      "subject": "paediatric",
      "year": 2,
      "title": "Lateral condyle and medial epicondyle fractures, pulled elbow",
      "cover": [
        "Milch and Jakob classification",
        "Lateral condyle non-union",
        "Medial epicondyle fracture",
        "Radial head subluxation"
      ],
      "q": "lateral condyle fracture children pulled elbow"
    },
    {
      "id": "paediatric-shaft-fractures",
      "subject": "paediatric",
      "year": 2,
      "title": "Paediatric forearm, femur and tibia fractures",
      "cover": [
        "Greenstick and plastic bowing",
        "Flexible nails",
        "Femur fractures by age",
        "Spica cast",
        "Toddler fracture"
      ],
      "q": "paediatric forearm femur tibia fractures"
    },
    {
      "id": "limping-child",
      "subject": "paediatric",
      "year": 2,
      "title": "Limping child, transient synovitis and Kocher criteria",
      "cover": [
        "Differential diagnosis by age",
        "Kocher criteria",
        "Septic hip or transient synovitis",
        "Investigations"
      ],
      "q": "limping child transient synovitis Kocher criteria"
    },
    {
      "id": "rotational-profile",
      "subject": "paediatric",
      "year": 2,
      "title": "In-toeing, out-toeing and rotational problems",
      "cover": [
        "Staheli rotational profile",
        "Femoral anteversion",
        "Tibial torsion",
        "When to treat"
      ],
      "q": "intoeing femoral anteversion tibial torsion"
    },
    {
      "id": "cerebral-palsy",
      "subject": "paediatric",
      "year": 3,
      "title": "Cerebral palsy and neuromuscular disorders",
      "cover": [
        "GMFCS",
        "Spasticity management",
        "Hip surveillance",
        "Gait correction"
      ],
      "q": "cerebral palsy orthopaedic management"
    },
    {
      "id": "congenital-limb",
      "subject": "paediatric",
      "year": 3,
      "title": "Congenital limb deficiency",
      "cover": [
        "Classification",
        "Limb length discrepancy",
        "Reconstruction vs amputation"
      ],
      "q": "congenital femoral deficiency"
    },
    {
      "id": "paediatric-deformities",
      "subject": "paediatric",
      "year": 3,
      "title": "Paediatric lower and upper limb deformities",
      "cover": [
        "Physiological vs pathological",
        "Blount disease",
        "Flatfoot",
        "Cubitus varus"
      ],
      "q": "paediatric limb deformity blount cubitus varus"
    },
    {
      "id": "contractures",
      "subject": "paediatric",
      "year": 2,
      "title": "Contractures: quadriceps, iliotibial band and gluteal",
      "cover": [
        "Causes",
        "Deformities of hip and knee",
        "Quadricepsplasty",
        "Soft tissue release"
      ],
      "q": "quadriceps contracture iliotibial band contracture"
    },
    {
      "id": "skeletal-dysplasia",
      "subject": "paediatric",
      "year": 3,
      "title": "Skeletal dysplasias and osteogenesis imperfecta",
      "cover": [
        "Achondroplasia",
        "Osteogenesis imperfecta",
        "Multiple epiphyseal dysplasia"
      ],
      "q": "osteogenesis imperfecta achondroplasia"
    },
    {
      "id": "blount-genu",
      "subject": "paediatric",
      "year": 3,
      "title": "Blount disease, genu varum and valgum",
      "cover": [
        "Physiological and pathological",
        "Langenskiold stages",
        "Infantile tibia vara",
        "Guided growth",
        "Rickets and fluorosis deformities"
      ],
      "q": "Blount disease genu varum valgum"
    },
    {
      "id": "lld",
      "subject": "paediatric",
      "year": 3,
      "title": "Limb length discrepancy",
      "cover": [
        "Clinical and radiological measurement",
        "Growth remaining methods",
        "Epiphysiodesis",
        "Lengthening"
      ],
      "q": "limb length discrepancy epiphysiodesis"
    },
    {
      "id": "torticollis-sprengel",
      "subject": "paediatric",
      "year": 3,
      "title": "Torticollis, Klippel-Feil and Sprengel shoulder",
      "cover": [
        "Congenital muscular torticollis",
        "Klippel-Feil syndrome",
        "Sprengel deformity",
        "Cervical spine anomalies"
      ],
      "q": "congenital torticollis Klippel-Feil Sprengel"
    },
    {
      "id": "flatfoot-coalition",
      "subject": "paediatric",
      "year": 3,
      "title": "Paediatric flatfoot, vertical talus and tarsal coalition",
      "cover": [
        "Flexible and rigid flatfoot",
        "Coalition types",
        "Congenital vertical talus",
        "Metatarsus adductus"
      ],
      "q": "paediatric flatfoot vertical talus tarsal coalition"
    },
    {
      "id": "osteochondroses",
      "subject": "paediatric",
      "year": 3,
      "title": "Osteochondroses and osteochondritis",
      "cover": [
        "Traction and compression types",
        "Osgood-Schlatter and Sever",
        "Freiberg and Kohler",
        "Osteochondritis dissecans of the knee"
      ],
      "q": "osteochondrosis Osgood Sever Kohler Freiberg"
    },
    {
      "id": "coxa-vara-cfd",
      "subject": "paediatric",
      "year": 3,
      "title": "Coxa vara and congenital femoral deficiency",
      "cover": [
        "Developmental coxa vara",
        "Hilgenreiner-epiphyseal angle",
        "Aitken classification",
        "Lengthening or prosthesis"
      ],
      "q": "congenital coxa vara femoral deficiency"
    },
    {
      "id": "neuromuscular-sb",
      "subject": "paediatric",
      "year": 3,
      "title": "Spina bifida, arthrogryposis and muscular dystrophy",
      "cover": [
        "Level of lesion and function",
        "Hip and foot problems",
        "Arthrogryposis",
        "Duchenne management"
      ],
      "q": "spina bifida arthrogryposis muscular dystrophy orthopaedics"
    },
    {
      "id": "obstetric-palsy",
      "subject": "paediatric",
      "year": 3,
      "title": "Obstetric brachial plexus palsy",
      "cover": [
        "Erb and Klumpke patterns",
        "Narakas grading",
        "Waiter's tip posture",
        "Timing of nerve surgery",
        "Secondary shoulder procedures"
      ],
      "q": "obstetric brachial plexus palsy Erb Klumpke"
    },
    {
      "id": "haemophilia-jia",
      "subject": "paediatric",
      "year": 3,
      "title": "Haemophilic arthropathy and juvenile arthritis",
      "cover": [
        "Factor replacement",
        "Arnold-Hilgartner stages",
        "Synovectomy",
        "JIA subtypes"
      ],
      "q": "haemophilic arthropathy juvenile idiopathic arthritis"
    },
    {
      "id": "connective-tissue",
      "subject": "paediatric",
      "year": 3,
      "title": "Marfan, Ehlers-Danlos and connective tissue disorders",
      "cover": [
        "Diagnostic criteria",
        "Scoliosis and protrusio",
        "Joint hypermobility",
        "Beighton score"
      ],
      "q": "Marfan Ehlers-Danlos orthopaedic"
    },
    {
      "id": "nf-cpt",
      "subject": "paediatric",
      "year": 3,
      "title": "Neurofibromatosis and congenital pseudarthrosis of the tibia",
      "cover": [
        "NF1 criteria",
        "Boyd and Crawford classification",
        "Treatment of CPT",
        "Scoliosis in NF"
      ],
      "q": "neurofibromatosis congenital pseudarthrosis tibia"
    },
    {
      "id": "congenital-hand",
      "subject": "paediatric",
      "year": 3,
      "title": "Congenital hand anomalies",
      "cover": [
        "Failure of formation and differentiation",
        "Polydactyly types",
        "Syndactyly release",
        "Radial dysplasia",
        "Madelung deformity"
      ],
      "q": "congenital hand anomalies syndactyly polydactyly"
    },
    {
      "id": "hip-arthroplasty",
      "subject": "arthroplasty",
      "year": 3,
      "title": "Total hip arthroplasty",
      "cover": [
        "Indications",
        "Approaches",
        "Implants and bearings",
        "Offset and leg length",
        "Complications"
      ],
      "q": "total hip replacement",
      "note": "tha-approaches"
    },
    {
      "id": "knee-arthroplasty",
      "subject": "arthroplasty",
      "year": 3,
      "title": "Total knee arthroplasty",
      "cover": [
        "Indications",
        "Alignment",
        "Implant design",
        "Soft tissue balancing",
        "Complications"
      ],
      "q": "total knee replacement"
    },
    {
      "id": "periprosthetic",
      "subject": "adult-joints",
      "year": 3,
      "title": "Infected and failed joint replacement",
      "cover": [
        "Diagnosis of PJI",
        "One vs two stage",
        "Cementing technique",
        "Loosening and osteolysis"
      ],
      "q": "periprosthetic joint infection implant failure"
    },
    {
      "id": "arthritis",
      "subject": "adult-joints",
      "year": 3,
      "title": "Osteoarthritis and inflammatory arthritis",
      "cover": [
        "OA pathology",
        "RA features and surgery",
        "Ankylosing spondylitis",
        "Crystal arthropathy"
      ],
      "q": "rheumatoid arthritis osteoarthritis orthopaedic"
    },
    {
      "id": "avascular-necrosis",
      "subject": "adult-joints",
      "year": 3,
      "title": "Avascular necrosis",
      "cover": [
        "Aetiology",
        "Ficat and ARCO",
        "Core decompression",
        "Arthroplasty"
      ],
      "q": "avascular necrosis femoral head"
    },
    {
      "id": "rheumatoid",
      "subject": "adult-joints",
      "year": 3,
      "title": "Rheumatoid arthritis",
      "cover": [
        "ACR criteria",
        "Disease-modifying drugs",
        "Deformities of hand, foot and cervical spine",
        "Surgical priorities",
        "Perioperative biologics"
      ],
      "q": "rheumatoid arthritis orthopaedic management"
    },
    {
      "id": "spondyloarthropathy",
      "subject": "adult-joints",
      "year": 3,
      "title": "Ankylosing spondylitis and seronegative arthropathies",
      "cover": [
        "Modified New York criteria",
        "HLA-B27",
        "Spinal fractures in AS",
        "THA in AS",
        "Reactive and psoriatic arthritis"
      ],
      "q": "ankylosing spondylitis seronegative spondyloarthropathy"
    },
    {
      "id": "crystal-neuropathic",
      "subject": "adult-joints",
      "year": 3,
      "title": "Gout, pseudogout and neuropathic joints",
      "cover": [
        "Urate and CPPD crystals",
        "Acute gout management",
        "Charcot stages",
        "Syringomyelia and tabes"
      ],
      "q": "gout pseudogout crystal arthropathy Charcot joint"
    },
    {
      "id": "synovial-disorders",
      "subject": "adult-joints",
      "year": 2,
      "title": "Synovial disorders: PVNS, chondromatosis, loose bodies and Baker cyst",
      "cover": [
        "Pigmented villonodular synovitis",
        "Synovial chondromatosis",
        "Loose bodies",
        "Popliteal (Baker) cyst"
      ],
      "q": "pigmented villonodular synovitis synovial chondromatosis"
    },
    {
      "id": "rare-bone-disorders",
      "subject": "adult-joints",
      "year": 3,
      "title": "Rare disorders: Gorham disease, melorheostosis and ochronosis",
      "cover": [
        "Gorham vanishing bone disease",
        "Melorheostosis (candle bone disease)",
        "Ochronosis"
      ],
      "q": "Gorham disease melorheostosis ochronosis"
    },
    {
      "id": "osteotomy-arthrodesis",
      "subject": "adult-joints",
      "year": 3,
      "title": "Osteotomies and arthrodesis around joints",
      "cover": [
        "HTO principles",
        "Pelvic and hip osteotomies",
        "Arthrodesis positions",
        "Indications for fusion"
      ],
      "q": "osteotomy arthrodesis high tibial osteotomy"
    },
    {
      "id": "hip-preservation",
      "subject": "adult-joints",
      "year": 3,
      "title": "Femoroacetabular impingement and hip pathology",
      "cover": [
        "Cam and pincer morphology",
        "Hip arthroscopy",
        "Snapping hip types",
        "Protrusio acetabuli",
        "Transient osteoporosis",
        "Pelvic osteotomies"
      ],
      "q": "femoroacetabular impingement snapping hip protrusio"
    },
    {
      "id": "revision-arthroplasty",
      "subject": "adult-joints",
      "year": 3,
      "title": "Loosening, bone loss and revision after joint replacement",
      "cover": [
        "Paprosky and AORI classifications",
        "Cups and cages",
        "Revision stems",
        "Wear and osteolysis"
      ],
      "q": "revision total hip arthroplasty bone loss"
    },
    {
      "id": "unicompartmental-knee",
      "subject": "arthroplasty",
      "year": 3,
      "title": "Unicompartmental and patellofemoral replacement",
      "cover": [
        "Indications",
        "Mobile and fixed bearings",
        "Failure modes",
        "Patellofemoral replacement"
      ],
      "q": "unicompartmental knee arthroplasty"
    },
    {
      "id": "hemiarthroplasty",
      "subject": "arthroplasty",
      "year": 3,
      "title": "Hemiarthroplasty, resurfacing and dual mobility",
      "cover": [
        "Unipolar and bipolar",
        "Cemented and uncemented",
        "Resurfacing indications",
        "Dual mobility"
      ],
      "q": "hemiarthroplasty resurfacing bipolar"
    },
    {
      "id": "injections-procedures",
      "subject": "shoulder-elbow-sports",
      "year": 1,
      "title": "Joint injections and common procedures",
      "cover": [
        "Aseptic technique",
        "Landmarks",
        "Steroid risks"
      ],
      "q": "intra-articular injection technique orthopaedics"
    },
    {
      "id": "shoulder-instability",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Shoulder instability",
      "cover": [
        "Anterior instability",
        "Bankart and Hill-Sachs",
        "Bone loss",
        "Surgical options"
      ],
      "q": "shoulder instability dislocation"
    },
    {
      "id": "rotator-cuff",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Rotator cuff and impingement",
      "cover": [
        "Cuff tears",
        "Subacromial impingement",
        "Cuff repair options",
        "Tendinopathy"
      ],
      "q": "rotator cuff impingement frozen shoulder"
    },
    {
      "id": "frozen-shoulder",
      "subject": "shoulder-elbow-sports",
      "year": 1,
      "title": "Frozen shoulder (periarthritis)",
      "cover": [
        "Stages",
        "Associations",
        "Non-operative treatment",
        "Manipulation and capsular release"
      ],
      "q": "frozen shoulder adhesive capsulitis"
    },
    {
      "id": "biceps-labrum",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Biceps and labral pathology",
      "cover": [
        "SLAP classification",
        "Biceps tendinopathy",
        "Tenodesis vs tenotomy"
      ],
      "q": "biceps labral complex SLAP"
    },
    {
      "id": "shoulder-arthritis",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Shoulder arthritis and arthroplasty",
      "cover": [
        "Glenoid morphology",
        "Reverse arthroplasty",
        "Cuff arthropathy"
      ],
      "q": "shoulder arthroplasty arthritis"
    },
    {
      "id": "elbow-conditions",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Elbow conditions and arthroplasty",
      "cover": [
        "Lateral epicondylitis",
        "Stiff elbow",
        "Total elbow replacement"
      ],
      "q": "elbow arthroplasty tennis elbow"
    },
    {
      "id": "cruciate-ligaments",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "ACL and PCL injuries",
      "cover": [
        "Mechanism and tests",
        "Graft choices",
        "Associated injuries",
        "Rehabilitation"
      ],
      "q": "ACL injury reconstruction"
    },
    {
      "id": "meniscus-knee",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Meniscus and knee injuries",
      "cover": [
        "Meniscal tears and repair",
        "Collateral ligaments",
        "Multiligament injury"
      ],
      "q": "meniscus injury knee"
    },
    {
      "id": "tendo-achilles",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Achilles and tendon ruptures",
      "cover": [
        "Diagnosis",
        "Operative vs nonoperative",
        "Complications"
      ],
      "q": "achilles tendon rupture"
    },
    {
      "id": "patellar-instability",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Patellar instability and patellofemoral pain",
      "cover": [
        "Risk factors",
        "MPFL reconstruction",
        "Tibial tubercle osteotomy",
        "Chondromalacia patellae"
      ],
      "q": "patellar dislocation instability MPFL"
    },
    {
      "id": "cartilage-ocd",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Cartilage injury and osteochondral lesions",
      "cover": [
        "Outerbridge grading",
        "Microfracture",
        "OATS and ACI",
        "Stability of OCD lesions"
      ],
      "q": "osteochondral lesion cartilage repair microfracture"
    },
    {
      "id": "epicondylitis",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Tennis elbow, golfer elbow and elbow overuse",
      "cover": [
        "Pathology (angiofibroblastic hyperplasia)",
        "Treatment options",
        "Medial epicondylitis",
        "Posterior interosseous nerve entrapment"
      ],
      "q": "lateral epicondylitis tennis elbow"
    },
    {
      "id": "collateral-plc",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Collateral ligament and posterolateral corner injuries",
      "cover": [
        "Valgus and varus stress tests",
        "MCL healing",
        "PLC injuries",
        "Dial test"
      ],
      "q": "medial collateral ligament posterolateral corner knee"
    },
    {
      "id": "tendinopathy-muscle",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Muscle injuries, tendinopathy and tendon ruptures",
      "cover": [
        "Grades of muscle injury",
        "Tendinopathy treatment",
        "Quadriceps and hamstring injuries",
        "PRP evidence"
      ],
      "q": "muscle tendon injuries tendinopathy sports"
    },
    {
      "id": "scapula-slap",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "SLAP lesions, scapular winging and shoulder disorders",
      "cover": [
        "SLAP types",
        "Causes of scapular winging",
        "Suprascapular nerve",
        "Snapping scapula"
      ],
      "q": "SLAP lesion scapular winging"
    },
    {
      "id": "sports-examination",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Examination of the knee, shoulder and elbow",
      "cover": [
        "Knee ligament tests",
        "Meniscal tests",
        "Shoulder instability and cuff tests",
        "Elbow tests"
      ],
      "q": "knee shoulder clinical examination tests"
    },
    {
      "id": "sports-rehab",
      "subject": "shoulder-elbow-sports",
      "year": 3,
      "title": "Rehabilitation after ligament and tendon surgery",
      "cover": [
        "Phases of rehabilitation",
        "Return-to-sport criteria",
        "Graft healing and ligamentisation"
      ],
      "q": "rehabilitation after ACL reconstruction"
    },
    {
      "id": "spine-anatomy",
      "subject": "spine",
      "year": 1,
      "title": "Spine anatomy, biomechanics and examination",
      "cover": [
        "Vertebral anatomy",
        "Spinal cord tracts and levels",
        "Dermatomes and myotomes",
        "Stability concepts"
      ],
      "q": "spine anatomy biomechanics examination"
    },
    {
      "id": "low-back-pain",
      "subject": "spine",
      "year": 2,
      "title": "Low back pain, disc prolapse and sciatica",
      "cover": [
        "Red flag screen",
        "Straight leg raise and nerve root signs",
        "Conservative treatment",
        "Indications for discectomy"
      ],
      "q": "low back pain disc prolapse sciatica"
    },
    {
      "id": "cervical-spine",
      "subject": "spine",
      "year": 3,
      "title": "Cervical spine injuries and instability",
      "cover": [
        "Atlas and axis fractures",
        "Subaxial injuries",
        "Instability criteria",
        "Imaging"
      ],
      "q": "cervical spine injury"
    },
    {
      "id": "thoracolumbar-fractures",
      "subject": "spine",
      "year": 3,
      "title": "Thoracolumbar and osteoporotic spine fractures",
      "cover": [
        "AO spine classification",
        "Neurology",
        "Surgical indications",
        "Vertebral augmentation"
      ],
      "q": "thoracolumbar fracture classification"
    },
    {
      "id": "lumbar-degenerative",
      "subject": "spine",
      "year": 3,
      "title": "Disc prolapse, stenosis and spondylolisthesis",
      "cover": [
        "Disc degeneration stages",
        "Radiculopathy vs claudication",
        "Cauda equina",
        "Surgical options"
      ],
      "q": "lumbar disc prolapse stenosis",
      "note": "cauda-equina"
    },
    {
      "id": "spine-tb",
      "subject": "spine",
      "year": 3,
      "title": "Spinal tuberculosis",
      "cover": [
        "Pathology",
        "Kyphosis progression",
        "Medical vs surgical treatment",
        "Neurological deficit"
      ],
      "q": "Pott spine tuberculosis"
    },
    {
      "id": "spinal-deformity",
      "subject": "spine",
      "year": 3,
      "title": "Scoliosis and kyphosis",
      "cover": [
        "Types of scoliosis",
        "Cobb angle",
        "Bracing",
        "Surgery"
      ],
      "q": "scoliosis kyphosis"
    },
    {
      "id": "spinal-cord-injury",
      "subject": "spine",
      "year": 3,
      "title": "Spinal cord injury",
      "cover": [
        "ASIA grading",
        "Incomplete syndromes",
        "Steroids",
        "Rehabilitation"
      ],
      "q": "spinal cord injury"
    },
    {
      "id": "spondylolisthesis",
      "subject": "spine",
      "year": 3,
      "title": "Spondylolysis and spondylolisthesis",
      "cover": [
        "Meyerding and Wiltse classifications",
        "Isthmic and degenerative types",
        "Treatment algorithm",
        "High-grade slips"
      ],
      "q": "spondylolysis spondylolisthesis Meyerding"
    },
    {
      "id": "cervical-myelopathy",
      "subject": "spine",
      "year": 3,
      "title": "Cervical spondylosis, myelopathy and radiculopathy",
      "cover": [
        "Clinical signs (Hoffmann)",
        "Imaging",
        "Anterior or posterior surgery",
        "OPLL"
      ],
      "q": "cervical spondylotic myelopathy"
    },
    {
      "id": "kyphosis-congenital",
      "subject": "spine",
      "year": 3,
      "title": "Kyphosis, Scheuermann and congenital spine deformity",
      "cover": [
        "Sorensen criteria",
        "Congenital vertebral anomalies",
        "Bracing",
        "Indications for surgery"
      ],
      "q": "Scheuermann kyphosis congenital scoliosis"
    },
    {
      "id": "spine-infection-tumour",
      "subject": "spine",
      "year": 3,
      "title": "Spondylodiscitis and spinal tumours",
      "cover": [
        "Spinal infection work-up",
        "Tumour compartments",
        "Tokuhashi and SINS scores",
        "Metastatic cord compression"
      ],
      "q": "spinal tumour metastasis spondylodiscitis"
    },
    {
      "id": "spine-instrumentation",
      "subject": "spine",
      "year": 3,
      "title": "Spinal instrumentation and fusion principles",
      "cover": [
        "Screw trajectories",
        "Interbody cages",
        "Bone graft for fusion",
        "Complications of instrumentation"
      ],
      "q": "spinal instrumentation pedicle screw fusion"
    },
    {
      "id": "paraplegia-care",
      "subject": "spine",
      "year": 3,
      "title": "Paraplegia care and bladder rehabilitation",
      "cover": [
        "Pressure sore prevention",
        "Bladder management",
        "Autonomic dysreflexia",
        "Rehabilitation goals"
      ],
      "q": "paraplegia care pressure sores bladder"
    },
    {
      "id": "craniovertebral",
      "subject": "spine",
      "year": 3,
      "title": "Craniovertebral junction and atlantoaxial instability",
      "cover": [
        "Embryology",
        "Instability in RA and Down syndrome",
        "Basilar invagination",
        "Occipitocervical fusion"
      ],
      "q": "atlantoaxial instability craniovertebral junction"
    },
    {
      "id": "hand-infections",
      "subject": "hand-nerve",
      "year": 2,
      "title": "Hand infections",
      "cover": [
        "Kanavel signs",
        "Felon and paronychia",
        "Deep space infections",
        "Bite wounds"
      ],
      "q": "hand infections felon flexor tenosynovitis"
    },
    {
      "id": "dequervain-trigger",
      "subject": "hand-nerve",
      "year": 2,
      "title": "De Quervain disease and trigger finger",
      "cover": [
        "Finkelstein test",
        "First dorsal compartment",
        "Trigger finger grading",
        "Injection or release"
      ],
      "q": "De Quervain trigger finger"
    },
    {
      "id": "extensor-tendon",
      "subject": "hand-nerve",
      "year": 2,
      "title": "Extensor tendon injuries, boutonniere and swan neck",
      "cover": [
        "Zones of extensor injury",
        "Central slip injury",
        "Repair and splinting"
      ],
      "q": "extensor tendon injury boutonniere"
    },
    {
      "id": "brachial-plexus",
      "subject": "hand-nerve",
      "year": 3,
      "title": "Brachial plexus and thoracic outlet",
      "cover": [
        "Plexus anatomy",
        "Erb and Klumpke",
        "Nerve transfers",
        "TOS"
      ],
      "q": "brachial plexus injury thoracic outlet"
    },
    {
      "id": "nerve-compression",
      "subject": "hand-nerve",
      "year": 3,
      "title": "Nerve compression syndromes",
      "cover": [
        "Carpal tunnel",
        "Cubital tunnel",
        "Radial tunnel",
        "Electrodiagnosis",
        "Meralgia paraesthetica",
        "Wasting of small muscles of the hand"
      ],
      "q": "carpal tunnel nerve entrapment"
    },
    {
      "id": "hand-conditions",
      "subject": "hand-nerve",
      "year": 3,
      "title": "Dupuytren, trigger finger and tendon conditions",
      "cover": [
        "Dupuytren contracture",
        "Trigger finger",
        "De Quervain"
      ],
      "q": "dupuytren trigger finger de quervain"
    },
    {
      "id": "tendon-transfers",
      "subject": "hand-nerve",
      "year": 3,
      "title": "Tendon transfers and nerve repair",
      "cover": [
        "Principles of transfer",
        "Radial palsy transfers",
        "Median and ulnar palsy",
        "Nerve grafting"
      ],
      "q": "tendon transfers radial ulnar median palsy"
    },
    {
      "id": "dupuytren",
      "subject": "hand-nerve",
      "year": 3,
      "title": "Dupuytren disease",
      "cover": [
        "Pathology",
        "Cords and bands",
        "Tubiana staging",
        "Treatment options",
        "Recurrence"
      ],
      "q": "Dupuytren contracture"
    },
    {
      "id": "hand-tumours",
      "subject": "hand-nerve",
      "year": 3,
      "title": "Hand tumours and ganglions",
      "cover": [
        "Ganglion types",
        "Enchondroma",
        "Giant cell tumour of tendon sheath",
        "Glomus tumour"
      ],
      "q": "hand tumour ganglion"
    },
    {
      "id": "microsurgery",
      "subject": "hand-nerve",
      "year": 3,
      "title": "Microsurgery, replantation and fingertip injuries",
      "cover": [
        "Indications for replantation",
        "Sequence of repair",
        "Fingertip injuries and flaps",
        "Free tissue transfer"
      ],
      "q": "replantation microsurgery fingertip injuries"
    },
    {
      "id": "volkmann",
      "subject": "hand-nerve",
      "year": 3,
      "title": "Volkmann ischaemic contracture",
      "cover": [
        "Tsuge classification",
        "Pathology",
        "Treatment by grade"
      ],
      "q": "Volkmann ischaemic contracture"
    },
    {
      "id": "rheumatoid-hand-thumb",
      "subject": "hand-nerve",
      "year": 3,
      "title": "Rheumatoid hand and thumb arthritis",
      "cover": [
        "Swan-neck and boutonniere deformities",
        "Extensor tendon ruptures",
        "Thumb CMC arthritis",
        "Surgical options"
      ],
      "q": "rheumatoid hand thumb carpometacarpal arthritis"
    },
    {
      "id": "heel-pain",
      "subject": "foot-ankle",
      "year": 2,
      "title": "Heel pain, plantar fasciitis and tarsal tunnel",
      "cover": [
        "Plantar fasciitis",
        "Tarsal tunnel syndrome",
        "Morton neuroma",
        "Insertional Achilles pain"
      ],
      "q": "plantar fasciitis tarsal tunnel Morton neuroma"
    },
    {
      "id": "foot-minor",
      "subject": "foot-ankle",
      "year": 2,
      "title": "Ingrown toenail, corns and minor foot procedures",
      "cover": [
        "Wedge resection and Zadek procedure",
        "Corns and calluses",
        "Digital nerve block",
        "Foot care in diabetics"
      ],
      "q": "ingrown toenail wedge resection"
    },
    {
      "id": "hallux-valgus",
      "subject": "foot-ankle",
      "year": 3,
      "title": "Hallux valgus and forefoot deformities",
      "cover": [
        "Pathology and radiographic angles",
        "Scarf, chevron and Lapidus",
        "Hallux rigidus",
        "Lesser toe deformities"
      ],
      "q": "hallux valgus bunion surgery"
    },
    {
      "id": "planus-cavus",
      "subject": "foot-ankle",
      "year": 3,
      "title": "Adult flatfoot, pes cavus and tendon dysfunction",
      "cover": [
        "Johnson and Strom classification",
        "Causes of cavus (Charcot-Marie-Tooth)",
        "Coleman block test",
        "Tendon transfers"
      ],
      "q": "pes cavus adult flatfoot tibialis posterior"
    },
    {
      "id": "ankle-arthritis",
      "subject": "foot-ankle",
      "year": 3,
      "title": "Ankle arthritis, arthrodesis and replacement",
      "cover": [
        "Causes",
        "Arthrodesis position",
        "Ankle replacement",
        "Distraction arthroplasty"
      ],
      "q": "ankle arthritis arthrodesis replacement"
    },
    {
      "id": "foot-drop",
      "subject": "foot-ankle",
      "year": 3,
      "title": "Sciatic and peroneal nerve injury and foot drop",
      "cover": [
        "Causes of foot drop",
        "Peroneal nerve anatomy",
        "Tendon transfers for foot drop",
        "Ankle-foot orthosis"
      ],
      "q": "foot drop peroneal nerve injury"
    },
    {
      "id": "osteochondral-talus",
      "subject": "foot-ankle",
      "year": 3,
      "title": "Osteochondral lesion of the talus and ankle arthroscopy",
      "cover": [
        "Berndt-Hepple classification",
        "Microfracture",
        "Ankle arthroscopy portals",
        "Impingement syndromes"
      ],
      "q": "osteochondral lesion talus ankle arthroscopy"
    },
    {
      "id": "septic-arthritis",
      "subject": "infection",
      "year": 2,
      "title": "Septic arthritis",
      "cover": [
        "Hip in children",
        "Kocher criteria",
        "Washout",
        "Organisms"
      ],
      "q": "septic arthritis orthopaedics",
      "note": "septic-arthritis-hip"
    },
    {
      "id": "osteomyelitis",
      "subject": "infection",
      "year": 2,
      "title": "Osteomyelitis",
      "cover": [
        "Acute haematogenous",
        "Chronic osteomyelitis",
        "Cierny-Mader",
        "Sequestrum and involucrum",
        "Brodie abscess and CRMO"
      ],
      "q": "osteomyelitis orthopaedics"
    },
    {
      "id": "bone-joint-tb",
      "subject": "infection",
      "year": 2,
      "title": "Bone and joint tuberculosis",
      "cover": [
        "Pathology",
        "Joint stages",
        "Treatment"
      ],
      "q": "tuberculosis bone joint orthopaedics"
    },
    {
      "id": "tb-hip-knee",
      "subject": "infection",
      "year": 2,
      "title": "Tuberculosis of the hip and knee",
      "cover": [
        "Stages of TB hip",
        "Triple displacement of the knee",
        "Traction and drug therapy",
        "Arthrodesis and replacement"
      ],
      "q": "tuberculosis hip knee stages"
    },
    {
      "id": "necrotising-infections",
      "subject": "infection",
      "year": 2,
      "title": "Necrotising fasciitis, gas gangrene and tetanus",
      "cover": [
        "LRINEC score",
        "Clostridial myonecrosis",
        "Debridement and antibiotics",
        "Tetanus prophylaxis"
      ],
      "q": "necrotising fasciitis gas gangrene tetanus"
    },
    {
      "id": "rickets-endemic",
      "subject": "infection",
      "year": 2,
      "title": "Rickets, renal bone disease, fluorosis and rare metabolic disorders",
      "cover": [
        "Vitamin D resistant rickets",
        "Skeletal fluorosis",
        "Scurvy features",
        "Hyperparathyroidism",
        "Osteopetrosis"
      ],
      "q": "rickets fluorosis scurvy renal osteodystrophy"
    },
    {
      "id": "diabetic-foot",
      "subject": "infection",
      "year": 3,
      "title": "Diabetic foot and Charcot",
      "cover": [
        "Wagner grading",
        "Charcot stages",
        "Offloading"
      ],
      "q": "diabetic foot charcot"
    },
    {
      "id": "uncommon-infections",
      "subject": "infection",
      "year": 3,
      "title": "Brucella, salmonella, fungal and syphilitic bone disease",
      "cover": [
        "Brucellosis of the spine",
        "Sickle cell osteomyelitis",
        "Mycetoma and fungal infection",
        "Syphilitic bone lesions"
      ],
      "q": "brucella salmonella fungal syphilis bone"
    },
    {
      "id": "leprosy",
      "subject": "infection",
      "year": 3,
      "title": "Leprosy deformities and nerve involvement",
      "cover": [
        "WHO disability grades",
        "Nerve involvement",
        "Claw hand and foot drop",
        "Trophic ulcers",
        "Reconstructive surgery"
      ],
      "q": "leprosy deformities orthopaedic management"
    },
    {
      "id": "polio",
      "subject": "infection",
      "year": 3,
      "title": "Poliomyelitis and post-polio residual paralysis",
      "cover": [
        "Stages and pathology",
        "Deformities and contractures",
        "Tendon transfers",
        "Lower limb bracing",
        "Post-polio syndrome"
      ],
      "q": "poliomyelitis residual paralysis tendon transfer"
    },
    {
      "id": "bone-tumours",
      "subject": "tumour",
      "year": 3,
      "title": "Bone tumours",
      "cover": [
        "Enneking staging",
        "Benign vs malignant features",
        "Biopsy principles",
        "Limb salvage",
        "Chemotherapy and immunotherapy"
      ],
      "q": "bone tumors orthopaedic oncology",
      "note": "bone-tumours"
    },
    {
      "id": "tumour-like-lesions",
      "subject": "tumour",
      "year": 3,
      "title": "Bone cysts, fibrous dysplasia and metastatic bone disease",
      "cover": [
        "Fibrous dysplasia",
        "Simple and aneurysmal bone cyst",
        "Metastasis and pathological fracture",
        "Mirels score"
      ],
      "q": "metastatic bone disease fibrous dysplasia bone cyst"
    },
    {
      "id": "tumour-staging-biopsy",
      "subject": "tumour",
      "year": 3,
      "title": "Evaluation, staging and biopsy of bone tumours",
      "cover": [
        "Clinical and radiological approach",
        "Enneking staging",
        "Biopsy principles",
        "Tract excision"
      ],
      "q": "musculoskeletal tumour staging biopsy Enneking"
    },
    {
      "id": "tumour-radiology",
      "subject": "tumour",
      "year": 3,
      "title": "Tumour radiology and differential by age and site",
      "cover": [
        "Lodwick grading",
        "Periosteal reactions",
        "Differential by age",
        "Differential by site"
      ],
      "q": "bone tumour radiology periosteal reaction"
    },
    {
      "id": "osteosarcoma-ewing",
      "subject": "tumour",
      "year": 3,
      "title": "Osteosarcoma and Ewing sarcoma",
      "cover": [
        "Presentation and radiology",
        "Chemotherapy",
        "Limb salvage",
        "Prognosis"
      ],
      "q": "osteosarcoma Ewing sarcoma"
    },
    {
      "id": "giant-cell-tumour",
      "subject": "tumour",
      "year": 3,
      "title": "Giant cell tumour and its variants",
      "cover": [
        "Campanacci grading",
        "Curettage and adjuvants",
        "Denosumab",
        "Other benign tumours"
      ],
      "q": "giant cell tumour of bone"
    },
    {
      "id": "benign-bone-tumours",
      "subject": "tumour",
      "year": 2,
      "title": "Osteoid osteoma, osteoblastoma and other benign bone tumours",
      "cover": [
        "Osteoid osteoma",
        "Osteoblastoma",
        "Chondroblastoma and chondromyxoid fibroma",
        "Radiofrequency ablation"
      ],
      "q": "osteoid osteoma osteoblastoma"
    },
    {
      "id": "cartilage-tumours",
      "subject": "tumour",
      "year": 3,
      "title": "Cartilage tumours and chondrosarcoma",
      "cover": [
        "Enchondroma and low-grade chondrosarcoma",
        "Osteochondroma and malignant change",
        "Grading",
        "Treatment"
      ],
      "q": "chondrosarcoma enchondroma osteochondroma"
    },
    {
      "id": "soft-tissue-sarcoma",
      "subject": "tumour",
      "year": 3,
      "title": "Soft tissue sarcoma",
      "cover": [
        "Whoops procedure",
        "Common types",
        "Imaging",
        "Margins and radiotherapy"
      ],
      "q": "soft tissue sarcoma orthopaedics"
    },
    {
      "id": "limb-salvage",
      "subject": "tumour",
      "year": 3,
      "title": "Limb salvage and tumour reconstruction",
      "cover": [
        "Reconstruction options",
        "Biological or endoprosthetic",
        "Complications",
        "Rotationplasty"
      ],
      "q": "limb salvage tumour reconstruction endoprosthesis"
    },
    {
      "id": "myeloma-marrow",
      "subject": "tumour",
      "year": 3,
      "title": "Myeloma, lymphoma and marrow tumours",
      "cover": [
        "Myeloma work-up",
        "Solitary plasmacytoma",
        "Lymphoma of bone",
        "Eosinophilic granuloma"
      ],
      "q": "multiple myeloma bone lymphoma"
    },
    {
      "id": "orthoses-prosthetics",
      "subject": "rehab",
      "year": 2,
      "title": "Orthoses and prostheses",
      "cover": [
        "Types of orthoses (AFO, KAFO, HKAFO)",
        "Spinal braces",
        "Prosthetic components",
        "Low-cost Indian prosthetic options"
      ],
      "q": "orthoses prosthesis orthopaedics"
    },
    {
      "id": "amputations",
      "subject": "rehab",
      "year": 2,
      "title": "Amputations and stump care",
      "cover": [
        "Levels and flaps",
        "Syme, below-knee, above-knee and Gritti-Stokes",
        "Stump problems",
        "Phantom pain",
        "Pre-prosthetic care",
        "Krukenberg procedure"
      ],
      "q": "lower limb amputation levels stump"
    },
    {
      "id": "rehab-principles",
      "subject": "rehab",
      "year": 2,
      "title": "Rehabilitation, physiotherapy modalities and gait aids",
      "cover": [
        "Gait aids and fitting",
        "Strengthening and range of motion",
        "Weight-bearing progression",
        "Occupational therapy",
        "Short wave diathermy and hydrotherapy"
      ],
      "q": "orthopaedic rehabilitation principles walking aids"
    },
    {
      "id": "disability-evaluation",
      "subject": "rehab",
      "year": 3,
      "title": "Disability evaluation and certification",
      "cover": [
        "RPwD Act",
        "Impairment assessment",
        "Certification procedure",
        "Rehabilitation schemes"
      ],
      "q": "disability evaluation certification India"
    },
    {
      "id": "biostatistics",
      "subject": "research-ethics",
      "year": 1,
      "title": "Biostatistics and evidence-based orthopaedics",
      "cover": [
        "Types of data and tests",
        "Sensitivity, specificity and predictive values",
        "p value, confidence interval and power",
        "Study designs and levels of evidence",
        "Bias and confounding"
      ],
      "q": "biostatistics orthopaedics evidence based medicine"
    },
    {
      "id": "ethics-medicolegal",
      "subject": "research-ethics",
      "year": 1,
      "title": "Ethics, consent and medico-legal aspects",
      "cover": [
        "Informed consent",
        "Negligence and the Consumer Protection Act",
        "Documentation and records",
        "Confidentiality",
        "Research ethics committees"
      ],
      "q": "medicolegal consent orthopaedics"
    },
    {
      "id": "thesis-research",
      "subject": "research-ethics",
      "year": 1,
      "title": "Thesis, research methodology and publication",
      "cover": [
        "Choosing a topic and writing the protocol",
        "Sample size and randomisation",
        "Data collection and analysis",
        "Writing and publishing"
      ],
      "q": "thesis research methodology residents"
    },
    {
      "id": "outcome-scores",
      "subject": "research-ethics",
      "year": 2,
      "title": "Outcome measures and scoring systems",
      "cover": [
        "Harris, Oxford and Knee Society scores",
        "DASH and Constant score",
        "Patient-reported outcome measures",
        "ISS, GCS, ASIA and MESS scores"
      ],
      "q": "orthopaedic outcome scores"
    },
    {
      "id": "examination-skills",
      "subject": "clinical-exam",
      "year": 1,
      "title": "Clinical examination by region",
      "cover": [
        "Look feel move",
        "Special tests",
        "Hip, knee, shoulder and spine tests",
        "Neurological examination"
      ],
      "q": "clinical examination orthopaedics"
    },
    {
      "id": "spotters",
      "subject": "clinical-exam",
      "year": 2,
      "title": "Instruments, implants and spotters",
      "cover": [
        "Common instruments",
        "Implants and their uses",
        "Specimens and radiographs",
        "Classic signs"
      ],
      "q": "orthopaedic instruments implants spotters"
    },
    {
      "id": "osce-viva",
      "subject": "clinical-exam",
      "year": 3,
      "title": "OSCE, viva and past papers",
      "cover": [
        "Instruments and implants",
        "X-ray spotters",
        "Case discussion",
        "Answer writing"
      ],
      "q": "orthopaedics OSCE viva DNB"
    },
    {
      "id": "exam-cases",
      "subject": "clinical-exam",
      "year": 3,
      "title": "Long case and short case approach",
      "cover": [
        "Structure of a long case",
        "Common short cases",
        "Presenting radiographs",
        "Viva technique"
      ],
      "q": "orthopaedic long case short case"
    },
    {
      "id": "px-instruments",
      "subject": "practical",
      "year": 1,
      "title": "Instruments: identify and explain",
      "cover": [
        "Bone holding and reduction",
        "Cutting and retractors",
        "Fixation set",
        "How to answer a spotter"
      ],
      "q": "orthopaedic instruments spotters identification"
    },
    {
      "id": "px-implants",
      "subject": "practical",
      "year": 1,
      "title": "Implants: plates, screws, nails, wires and prostheses",
      "cover": [
        "Plates and screws",
        "Nails and wires",
        "Prostheses",
        "Material and complications"
      ],
      "q": "orthopaedic implants plates screws nails spotters"
    },
    {
      "id": "px-radiographs",
      "subject": "practical",
      "year": 2,
      "title": "Radiograph spotters: how to present a film",
      "cover": [
        "How to present a film",
        "Metabolic and tumour signs",
        "Joint and paediatric signs",
        "Next step"
      ],
      "q": "orthopaedic radiograph spotters classic signs"
    },
    {
      "id": "px-measurements",
      "subject": "practical",
      "year": 2,
      "title": "Angles and measurements on radiographs",
      "cover": [
        "Cobb angle",
        "Hip and infant hip lines",
        "Calcaneus and wrist",
        "Elbow in children"
      ],
      "q": "orthopaedic radiograph angles measurements Cobb Bohler"
    },
    {
      "id": "px-specimens",
      "subject": "practical",
      "year": 2,
      "title": "Gross specimens and histology slides",
      "cover": [
        "Bone tumour specimens",
        "Histology features",
        "Infection specimens",
        "Describe then diagnose"
      ],
      "q": "bone tumour specimen histology slides orthopaedics"
    },
    {
      "id": "px-splints-traction",
      "subject": "practical",
      "year": 1,
      "title": "Splints, casts and traction",
      "cover": [
        "Thomas splint",
        "Skin and skeletal traction",
        "Pin direction",
        "Casts and complications"
      ],
      "q": "Thomas splint traction orthopaedics skin skeletal traction cast"
    },
    {
      "id": "px-signs-tests",
      "subject": "practical",
      "year": 2,
      "title": "Classic signs and eponymous tests",
      "cover": [
        "Hip signs",
        "Hand signs",
        "Foot signs",
        "Stating a test"
      ],
      "q": "orthopaedic eponymous tests clinical signs"
    },
    {
      "id": "px-exam-shoulder-elbow",
      "subject": "practical",
      "year": 2,
      "title": "Shoulder and elbow examination",
      "cover": [
        "Look, feel, move",
        "Cuff and instability tests",
        "Elbow",
        "Neurovascular check"
      ],
      "q": "shoulder examination routine orthopaedics"
    },
    {
      "id": "px-exam-hand-wrist",
      "subject": "practical",
      "year": 2,
      "title": "Hand and wrist examination",
      "cover": [
        "Inspection",
        "Tendon testing",
        "Nerve signs",
        "Vascular tests"
      ],
      "q": "hand wrist examination routine orthopaedics"
    },
    {
      "id": "px-exam-spine",
      "subject": "practical",
      "year": 2,
      "title": "Spine examination",
      "cover": [
        "Posture and movement",
        "Schober and chest expansion",
        "Neurology",
        "Red flags"
      ],
      "q": "spine examination routine orthopaedics"
    },
    {
      "id": "px-exam-hip",
      "subject": "practical",
      "year": 2,
      "title": "Hip examination",
      "cover": [
        "True and apparent length",
        "Thomas and Trendelenburg",
        "Range of movement",
        "Referred pain"
      ],
      "q": "hip examination routine orthopaedics Thomas Trendelenburg"
    },
    {
      "id": "px-exam-knee",
      "subject": "practical",
      "year": 2,
      "title": "Knee examination",
      "cover": [
        "Effusion",
        "Ligament tests",
        "Meniscal tests",
        "Patellar tracking"
      ],
      "q": "knee examination routine orthopaedics ligaments meniscus"
    },
    {
      "id": "px-exam-foot-ankle",
      "subject": "practical",
      "year": 2,
      "title": "Foot and ankle examination",
      "cover": [
        "Arch and heel",
        "Achilles tests",
        "Ankle ligaments",
        "Diabetic foot"
      ],
      "q": "foot ankle examination routine orthopaedics"
    },
    {
      "id": "px-neuro-exam",
      "subject": "practical",
      "year": 2,
      "title": "Limb neurological examination",
      "cover": [
        "Power and reflexes",
        "Roots",
        "Peripheral nerves",
        "UMN and LMN signs"
      ],
      "q": "neurological examination limb dermatomes myotomes reflexes orthopaedics"
    },
    {
      "id": "px-procedures",
      "subject": "practical",
      "year": 2,
      "title": "Procedure stations: aspiration, casting and injections",
      "cover": [
        "Consent and asepsis",
        "Aspiration and injection",
        "Plaster",
        "Tourniquet"
      ],
      "q": "orthopaedic OSCE procedure station aspiration plaster injection tourniquet"
    },
    {
      "id": "px-communication",
      "subject": "practical",
      "year": 2,
      "title": "Communication and ethics stations",
      "cover": [
        "Breaking bad news",
        "Consent",
        "Handover",
        "Difficult relatives"
      ],
      "q": "orthopaedic OSCE communication breaking bad news consent handover"
    },
    {
      "id": "px-common-cases",
      "subject": "practical",
      "year": 3,
      "title": "Common exam cases: what to look for",
      "cover": [
        "Clubfoot",
        "Volkmann contracture",
        "Osteomyelitis",
        "Leprosy and polio"
      ],
      "q": "orthopaedic long case short case clubfoot Volkmann polio nonunion"
    },
    {
      "id": "residency-skills",
      "subject": "residency",
      "year": 1,
      "title": "Bandages, wounds and theatre basics",
      "cover": [
        "Bandaging",
        "Pressure ulcer care",
        "Scrubbing",
        "Habits of good residents"
      ],
      "q": "orthopaedic resident basics bandage wound care"
    },
    {
      "id": "exam-strategy",
      "subject": "residency",
      "year": 1,
      "title": "Exam strategy: thesis, logbook and theory papers",
      "cover": [
        "Paper pattern",
        "Short-note writing",
        "Logbook and thesis",
        "Time plan"
      ],
      "q": "DNB orthopaedics exam strategy"
    }
  ]
  const api = { subjects, topics }
  if (typeof module !== 'undefined') module.exports = api
  else window.Syllabus = api
})()
