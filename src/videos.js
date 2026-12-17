// Free public videos from reputable orthopaedic channels, filed under syllabus topics.
// Each ID was checked to exist, to belong to the named channel and to allow embedding. Videos play in YouTube's own player.
;(function () {
  const channels = {
    "AO Trauma Egypt": "https://www.youtube.com/@aotraumaegypt",
    "AO Trauma North America": "https://www.youtube.com/@AOTraumaNorthAmerica",
    "Cambridge Orthopaedics": "https://www.youtube.com/@cambridgeorthopaedics1022",
    "Conceptual Orthopedics": "https://www.youtube.com/channel/UCWrKpl3L6uGT6gDwzihdCaw",
    "Dr. Vinay Kumar Singh": "https://www.youtube.com/@DrVinayKumarSingh",
    "JBJSmedia": "https://www.youtube.com/@JBJSmedia",
    "JOMI - Journal of Medical Insight": "https://www.youtube.com/@jomi",
    "Nabil Ebraheim": "https://www.youtube.com/channel/UCOHfqHMhHvfQCYJDXfpSAiw",
    "ORTHOfilms": "https://www.youtube.com/@ORTHOfilms",
    "Ortho TV : Orthopaedic Video Channel": "https://www.youtube.com/@orthoTV",
    "OrthoClips": "https://www.youtube.com/channel/UCGKnwUkTQRPXSx6jVvrPtGw",
    "Orthobullets": "https://www.youtube.com/channel/UCMZSlD9OhkFG2t25oM14FvQ",
    "Orthopaedic Academy": "https://www.youtube.com/channel/UCpKGX6esbmV364XDaTQGckQ",
    "Orthopaedic Principles": "https://www.youtube.com/@OrthopaedicPrinciples",
    "Orthopaedic Surgical Videos": "https://www.youtube.com/@orthopaedicsurgicalvideos9653",
    "Orthopaedics & Trauma in Youtube": "https://www.youtube.com/@kgokkus0707",
    "OrthopaedicsPG": "https://www.youtube.com/@OrthopaedicsPG",
    "The Young Orthopod": "https://www.youtube.com/channel/UCAIelr1RR0R6vfUgo0JVaXw"
  }
  // [id, topic, speaker or channel, title, minutes, channel, kind: c = concept lecture, s = surgical technique]
  const rows = [
 [
  "F-299nmxeBg",
  "bone-biology",
  "Orthopaedic Academy",
  "Bone Structure & Metabolism | Haversian System | Bone Cells and Matrix",
  36,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "ktWiW6yssbU",
  "fracture-healing",
  "The Young Orthopod",
  "Fracture Healing | ANIMATION | BASICS | The Young Orthopod",
  7,
  "The Young Orthopod",
  "c"
 ],
 [
  "8iIRM5_SuG0",
  "fracture-healing",
  "OrthoClips",
  "Fracture healing and repair pt 1 - basic science",
  18,
  "OrthoClips",
  "c"
 ],
 [
  "qy5-EL456ZE",
  "fracture-healing",
  "Orthopaedic Academy",
  "Fracture Healing and Non-Union | Enchondral Vs Intramembranous | Growth Factors",
  33,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "Ovbqx5Uwmic",
  "fracture-healing",
  "Nabil Ebraheim",
  "Fracture Healing",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "jEBU7TvVE1Q",
  "articular-cartilage",
  "Ravinder Dimri",
  "Articular cartilage",
  26,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "LsMlfh89I0U",
  "articular-cartilage",
  "Orthobullets",
  "Articular Cartilage Exam Review - Felix H. Savoie III, MD",
  15,
  "Orthobullets",
  "c"
 ],
 [
  "yms5UybdDNw",
  "articular-cartilage",
  "Nabil Ebraheim",
  "Layers of Cartilage Injuries & Healing",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "AuPlkXE0KZ8",
  "biomechanics-implants",
  "Orthopaedic Academy",
  "Biomechanics of Fracture Fixation and Orthopaedic Implants",
  42,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "_c2dFPLk0TA",
  "biomechanics-implants",
  "OrthoClips",
  "Orthopaedic Implants 1",
  15,
  "OrthoClips",
  "c"
 ],
 [
  "ClBHiXf3iFU",
  "biomechanics-implants",
  "Orthopaedic Academy",
  "Biomechanics of Fracture Fixation | Intramedullary Nails and Plates & Screws",
  10,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "meSp5uXA4xw",
  "biomechanics-implants",
  "Orthopaedic Academy",
  "OrthoReview - Revision of Orthopaedic Biomechanics and Joint reaction Forces for orthopedic Exams",
  52,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "Q2S7NiLTEzc",
  "gait",
  "Apurv Mehra",
  "Basics of gait and its analysis",
  9,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "PS35CQpQguw",
  "gait",
  "Orthopaedic Academy",
  "Gait analysis | Swing and Stance phase | Foot Rockers ( Tips for the FRCS Exam)",
  61,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "GKBJKdn-rus",
  "gait",
  "Orthobullets",
  "Using Gait Analysis: What Does Gait Analysis Add To Orthopaedic Surgery? - Shepard R. Hurwitz, MD",
  12,
  "Orthobullets",
  "c"
 ],
 [
  "ALMZu-hLneY",
  "nerve-injury",
  "Ravinder Dimri",
  "Nerve anatomy and injury",
  8,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "tXB9LeFDoos",
  "nerve-injury",
  "Ravinder Dimri",
  "NCV and EMG",
  7,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "yoV7lvnwmN4",
  "nerve-injury",
  "Ravinder Dimri",
  "Electrodiagnostic tests simplified",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "pte1AQo4kTc",
  "orthopaedic-imaging",
  "Apurv Mehra",
  "X-rays in sports injury, neuromuscular disorders and paediatrics",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "MBiSi0WHbHg",
  "metabolic-bone",
  "Jitesh Manghwani",
  "Osteoporosis and spine fractures (DNB PYQs)",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "VCvagkGHzxk",
  "casts-traction",
  "The Young Orthopod",
  "All about the THOMAS SPLINT - The Young Orthopod",
  7,
  "The Young Orthopod",
  "c"
 ],
 [
  "HSicwzZrmJE",
  "casts-traction",
  "Dr. Vinay Kumar Singh",
  "Colles Fracture Reduction and Plaster Technique",
  10,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "71ip0ugbQkQ",
  "bone-grafts",
  "Conceptual Orthopedics",
  "Bone Graft and Bone substitutes | Prof. Dr. SM Tuli",
  5,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "-brD9ucQDoA",
  "bone-grafts",
  "OrthoClips",
  "Bone grafting 1 - Autografts and allografts (OTA lecture series III g12c)",
  11,
  "OrthoClips",
  "c"
 ],
 [
  "MdD1ByIT8Ew",
  "bone-grafts",
  "Conceptual Orthopedics",
  "Bone Graft by Dr Faheem Kotekar",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "HAI6aBVVkAk",
  "bone-grafts",
  "Orthopaedic Academy",
  "Orthopaedic Appliances - Part 1 | Bone Graft & Substitute | VAC Pump",
  56,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "oFEZOT3zSV0",
  "soft-tissue-biology",
  "Orthobullets",
  "Honored Professor Lecture: Biotherapies for Knee Ligament Healing - Savio Woo, PhD, DSc, DEng",
  14,
  "Orthobullets",
  "c"
 ],
 [
  "4_lUacmx23M",
  "synovial-fluid",
  "Nabil Ebraheim",
  "Joint Aspiration,Tests Ortho Surgeons Think About",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "TMBcSB5nqUw",
  "anaesthesia-tourniquet",
  "Orthopaedic Academy",
  "Orthopaedic Appliances (Part 2) - Tourniquet | Drapes | Blood Transfusion",
  65,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "M3U1HT05ZAg",
  "anaesthesia-tourniquet",
  "Conceptual Orthopedics",
  "Tourniquet Use by Dr. Faheem Kotekar",
  12,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "fWpb1tUv34A",
  "tribology-bearings",
  "Conceptual Orthopedics",
  "Tribology-THR By Dr Shekhar Agarwal the wise man of Orthopedics",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "ZD2XW8aWCsI",
  "tribology-bearings",
  "Orthopaedic Academy",
  "OrthoReview - Revision of Orthopaedic Tribology ( Friction , lubrication and Wear) for Exams",
  40,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "fXlVz6uO-uQ",
  "wound-healing-flaps",
  "Conceptual Orthopedics",
  "Skin Graft by Dr. Nandini. R",
  6,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "8e_AniUiJhA",
  "minimal-access",
  "Orthopaedic Academy",
  "Shoulder Arthroscopy: Setup | Positioning | Arthroscopic Shoulder Portal Placement",
  11,
  "Orthopaedic Academy",
  "s"
 ],
 [
  "0Tm7--Fi5Jg",
  "minimal-access",
  "Orthopaedic Principles",
  "Step by Step Approach to Shoulder Arthroscopy",
  37,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "0_0x162_cT4",
  "minimal-access",
  "Ortho TV : Orthopaedic Video Channel",
  "Knee Arthroscopy Portals - Tips & Pearls - Dr. Abhay Kulkarni",
  14,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "5NKZAzeCkfo",
  "approach-shoulder-humerus",
  "Orthopaedic Academy",
  "OrthoApproach - Deltopectoral Approach to the Shoulder Joint",
  4,
  "Orthopaedic Academy",
  "s"
 ],
 [
  "6wRh2lgszck",
  "approach-shoulder-humerus",
  "Orthopaedic Academy",
  "OrthoApproach - Deltopectoral Approach to Proximal Humerus / Humeral Head",
  6,
  "Orthopaedic Academy",
  "s"
 ],
 [
  "9bdDVS91qS8",
  "approach-shoulder-humerus",
  "AO Trauma North America",
  "The Deltiod-Splitting Approach to the Proximal Humerus",
  5,
  "AO Trauma North America",
  "s"
 ],
 [
  "54h6szBLoV8",
  "approach-elbow-forearm",
  "Orthopaedic Surgical Videos",
  "Basic Skills Soft Tissue Handling and Dissection: Forearm Approach and Exposure",
  16,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "Qcrbvbst1dU",
  "approach-elbow-forearm",
  "Orthopaedic Surgical Videos",
  "Volar Henry Approach to the Distal Radius: Resident Training (Cadaveric)",
  7,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "wu6JsabmvyA",
  "approach-elbow-forearm",
  "JBJSmedia",
  "Lateral Elbow Exposures The Extensor Digitorum Communis Split Compared with the Kocher Approach",
  3,
  "JBJSmedia",
  "s"
 ],
 [
  "e-p6gQ5SFaE",
  "approach-wrist-hand",
  "Orthopaedic Principles",
  "Surgical Approaches to the Wrist- London Hand and Wrist Course",
  28,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "s_Xb8qMxxxI",
  "approach-wrist-hand",
  "Cambridge Orthopaedics",
  "Dorsal approach to the wrist - Mr Philip Johnston",
  14,
  "Cambridge Orthopaedics",
  "s"
 ],
 [
  "-Rr2Qfc0vec",
  "approach-wrist-hand",
  "Orthopaedics & Trauma in Youtube",
  "Volar (Henry) Approach to the Distal Radius and Wrist",
  3,
  "Orthopaedics & Trauma in Youtube",
  "s"
 ],
 [
  "xdcxdG8-AtY",
  "approach-hip-pelvis",
  "Orthobullets",
  "Hip Direct Lateral Approach (Hadringe or Transgluteal) Exam Review - Doug Padgett, MD",
  4,
  "Orthobullets",
  "s"
 ],
 [
  "yMaA1iLNqXs",
  "approach-hip-pelvis",
  "Orthopaedic Academy",
  "OrthoApproach - Anterior Approach (Smith-Peterson) to the Hip Joint | Surgical Demonstration",
  3,
  "Orthopaedic Academy",
  "s"
 ],
 [
  "bq47ydf0j4I",
  "approach-hip-pelvis",
  "OrthopaedicsPG",
  "Moore (Southern) Approach to Hip Joint | Posterior Approach to Hip",
  6,
  "OrthopaedicsPG",
  "s"
 ],
 [
  "L1SGRp85khQ",
  "approach-femur-knee",
  "Orthobullets",
  "TKA Approaches Exam Review - Ron Delanois, MD",
  12,
  "Orthobullets",
  "s"
 ],
 [
  "dciDi-3yb8A",
  "approach-femur-knee",
  "Orthopaedic Academy",
  "OrthoApproach - Extensile Medial Parapatellar Approach",
  6,
  "Orthopaedic Academy",
  "s"
 ],
 [
  "J1jMVaH0z2s",
  "approach-femur-knee",
  "Orthopaedic Surgical Videos",
  "Basic Skills Total Knee Arthroplasty: Part 1 Approach and Patellar Cut",
  9,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "dcfjT5L9NBg",
  "approach-tibia-ankle-foot",
  "AO Trauma North America",
  "Pilon Anterolateral Approach",
  11,
  "AO Trauma North America",
  "s"
 ],
 [
  "QlwGVuvfS-k",
  "approach-tibia-ankle-foot",
  "AO Trauma Egypt",
  "Anterolateral approach to the ankle. Dr. Sofeine Kallel.",
  10,
  "AO Trauma Egypt",
  "s"
 ],
 [
  "WOEMhRO2ynA",
  "approach-tibia-ankle-foot",
  "AO Trauma North America",
  "Pilon Anteromedial and Posteromedial Approaches",
  14,
  "AO Trauma North America",
  "s"
 ],
 [
  "shD0zwkxMmk",
  "approach-spine",
  "Orthopaedic Surgical Videos",
  "Spine: Posterior Approach to the Lumbar Spine",
  15,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "8UOWoFPE5Bo",
  "approach-spine",
  "Orthopaedic Surgical Videos",
  "Spine: Approach to Anterior / Posterior Cervical Spine",
  28,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "ZmqOiMMtlUk",
  "approach-spine",
  "Orthopaedic Surgical Videos",
  "Anterior Lumbar Fusion Part 1: Anterior Approach to L5-S1",
  8,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "QyF0pkK0BKY",
  "graft-harvest",
  "JBJSmedia",
  "Harvesting Autogenous Cancellous Bone Graft from the Anterior Iliac Crest",
  5,
  "JBJSmedia",
  "s"
 ],
 [
  "dQSC87MFqZU",
  "graft-harvest",
  "Ortho TV : Orthopaedic Video Channel",
  "Harvesting autogenous grafts Optimally - Surgical Videos of Iliac crest BG - Dr Dilip Tanna",
  8,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "AujAm8EA4Pk",
  "graft-harvest",
  "Ortho TV : Orthopaedic Video Channel",
  "Harvesting Fibular Graft and Uses - Dr Wasudev M Gadegone",
  8,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "Wy9EI6Kg8aY",
  "polytrauma",
  "Shailesh Pai",
  "Polytrauma",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "Fq0axNc_AVc",
  "polytrauma",
  "Ravinder Dimri",
  "Trauma survey",
  7,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "qUTxEUfUc2I",
  "polytrauma",
  "Nabil Ebraheim",
  "Damage Control Orthopaedics",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "-vhN2nyIRdY",
  "polytrauma",
  "Orthopaedic Academy",
  "PolyTrauma Decision Making for Orthopaedic FRCS Exams",
  75,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "SerMsSxfaGY",
  "open-fractures",
  "Shailesh Pai",
  "Ganga Hospital open injury severity score",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "bs_9zO8IoTY",
  "open-fractures",
  "Orthopaedic Surgical Videos",
  "Basic Skills Trauma External Fixation for the Lower Extremity: Part 3",
  10,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "Zx_a4rw2tC0",
  "open-fractures",
  "OrthoClips",
  "External fixation of distal radius fractures - techniques and indications",
  15,
  "OrthoClips",
  "s"
 ],
 [
  "MxeEADO72vg",
  "open-fractures",
  "Dr. Vinay Kumar Singh",
  "Hybrid External Fixator Tibia (Detailed HD Surgical Video)",
  14,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "kv0NPGnwdC8",
  "compartment-syndrome",
  "Nabil Ebraheim",
  "Compartment Syndrome",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "7jy2V7QLAq4",
  "compartment-syndrome",
  "Nabil Ebraheim",
  "Compartment Syndrome",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "pET3l_iTwdo",
  "compartment-syndrome",
  "Nabil Ebraheim",
  "Acute and chronic leg Compartment Syndrome",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "_pS-w6Lf9rM",
  "compartment-syndrome",
  "Nabil Ebraheim",
  "Chronic Exertional Compartment Syndrome",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "uhSPkagV01U",
  "fracture-classification",
  "Shailesh Pai",
  "Simplifying AO classification of lower limb articular fractures",
  12,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "xmhhMUCTpJs",
  "fat-embolism-crush",
  "Nabil Ebraheim",
  "Fat Embolism",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "7pdwkWT5y0s",
  "fixation-principles",
  "Ravinder Dimri",
  "Trauma fixation screws",
  9,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "_pBosyviXvI",
  "nonunion-malunion",
  "Shailesh Pai",
  "Masquelet technique",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "6CysuSpqDkw",
  "nonunion-malunion",
  "Apurv Mehra",
  "Non-union (theory)",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "Mooq69UYa8E",
  "nonunion-malunion",
  "Anil Dhal",
  "Femur gap non-union in a child (case)",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "vBJCByjZemg",
  "nonunion-malunion",
  "Nabil Ebraheim",
  "NONUNION OF FRACTURES CAUSES, TYPES AND TREATMENT",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "hY7Os3grnqg",
  "nonunion-malunion",
  "OrthoClips",
  "General principles of nonunions - assessment and management (OTA lecture series III g17b)",
  19,
  "OrthoClips",
  "c"
 ],
 [
  "4pO9ycB9ATg",
  "nonunion-malunion",
  "Ortho TV : Orthopaedic Video Channel",
  "Dr Velmurugesan P - Techniques of Elevation and Bone Grafting",
  11,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "bX9vwhie86E",
  "nonunion-malunion",
  "Dr. Vinay Kumar Singh",
  "Scaphoid Non-Union Treated with Bone Graft and Screw Fixation ( HD Detailed Surgical Video)",
  7,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "HaGnKbJLcb8",
  "fracture-related-infection",
  "Shailesh Pai",
  "Fracture-related infection management",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "SirtgqQnBa0",
  "fracture-related-infection",
  "Orthopaedic Academy",
  "Management of Fracture Related Infections | Osteomyelitis",
  35,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "kbiLjkDVG2I",
  "ilizarov-deformity",
  "Ravinder Dimri",
  "Basics of lower limb coronal deformity correction",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "PVn9IfxX74E",
  "ilizarov-deformity",
  "OrthoClips",
  "Gavriil Ilizarov and the Limb Lengthening Revolution",
  13,
  "OrthoClips",
  "c"
 ],
 [
  "TU4huccypd8",
  "ilizarov-deformity",
  "Conceptual Orthopedics",
  "Ilizarov (Part 1) by Dr. Faheem Kotekar",
  10,
  "Conceptual Orthopedics",
  "s"
 ],
 [
  "Sv8O84zLC_0",
  "ilizarov-deformity",
  "Orthopaedic Principles",
  "Biomechanics of Ilizarov Fixator",
  13,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "ZnliVs9BF74",
  "ilizarov-deformity",
  "Ortho TV : Orthopaedic Video Channel",
  "Ilizarov Surgical Technique - Infected Tibia fracture Non union - Dr Shamsul Hoda - Ilizarov Lecture",
  15,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "BMRgVD182co",
  "pelvis-acetabulum",
  "Shailesh Pai",
  "Pelvic injuries management",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "EMGCh3IEOjk",
  "pelvis-acetabulum",
  "Orthopaedic Academy",
  "Acetabular Fractures for the FRCS Exam",
  35,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "UETfxxnhYB0",
  "pelvis-acetabulum",
  "Nabil Ebraheim",
  "A Review Of Acetabular Fractures",
  17,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "eCa1LxddRak",
  "pelvis-acetabulum",
  "Nabil Ebraheim",
  "Pelvic Fractures",
  12,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "YaX2HdBSS_k",
  "pelvis-acetabulum",
  "OrthoClips",
  "Radiographic evaluation of acetabulum fractures 1 (normal anatomy) - OTA CCv5",
  10,
  "OrthoClips",
  "c"
 ],
 [
  "pNMeXJ7ULdE",
  "pelvis-acetabulum",
  "Conceptual Orthopedics",
  "Acetabular Fractures by Dr Shailesh Pai",
  9,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "3eriVyHV9TY",
  "pelvis-acetabulum",
  "Nabil Ebraheim",
  "Acetabular Fracture Radiographic Evaluation",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Ty4eibxAG3U",
  "pelvis-acetabulum",
  "Nabil Ebraheim",
  "Pelvic Fracture Overview",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "b3dPvBv9i64",
  "pelvis-acetabulum",
  "Nabil Ebraheim",
  "Acetabulum Fractures Surgical Approaches",
  11,
  "Nabil Ebraheim",
  "s"
 ],
 [
  "BqD8sakhKyA",
  "pelvis-acetabulum",
  "AO Trauma North America",
  "Pelvic & Acetabular Fracture Surgery Legacy and Challenge—Dr. Keith Mayo",
  18,
  "AO Trauma North America",
  "s"
 ],
 [
  "by2CZtfuLKk",
  "pelvis-acetabulum",
  "AO Trauma Egypt",
  "Posterior approach to the pelvis and acetabulum. Mr. Anthony Ward.",
  22,
  "AO Trauma Egypt",
  "s"
 ],
 [
  "iY_8nrIF5Ps",
  "vascular-injuries",
  "Orthobullets",
  "TKA Vascular Injury & Bleeding Exam Review - Thomas Sculco, MD",
  7,
  "Orthobullets",
  "c"
 ],
 [
  "rOIIxLx--Q4",
  "stress-fractures",
  "Nabil Ebraheim",
  "Stress Fractures Of The Metatarsal Bones",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "8xxbQwogdb8",
  "stress-fractures",
  "Nabil Ebraheim",
  "Stress Fracture of the Calcaneus",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "oToa6kd6eb0",
  "stress-fractures",
  "Nabil Ebraheim",
  "Stress Fractures of the Foot",
  13,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "_iSis4oOrG4",
  "pathological-fractures",
  "Orthobullets",
  "What's New in Metastatic Bone Disease? - Rosanna Wustrack, MD",
  12,
  "Orthobullets",
  "c"
 ],
 [
  "ze6Xl0HwX7g",
  "pathological-fractures",
  "Orthopaedic Academy",
  "Metastatic Bone Disease | Orthopaedic Oncology - FRCS Exam Review",
  49,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "a3VCHlvpkYs",
  "pathological-fractures",
  "The Young Orthopod",
  "Pathological FRACTURE, Causes, Treatment, Mirel's Score, NEET PG, USMLE, The Young Orthopod",
  6,
  "The Young Orthopod",
  "c"
 ],
 [
  "DDrUnrWAzeE",
  "pathological-fractures",
  "OrthoClips",
  "Management of pathological fractures",
  37,
  "OrthoClips",
  "c"
 ],
 [
  "TlO9kK-fYe0",
  "periprosthetic-fractures",
  "Nabil Ebraheim",
  "Femur Fracture, Periprosthetic fracture",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "FkPPvroseB4",
  "clavicle-scapula",
  "Nabil Ebraheim",
  "Scapular Fractures, types and treatment",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "ZTZlFTnZJgA",
  "clavicle-scapula",
  "OrthoClips",
  "Clavicle Fractures - 1 of 2",
  17,
  "OrthoClips",
  "c"
 ],
 [
  "7qIe9SF2PaE",
  "clavicle-scapula",
  "Conceptual Orthopedics",
  "Scapula Fracture Explained | Dr. Faheem Kotekar",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "d_y8Za_fnXo",
  "clavicle-scapula",
  "Nabil Ebraheim",
  "Scapular Fractures: Classification, Diagnosis, and Management",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "ZMiTvx8zWJQ",
  "clavicle-scapula",
  "OrthopaedicsPG",
  "Anterior Approach to the Clavicle: Surgical Technique Explained",
  5,
  "OrthopaedicsPG",
  "s"
 ],
 [
  "yb2UO9QPlaE",
  "clavicle-scapula",
  "JBJSmedia",
  "Mini Invasive Intramedullary Fixation of Displaced Midshaft Clavicle Fractures with an Elastic Titan",
  9,
  "JBJSmedia",
  "s"
 ],
 [
  "JoGEAO-okcs",
  "clavicle-scapula",
  "Dr. Vinay Kumar Singh",
  "Clavicle or Collar Bone Plating (HD Video of Surgical Tips and Tricks)",
  9,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "OyxeJO1M8Mo",
  "proximal-humerus",
  "Shailesh Pai",
  "Proximal humerus fracture-dislocation",
  7,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "nIobyHqPXYc",
  "proximal-humerus",
  "OrthoClips",
  "Proximal humerus fractures: practical tips and techniques for optimal management",
  22,
  "OrthoClips",
  "s"
 ],
 [
  "rzQYZVZYX_k",
  "proximal-humerus",
  "Orthopaedic Principles",
  "Part- 2 Surgical Approach to Proximal Humerus fractures",
  30,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "Wi9E2rwOAJE",
  "proximal-humerus",
  "Ortho TV : Orthopaedic Video Channel",
  "Proximal Humerus Fracture Fixation - Dr. Ashish Babhulkar",
  20,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "4HPA7XGKMnA",
  "humeral-shaft",
  "Shailesh Pai",
  "Radial nerve palsy in humeral shaft fracture",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "YU_o3dZaWK8",
  "humeral-shaft",
  "Orthopaedic Academy",
  "OrthoApproach - Anterolateral Approach to Humerus | Humeral Shaft Fracture Fixation",
  7,
  "Orthopaedic Academy",
  "s"
 ],
 [
  "cDGUOTLRwQQ",
  "humeral-shaft",
  "Conceptual Orthopedics",
  "Nailing In Proximal Humerus Fracture By Dr. Shailesh Pai",
  18,
  "Conceptual Orthopedics",
  "s"
 ],
 [
  "9UfCbh9u9S0",
  "humeral-shaft",
  "OrthoClips",
  "Humeral Shaft Fractures 2 - Surgical techniques (OTA lecture series III u04b)",
  25,
  "OrthoClips",
  "s"
 ],
 [
  "4JNZc9EFifw",
  "elbow-forearm",
  "Nabil Ebraheim",
  "Monteggia Fracture",
  12,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "kTxObiIZcOo",
  "elbow-forearm",
  "Nabil Ebraheim",
  "Galeazzi Fracture",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "lFa5sGgopwE",
  "elbow-forearm",
  "Nabil Ebraheim",
  "Olecranon Fractures",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "M2pvYTLNq14",
  "elbow-forearm",
  "Nabil Ebraheim",
  "Radial Head Fracture",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "PYzviB-U3b8",
  "elbow-forearm",
  "JBJSmedia",
  "Open Treatment of Olecranon Fractures with Plate Fixation",
  4,
  "JBJSmedia",
  "s"
 ],
 [
  "I5r7fgX8SIY",
  "elbow-forearm",
  "Orthopaedics & Trauma in Youtube",
  "Olecranon Fracture Tension Band Wiring Technique. (A touch Surgery - Apps TM)",
  4,
  "Orthopaedics & Trauma in Youtube",
  "s"
 ],
 [
  "5N4z_RcKobI",
  "elbow-forearm",
  "Dr. Vinay Kumar Singh",
  "Plating of Olecranon Fracture",
  18,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "xPN9qdeObfs",
  "distal-radius",
  "Shailesh Pai",
  "Distal radius volar rim fracture",
  18,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "l_ui7k5DdvQ",
  "distal-radius",
  "Shailesh Pai",
  "Distal radius malunion",
  31,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "7fpC7lAxnAw",
  "distal-radius",
  "Shailesh Pai",
  "Distal radioulnar joint",
  18,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "VuACswdZjSE",
  "distal-radius",
  "Ravinder Dimri",
  "Ulnar-sided wrist pain",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "VJ_vkwvESCA",
  "distal-radius",
  "JOMI - Journal of Medical Insight",
  "Distal Radius Open Reduction and Internal Fixation",
  8,
  "JOMI - Journal of Medical Insight",
  "s"
 ],
 [
  "wdmxUWi4X-4",
  "distal-radius",
  "Ortho TV : Orthopaedic Video Channel",
  "OrthoXpert Series – Dorsal Plating for Distal Radius Fractures: A surgical technique – Dr Prashant K",
  31,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "cy6f7he2e4w",
  "distal-radius",
  "ORTHOfilms",
  "Closed Reduction of a Distal Radius Fracture",
  3,
  "ORTHOfilms",
  "s"
 ],
 [
  "Ga_qCmE8tQY",
  "scaphoid-carpal",
  "Nabil Ebraheim",
  "Scaphoid Fractures",
  13,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "dYJB98xmY6U",
  "scaphoid-carpal",
  "Orthopaedic Academy",
  "Review of Carpal Instability for the FRCS Exam | Scaphoid Fractures | Lunate Dislocation | SNAC/SLAC",
  34,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "d8C2oQA1JKo",
  "scaphoid-carpal",
  "Orthopaedic Academy",
  "Scaphoid Fractures: Anatomy, Biomechanics, Surgical Considerations and Percutaneous fixation",
  21,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "EvpXJUQMerI",
  "scaphoid-carpal",
  "Orthopaedic Surgical Videos",
  "Scaphoid Non-Union Hybrid Russe Procedure",
  5,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "weiQef1oDQ8",
  "scaphoid-carpal",
  "Ortho TV : Orthopaedic Video Channel",
  "Percutaneous Fixation of Scaphoid - Surgical Tips - Dr. Praveen Bhardwaj",
  9,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "dPK9feB0dDU",
  "scaphoid-carpal",
  "Ortho TV : Orthopaedic Video Channel",
  "How to Avoid Complications during Percutaneous Fixation of Acute Scaphoid Fracture ? - Dr Anil Bhat",
  9,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "lKBHTA7naFw",
  "hand-injuries",
  "Nabil Ebraheim",
  "Flexor Tendon Injuries",
  13,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "aT7qGAChajE",
  "hand-injuries",
  "Nabil Ebraheim",
  "Finger and metacarpal Fractures",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "i-kDl8w7v7o",
  "hand-injuries",
  "Nabil Ebraheim",
  "Phalanx Fractures",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "uWQtpqXRx-w",
  "hand-injuries",
  "Nabil Ebraheim",
  "Metacarpal Fractures",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "zyaEeD18D0s",
  "hand-injuries",
  "Dr. Vinay Kumar Singh",
  "Extensor Tendon Repair with Modified Kessler Technique",
  20,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "5VZINKMvVTY",
  "hand-injuries",
  "Orthopaedic Surgical Videos",
  "Flexor Tendon Repair",
  15,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "kCmScKBvI50",
  "shoulder-girdle-dislocations",
  "Nabil Ebraheim",
  "Acromioclavicular Joint Injury, AC separation",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "NXmNh2cgyag",
  "shoulder-girdle-dislocations",
  "Nabil Ebraheim",
  "Sternoclavicular Joint Injuries",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "259AhvDz3JM",
  "distal-humerus-olecranon",
  "Dr. Vinay Kumar Singh",
  "Bicolumnar Distal Humerus Plating with Olecranon Osteotomy (Detailed Surgical Video)",
  14,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "RCTi-5hkULo",
  "distal-humerus-olecranon",
  "Dr. Vinay Kumar Singh",
  "Plating of Radial Head for Radial Head and Neck Fractures",
  18,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "YEDiITbN9Ig",
  "distal-humerus-olecranon",
  "Ortho TV : Orthopaedic Video Channel",
  "Double plating for Intercondylar humerus fracture",
  6,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "h3C_8Tn3SaQ",
  "elbow-dislocation",
  "Nabil Ebraheim",
  "Elbow Dislocation In Adults",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "3LGNoOTRnHM",
  "elbow-dislocation",
  "OrthoClips",
  "Traumatic elbow instability - terrible triad (OTA lecture series IV u06b)",
  13,
  "OrthoClips",
  "c"
 ],
 [
  "nCjovyYRk_0",
  "elbow-dislocation",
  "OrthoClips",
  "Traumatic elbow instability and terrible triad injuries - 1 of 3",
  19,
  "OrthoClips",
  "c"
 ],
 [
  "tZFW5ZPq1Xg",
  "elbow-dislocation",
  "OrthoClips",
  "Traumatic elbow instability and terrible triad injuries - 3 of 3",
  15,
  "OrthoClips",
  "c"
 ],
 [
  "EMrOTfK3jnw",
  "elbow-dislocation",
  "OrthoClips",
  "Elbow fracture dislocation ORIF and related techniques video",
  12,
  "OrthoClips",
  "s"
 ],
 [
  "m9FuGieIk0M",
  "elbow-dislocation",
  "Orthopaedic Principles",
  "Terrible Triad Injuries- Surgical Technique",
  29,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "2zgoA0ZAKT8",
  "elbow-dislocation",
  "Dr. Vinay Kumar Singh",
  "Elbow Dislocation Reduction Technique",
  4,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "vua6FyBDYXE",
  "perilunate",
  "Nabil Ebraheim",
  "Perilunate Instability & Dislocation",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Rpqr52RWD4g",
  "perilunate",
  "Orthopaedic Surgical Videos",
  "Scapholunate Ligament Repair",
  12,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "ibxGiWBCJfY",
  "perilunate",
  "Ortho TV : Orthopaedic Video Channel",
  "How to Simplify Perilunate dislocation - Dr Prashant Kamble",
  12,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "xXMB3XyHhXM",
  "perilunate",
  "Dr. Vinay Kumar Singh",
  "Scapholunate Ligament K-wire and Repair for Acute Scapholunate Ligament Injury",
  23,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "GJBsSuf4AnY",
  "kienbock-wrist",
  "Nabil Ebraheim",
  "Kienbock's Disease",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "SuM3lgN6IY0",
  "kienbock-wrist",
  "Ortho TV : Orthopaedic Video Channel",
  "Lunate Excision and Scapho Capitate fusion in stage 3B kienbocks Disease Dr Warid Altaf",
  11,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "OUwY1U46NZ8",
  "kienbock-wrist",
  "Dr. Vinay Kumar Singh",
  "Radial Shortening Osteotomy for Kienbock's Disease",
  16,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "sTmVPICyVUA",
  "malunion-upper-limb",
  "Conceptual Orthopedics",
  "Cubitus Varus-Dr Mathew Varghese and Dr Apurv Mehra discuss what the examiners usually ask in Viva",
  22,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "kZXjKGRl5V0",
  "malunion-upper-limb",
  "Dr. Vinay Kumar Singh",
  "Dome Osteotomy for Cubitus Varus",
  17,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "zUATaZu_Nuw",
  "hip-dislocation",
  "Nabil Ebraheim",
  "Hip Dislocation",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "mAL-Szu7qAc",
  "hip-dislocation",
  "Nabil Ebraheim",
  "Hip Dislocations",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "yZh9a2y_-A8",
  "hip-dislocation",
  "Nabil Ebraheim",
  "Hip Dislocation Following Total Hip replacement",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "riZKL6KguzI",
  "hip-dislocation",
  "Nabil Ebraheim",
  "Hip Dislocation. what is hip dislocation and how do we deal with it ? how urgent it is ?",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "OFfZ4o0jgZ8",
  "femoral-neck",
  "Nabil Ebraheim",
  "Femoral Neck Fractures Fixation",
  11,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "U4xqHvIkDUI",
  "femoral-neck",
  "Nabil Ebraheim",
  "Femoral Neck Fracture Classification",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "9SadZ-2Xzk4",
  "femoral-neck",
  "Nabil Ebraheim",
  "Femoral Neck Fracture In The Elderly Patient",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "yaH3sl3HIq4",
  "femoral-neck",
  "Nabil Ebraheim",
  "Femoral neck fracture fixation. hip fracture examination , x rays , treatment and surgery",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "GFQtXGJe9aw",
  "femoral-neck",
  "Ortho TV : Orthopaedic Video Channel",
  "Dr Premal Naik - Technique - Joy stick reduction - Fracture Neck Femur",
  12,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "xiFOTMNV03M",
  "trochanteric-femur",
  "Ravinder Dimri",
  "Proximal femur fracture",
  6,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "nz0waLo6ax0",
  "trochanteric-femur",
  "Dr. Vinay Kumar Singh",
  "DHS (Dynamic Hip Screw) for Intertrochanteric Hip Fracture (HD Video of Surgical Tips and Tricks)",
  11,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "WeOXhWwQUkU",
  "trochanteric-femur",
  "Dr. Vinay Kumar Singh",
  "Proximal Femoral Nail (PFN) (Detailed Surgical Technique)",
  18,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "7hELNoM927s",
  "trochanteric-femur",
  "Ortho TV : Orthopaedic Video Channel",
  "Surgical Technique - Comminuted intertrochanteric and subtrochanteric fracture - Dr B Shivashankar",
  9,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "lk9U3vxGE4A",
  "femoral-shaft",
  "Nabil Ebraheim",
  "Fractures Of The Femur Shaft Winquist & Hansen",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "zCELPLCDdbQ",
  "femoral-shaft",
  "Nabil Ebraheim",
  "Femoral Shaft Fracture in Children",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "yoAYX5KLiOM",
  "femoral-shaft",
  "Nabil Ebraheim",
  "Femoral Shaft Fracture When It Is Different",
  11,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "zkWl9a_mXI8",
  "femoral-shaft",
  "Nabil Ebraheim",
  "Pediatric Femoral Shaft Fractures",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "b-CbS2MmvAA",
  "femoral-shaft",
  "Cambridge Orthopaedics",
  "Femoral nailing tips in 6 minutes with Jai Rawal",
  7,
  "Cambridge Orthopaedics",
  "s"
 ],
 [
  "JMDd2V8FcvM",
  "femoral-shaft",
  "Ortho TV : Orthopaedic Video Channel",
  "How do I approach Distal Femur Fracture - Surgical Exposures - Dr Rajendra Chandak",
  6,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "Wl5fY9SJ_Fg",
  "femoral-shaft",
  "Dr. Vinay Kumar Singh",
  "TENS (Titanium Elastic Nail System) for Paediatric Femur fracture",
  10,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "kXngbbqVa9g",
  "distal-femur-patella",
  "Nabil Ebraheim",
  "Distal Femur Supracondylar Fracture",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "A6dSS0T5BzM",
  "distal-femur-patella",
  "Nabil Ebraheim",
  "Patellar Fractures",
  14,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Qe6VNxxOJaw",
  "distal-femur-patella",
  "Nabil Ebraheim",
  "Patellar Fractures",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "X__7PDT4LjM",
  "distal-femur-patella",
  "Nabil Ebraheim",
  "Basic Anatomy Of The Patella",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "qCWqtL0jMfk",
  "distal-femur-patella",
  "OrthoClips",
  "Surgical techniques for fixing complex distal femur fractures",
  15,
  "OrthoClips",
  "s"
 ],
 [
  "1MvgvY7_mDg",
  "distal-femur-patella",
  "Dr. Vinay Kumar Singh",
  "Cerclage Wire Patella for Multifragmentary Fracture",
  13,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "KQKjv4HNNko",
  "distal-femur-patella",
  "Orthopaedics & Trauma in Youtube",
  "Patella Fracture Tension Band Wiring: Step by Step and 3 Mistakes to Avoid",
  3,
  "Orthopaedics & Trauma in Youtube",
  "s"
 ],
 [
  "pBCXFauTSYI",
  "tibial-plateau",
  "Shailesh Pai",
  "Tibial plateau: posterior, medial and anterolateral plating",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "NYhAb_Faews",
  "tibial-plateau",
  "Nabil Ebraheim",
  "Tibial Plateau Fractures",
  11,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "QiIU-r4ljcw",
  "tibial-plateau",
  "Nabil Ebraheim",
  "Extensile Approach Tibial Plateau Fracture",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "0sOfB-FET34",
  "tibial-plateau",
  "Nabil Ebraheim",
  "Tibial Plateau Fracture Fixation, Proximal Tibia",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "xv-uZxYl-7s",
  "tibial-plateau",
  "Nabil Ebraheim",
  "Tibial Plateau Fracture Balloon Osteoplasty",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Qt9uMnK8g0Q",
  "tibial-plateau",
  "OrthopaedicsPG",
  "Medial and Posteromedial approach to the Tibial Plateau",
  6,
  "OrthopaedicsPG",
  "s"
 ],
 [
  "P66PYj3Sdi4",
  "tibial-plateau",
  "OrthopaedicsPG",
  "Posterolateral Approach to the Tibial Plateau (addressing the posterolateral fragment)",
  4,
  "OrthopaedicsPG",
  "s"
 ],
 [
  "YaQZUL0D_Uo",
  "tibial-plateau",
  "Conceptual Orthopedics",
  "How to Fix a Posterolateral Tibial Plateau Fracture? | Surgical Technique | Dr. Shailesh Pai",
  11,
  "Conceptual Orthopedics",
  "s"
 ],
 [
  "ASYdqX_GctI",
  "tibial-shaft",
  "Orthobullets",
  "Tibial Shaft Fractures Exam Review - Jan Szatkowski, MD",
  42,
  "Orthobullets",
  "c"
 ],
 [
  "7-XObOKpC1s",
  "tibial-shaft",
  "OrthoClips",
  "Tibial shaft 2",
  8,
  "OrthoClips",
  "c"
 ],
 [
  "UHVjLTvFhHs",
  "tibial-shaft",
  "Orthobullets",
  "Proximal Third Tibia Fractures Exam Review - Jan Szatkowski, MD",
  26,
  "Orthobullets",
  "c"
 ],
 [
  "Rtxs73_XWsI",
  "tibial-shaft",
  "Conceptual Orthopedics",
  "Tips & Tricks Proximal Tibia Fractures Fixation by Dr. Shailesh Pai",
  8,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "0hMQu_JvZQU",
  "tibial-shaft",
  "Orthobullets",
  "Reduction Tips & Tricks: Tibia - John Scolaro, MD",
  21,
  "Orthobullets",
  "s"
 ],
 [
  "f9fmbKor0og",
  "tibial-shaft",
  "Conceptual Orthopedics",
  "Tibia Nailing by Exemplary Trauma Surgeon Dr.Shailesh Pai - Conceptual Orthopedics",
  5,
  "Conceptual Orthopedics",
  "s"
 ],
 [
  "09c_X3V0Wns",
  "tibial-shaft",
  "OrthoClips",
  "Suprapatellar tibia nailing technique",
  9,
  "OrthoClips",
  "s"
 ],
 [
  "RAd7HVTXX1w",
  "ankle-fractures",
  "Shailesh Pai",
  "Bosworth fracture-dislocation",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "a0UccepvBmA",
  "ankle-fractures",
  "Shailesh Pai",
  "Posterior malleolar fracture",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "DHWDJk5MImg",
  "ankle-fractures",
  "Shailesh Pai",
  "Posterior malleolar fractures (second talk)",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "5BG6qR-F4Q0",
  "ankle-fractures",
  "Shailesh Pai",
  "Posterior pilon vs trimalleolar fracture",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "SrH71fk2oEM",
  "ankle-fractures",
  "Shailesh Pai",
  "Pilon fracture: plate osteosynthesis (surgical series)",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "4oDryXuHilY",
  "ankle-fractures",
  "Shailesh Pai",
  "Ankle with talar body fracture: ORIF (surgical series)",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "8aFYCjn7yVk",
  "ankle-fractures",
  "Nabil Ebraheim",
  "Ankle Fractures, Surgical Treatment ,tactics",
  5,
  "Nabil Ebraheim",
  "s"
 ],
 [
  "sKIyBsiI1Z4",
  "ankle-fractures",
  "Nabil Ebraheim",
  "Ankle fracture / Fractures and its repair",
  5,
  "Nabil Ebraheim",
  "s"
 ],
 [
  "E7ukR2v5y7s",
  "ankle-fractures",
  "Orthopaedic Surgical Videos",
  "ORIF Trimalleolar Ankle Fracture and Arthroscopic Talar Cartilage Repair",
  12,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "fLy9E_4eU5Y",
  "talus-calcaneus",
  "Shailesh Pai",
  "ORIF of talar neck fracture",
  14,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "qqNv_GgGVwM",
  "talus-calcaneus",
  "OrthoClips",
  "Calcaneal fractures - Operative techniques (OTA lecture series IV L15c)",
  22,
  "OrthoClips",
  "s"
 ],
 [
  "17qSicDKFMM",
  "talus-calcaneus",
  "Orthopaedic Principles",
  "Calcaneum Fracture Surgery",
  19,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "zmRokYFN95A",
  "talus-calcaneus",
  "Ortho TV : Orthopaedic Video Channel",
  "Calcaneal Fractures Fixation Sinus Tarsi Approach - Dr Swapnil Kothadia",
  11,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "t1zOBAzQUsA",
  "subtrochanteric",
  "Nabil Ebraheim",
  "Femur fracture ,Subtrochanteric fracture",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "cHd7afhOOqU",
  "subtrochanteric",
  "Nabil Ebraheim",
  "Subtrochanteric Femur Fractures",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "GPpfXwBocY8",
  "subtrochanteric",
  "Orthobullets",
  "Subtrochanteric Fractures Exam Review - Bohannon Mason, MD",
  7,
  "Orthobullets",
  "c"
 ],
 [
  "oYhc9EPF9VU",
  "subtrochanteric",
  "OrthoClips",
  "Subtrochanteric femoral fractures - 3 of 3",
  13,
  "OrthoClips",
  "c"
 ],
 [
  "_omLBO6fLrI",
  "subtrochanteric",
  "Orthopaedic Principles",
  "Nailing in Subtrochanteric Fractures",
  47,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "36iHlSgBo68",
  "subtrochanteric",
  "Ortho TV : Orthopaedic Video Channel",
  "MATC 2023 : Nailing of subtrochanteric fractures How to reduce failures? - Dr. Ashok Gavaskar",
  15,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "dhC_Y4FwCp8",
  "subtrochanteric",
  "Ortho TV : Orthopaedic Video Channel",
  "24 ONC 2019 Day 2 Subtrochanteric Fractures Fixation Dr Shivashankar",
  24,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "OtfR4W7Jb50",
  "pilon-fractures",
  "Conceptual Orthopedics",
  "Pilon Fractures by Dr. Shaliesh Pai",
  9,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "EB-edBPJYIk",
  "pilon-fractures",
  "Nabil Ebraheim",
  "Tibial Pilon Fracture",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "_hO8zTkgvQg",
  "pilon-fractures",
  "Nabil Ebraheim",
  "Tibial Plafond Fracture Classification",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Qbdrakuz1QQ",
  "pilon-fractures",
  "OrthoClips",
  "Tibial pilon fractures 1",
  8,
  "OrthoClips",
  "c"
 ],
 [
  "sOYh8zGhx6A",
  "pilon-fractures",
  "AO Trauma North America",
  "Reduction Strategies Through Anterolateral Exposure Fixation Type B/C Pilon Fractures - Samir Mehta",
  13,
  "AO Trauma North America",
  "s"
 ],
 [
  "lImdCVVOs00",
  "pilon-fractures",
  "AO Trauma North America",
  "Pilon Posterolateral Approach",
  5,
  "AO Trauma North America",
  "s"
 ],
 [
  "kbQdQ1qKk-w",
  "pilon-fractures",
  "Ortho TV : Orthopaedic Video Channel",
  "WIROC UNLOCKED 2020: Tibial Pilon Fractures - One-Stage vs. Two-Stage Fixation by Dr. Abhijit Kale",
  10,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "BRy4DmCiDEw",
  "knee-dislocation",
  "Nabil Ebraheim",
  "Knee Dislocation",
  13,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "G9MPgxiZnoc",
  "knee-dislocation",
  "Nabil Ebraheim",
  "Knee Dislocations",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "0tLBKTbTAdI",
  "knee-dislocation",
  "Orthopaedic Academy",
  "Knee Dislocation and multi-ligament injury for the FRCS Ortho Exam",
  43,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "6oca0D07_90",
  "knee-dislocation",
  "Orthobullets",
  "Managing Knee Dislocation: Issues I Have Seen & How To Change The Results - Michael Suk, MD",
  15,
  "Orthobullets",
  "c"
 ],
 [
  "jwthcdy6YRQ",
  "lisfranc-midfoot",
  "Nabil Ebraheim",
  "Lisfranc Injuries",
  11,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "2IE2xv-B9q0",
  "lisfranc-midfoot",
  "Nabil Ebraheim",
  "Lisfranc Injuries",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "f26KukNYsWA",
  "lisfranc-midfoot",
  "Nabil Ebraheim",
  "Lisfranc Injuries",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "FdVIDk17KhM",
  "lisfranc-midfoot",
  "Nabil Ebraheim",
  "Lisfranc Injury",
  11,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "tL7q7mMLJ3A",
  "lisfranc-midfoot",
  "OrthoClips",
  "Lisfranc dislocations - ORIF vs fusion - Debate",
  11,
  "OrthoClips",
  "s"
 ],
 [
  "EAvHimLFqA0",
  "lisfranc-midfoot",
  "Ortho TV : Orthopaedic Video Channel",
  "OrthoTV Surgical Technique Series 16 Lisfranc Fracture Surgical Technique Dr Balvinder Rana",
  14,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "1QPCWmYa4iw",
  "lisfranc-midfoot",
  "Ortho TV : Orthopaedic Video Channel",
  "Management & fixation strategies in Lisfranc injuries - Dr Pradeep Moonot",
  16,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "L0YvUImireg",
  "foot-fractures",
  "Nabil Ebraheim",
  "Jones Fracture",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "hRdYx5Xf_JE",
  "foot-fractures",
  "Nabil Ebraheim",
  "Metatarsal Fractures",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "AvrrJL7LbQU",
  "foot-fractures",
  "Nabil Ebraheim",
  "Metatarsal Fractures, jones fracture",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "_CItUTjO_jA",
  "foot-fractures",
  "Nabil Ebraheim",
  "Proximal Fifth Metatarsal Fractures",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "IbIN_7bs2YA",
  "ankle-ligament",
  "Nabil Ebraheim",
  "Chronic Lateral Ankle Instability",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "UbfPh8_TjS8",
  "ankle-ligament",
  "Nabil Ebraheim",
  "Ankle Fractures and the Syndesmosis",
  11,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "ZNjYrBps0PI",
  "ankle-ligament",
  "Ortho TV : Orthopaedic Video Channel",
  "How I perform Lateral Ankle ligament reconstruction by Brostrom procedure Dr Shivam Shah",
  3,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "lMpDktvgNI0",
  "sacral-fractures",
  "Nabil Ebraheim",
  "Sacral Fractures , Review",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "3-WaidlF_U0",
  "sacral-fractures",
  "Nabil Ebraheim",
  "sacroiliac Joint pain why it Hurts",
  12,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "n4z8pXhVqWU",
  "sacral-fractures",
  "Nabil Ebraheim",
  "Sacroiliac Joint Dysfunction Anatomy, Animation",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "3W7u9DRZXBU",
  "sacral-fractures",
  "OrthoClips",
  "Sacral fractures - classifications and indications",
  9,
  "OrthoClips",
  "c"
 ],
 [
  "xPh8rdGfwFU",
  "sacral-fractures",
  "AO Trauma North America",
  "Iliosacral Screws Dr Milton Chip Routt",
  46,
  "AO Trauma North America",
  "s"
 ],
 [
  "abtzb-uEwmw",
  "sacral-fractures",
  "Ortho TV : Orthopaedic Video Channel",
  "Iliosacral Screw Fixation - Prof. Vivek Trikha",
  17,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "kkHRRu6q2_o",
  "growth-plate",
  "Nabil Ebraheim",
  "Growth Plates Physis Epiphysis & Apophysis",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "LM1fWQu03sY",
  "growth-plate",
  "Nabil Ebraheim",
  "Growth plate Abnormalities",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "OyLUKdQnSfM",
  "growth-plate",
  "Nabil Ebraheim",
  "Growth Plate Injuries ,Overview",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "9KPg_ImCPzM",
  "growth-plate",
  "Nabil Ebraheim",
  "Growth Plate Fractures in Children: Salter-Harris Classification, Diagnosis, and Treatment",
  19,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "uQYsagiJi7c",
  "paediatric-fractures",
  "Nabil Ebraheim",
  "Salter Harris Fracture Classification",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "S5fUXHjk9mA",
  "paediatric-fractures",
  "Nabil Ebraheim",
  "Pediatric fractures ,Upper Extremity Review",
  19,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "-eNJJRNxVRA",
  "paediatric-fractures",
  "Nabil Ebraheim",
  "Growth Plate Injuries , CHILDREN FRACTURES",
  19,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "zNiKcmUcxZU",
  "paediatric-fractures",
  "Nabil Ebraheim",
  "Pediatric Fractures Of The Lower Extremity Review",
  14,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "KUeChnlwtRU",
  "supracondylar",
  "Nabil Ebraheim",
  "Supracondylar humerus fracture , pulseless hand",
  11,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Z46LtJko9SY",
  "supracondylar",
  "Nabil Ebraheim",
  "Supracondylar Fractures Of The Humerus In Children",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "yuGfa-vBryM",
  "supracondylar",
  "Nabil Ebraheim",
  "Supracondylar Fracture Of The Humerus In Children",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "09B5PPfEJtg",
  "supracondylar",
  "Nabil Ebraheim",
  "Supracondylar Fracture Humerus & Circulation",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "b7yU5dd195Q",
  "supracondylar",
  "Ortho TV : Orthopaedic Video Channel",
  "Supracondylar Humerus Fracture in Children : Arm Board Technique Dr Sandeep Patwardhan",
  5,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "96YHvzM5OM8",
  "supracondylar",
  "Ortho TV : Orthopaedic Video Channel",
  "A Systematic Approach to Pediatric Supracondylar Humerus Fractures : Dr Rajeev Nirawane",
  36,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "qJGuPGLUr_U",
  "supracondylar",
  "Orthopaedics & Trauma in Youtube",
  "Closed Reduction Technique for the Supracondylar Humerus Fracture",
  7,
  "Orthopaedics & Trauma in Youtube",
  "s"
 ],
 [
  "JRwg98TJKK0",
  "ddh",
  "Orthopaedic Academy",
  "Developmental Dysplasia of the Hip (DDH) - FRCS Exam Review. Orthopaedic Academy",
  36,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "bVTEmL_T9R4",
  "ddh",
  "Orthobullets",
  "Developmental Dysplasia of the Hip Exam Review - William Jiranek, MD",
  9,
  "Orthobullets",
  "c"
 ],
 [
  "DpqbdEc5ALs",
  "ddh",
  "Orthobullets",
  "Developmental Dysplasia of the Hip Exam Review - Ernie Sink, MD",
  30,
  "Orthobullets",
  "c"
 ],
 [
  "Yk-zVa5vn0M",
  "ddh",
  "Ortho TV : Orthopaedic Video Channel",
  "Open Reduction with Femoral Shortening, Derotation Osteotomy, and Acetabuloplasty in a Walking Age",
  14,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "ZRwv4pL9J7M",
  "ddh",
  "Ortho TV : Orthopaedic Video Channel",
  "Techniques for Hip Replacement in DDH patients - Ngai Nung Lo",
  13,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "t6ERbAlLve0",
  "perthes-scfe",
  "Ravinder Dimri",
  "Treatment of Perthes disease",
  12,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "UrB1-yfO3YM",
  "perthes-scfe",
  "JBJSmedia",
  "Percutaneous in Situ Fixation of Slipped Capital Femoral Epiphysis vid1",
  4,
  "JBJSmedia",
  "s"
 ],
 [
  "HT3u2gcxahw",
  "perthes-scfe",
  "Ortho TV : Orthopaedic Video Channel",
  "Anterior approach for Capital realignment in slipped capital femoral epiphysis Dr Sandeep Patwardhan",
  5,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "elSbz029sHY",
  "perthes-scfe",
  "Orthopaedics & Trauma in Youtube",
  "Percutaneous Cannulated Screw Fixation of Slipped Capital Femoral Epiphysis",
  8,
  "Orthopaedics & Trauma in Youtube",
  "s"
 ],
 [
  "Jv26T_vTC88",
  "clubfoot",
  "Conceptual Orthopedics",
  "Clubfoot (CTEV): evaluation, deformities and Ponseti",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "04SsJniyL5w",
  "clubfoot",
  "JBJSmedia",
  "Treatment of Clubfoot Demonstration- Large Model",
  4,
  "JBJSmedia",
  "s"
 ],
 [
  "ZWJt_RevEP4",
  "clubfoot",
  "JBJSmedia",
  "Casting of a Child With Clubfoot Using the Ponseti Method",
  4,
  "JBJSmedia",
  "s"
 ],
 [
  "bPIGQouRmWw",
  "clubfoot",
  "Orthopaedic Principles",
  "Ponseti technique for Clubfoot",
  54,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "xRzjhIuLdBo",
  "condyle-pulled-elbow",
  "Ortho TV : Orthopaedic Video Channel",
  "Ortho Techniques : Posterolateral approach for fixation lateral condyle humerus fracture in children",
  14,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "zmSbKGKfP_M",
  "condyle-pulled-elbow",
  "Ortho TV : Orthopaedic Video Channel",
  "Percutaneous screw fixation for Lateral condyle fracture in children Dr Premal Naik",
  6,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "rERflVgWthc",
  "condyle-pulled-elbow",
  "Dr. Vinay Kumar Singh",
  "Paediatric Lateral Condyle Humerus Fixation",
  13,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "2uZp7tos-Jo",
  "paediatric-shaft-fractures",
  "Orthopaedic Academy",
  "OrthoProcedure - Elastic Intramedullary Nailing of Paediatric Femoral Fractures",
  16,
  "Orthopaedic Academy",
  "s"
 ],
 [
  "tjLsecg1OHI",
  "paediatric-shaft-fractures",
  "Ortho TV : Orthopaedic Video Channel",
  "Tens Nailing of Femur Surgical Technique - Dr. Sandeep Patwardhan",
  14,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "UQPrIU7uErI",
  "paediatric-shaft-fractures",
  "Ortho TV : Orthopaedic Video Channel",
  "TENS Nailing for pediatric tibia fracture fixation Dr Chintan Doshi",
  6,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "glRl_M1Pzyg",
  "rotational-profile",
  "Conceptual Orthopedics",
  "Intoeing Gait by Dr. Faheem Kotekar",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "vP135NrVP1k",
  "cerebral-palsy",
  "Conceptual Orthopedics",
  "Cerebral Palsy by Prof.Dr. Gopa kumar",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "qj5ZYCFHXYg",
  "cerebral-palsy",
  "Conceptual Orthopedics",
  "Cerebral Palsy | Clinical Gait Analysis Simplified by Dr. Ravinder Dimri",
  5,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "vrZ7ov4il0Y",
  "congenital-limb",
  "Ravinder Dimri",
  "Congenital femoral deficiency and PFFD: an update",
  16,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "b8UGByFbqIQ",
  "congenital-limb",
  "Orthopaedic Academy",
  "Congenital Limb Deformities | Embryology | Femoral Deficiency and Fibula Hemimelia",
  74,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "pE5aciOIOwM",
  "congenital-limb",
  "Conceptual Orthopedics",
  "Understand Proximal Femoral Focal Deficiency (PFFD) with Dr. Faheem Kotekar | Orthopedics Residency",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "kKkQhg34NyI",
  "paediatric-deformities",
  "Apurv Mehra",
  "Cubitus varus",
  7,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "nVqhmw0_JkM",
  "paediatric-deformities",
  "Orthobullets",
  "Deformity Correction: How to Approach Deformity Analysis & Osteotomy Planning - Shawn Standard, MD",
  34,
  "Orthobullets",
  "s"
 ],
 [
  "tdlcyGSIiqU",
  "paediatric-deformities",
  "Dr. Vinay Kumar Singh",
  "Lateral Closing Wedge Osteotomy for Cubitus Varus or Gunstock Deformity",
  21,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "bck39CmisY0",
  "paediatric-deformities",
  "The Young Orthopod",
  "Basics of Osteotomy",
  9,
  "The Young Orthopod",
  "s"
 ],
 [
  "1wai50dQ-GA",
  "skeletal-dysplasia",
  "Orthobullets",
  "Achondroplasia in 2018 - Paul Sponseller, MD",
  11,
  "Orthobullets",
  "c"
 ],
 [
  "Rm7whWUD8z4",
  "blount-genu",
  "Conceptual Orthopedics",
  "Understanding Blounts Disease - A Comprehensive Discussion by Dr. Faheem Kotekar",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "PDNw0MURu7w",
  "blount-genu",
  "Orthobullets",
  "Blount Proximal Tibia Vara: Hexapod Frame - John E. Herzenberg, MD",
  47,
  "Orthobullets",
  "c"
 ],
 [
  "gCvv0SHav3w",
  "blount-genu",
  "Orthopaedic Academy",
  "Blount Disease | Infantile & Adolescent | Viva Tips for the FRCS",
  63,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "hMaUYL-oiN0",
  "blount-genu",
  "Conceptual Orthopedics",
  "Genu Valgum - Evaluation by Prof. Dr. SM Tuli, Prof. Dr. Sudhir Kumar, and Prof. Dr. Anil Dhal",
  13,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "EwdKfHIrGvk",
  "blount-genu",
  "Ortho TV : Orthopaedic Video Channel",
  "Growth Modulation using 8 plate Dr Avi Shah",
  7,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "et4-Qr-oNfE",
  "lld",
  "Orthopaedic Academy",
  "Management of Limb Length Discrepancy LLD",
  24,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "wPVIw_k0XRQ",
  "torticollis-sprengel",
  "Conceptual Orthopedics",
  "Sprengel Shoulder by Dr. Faheem Kotekar",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "m5ip_q0a84U",
  "flatfoot-coalition",
  "Nabil Ebraheim",
  "Tarsal Coalition",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "yQfbwzaUuKo",
  "osteochondroses",
  "Nabil Ebraheim",
  "Osgood Schlatter Disease",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "qdMzgniskh8",
  "osteochondroses",
  "Nabil Ebraheim",
  "Osteochondritis Dissecans Of The Knee",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "fhbdqnxowa0",
  "osteochondroses",
  "Nabil Ebraheim",
  "Osgood-Schlatter Disease",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "j7MhKZbB7eI",
  "coxa-vara-cfd",
  "Conceptual Orthopedics",
  "Understanding Congenital Coxa Vara: Diagnosis, Clinical Features, and Treatment Options | Dr Faheem",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "jUmv11qeQwM",
  "coxa-vara-cfd",
  "Orthobullets",
  "Developmental Coxa Vara Exam Review - Ernie Sink, MD",
  4,
  "Orthobullets",
  "c"
 ],
 [
  "c23cPz_xjPE",
  "coxa-vara-cfd",
  "Conceptual Orthopedics",
  "Congenital Coxa Vara | Dr. Faheem Kotekar",
  6,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "Kggd7mtYJe4",
  "coxa-vara-cfd",
  "Conceptual Orthopedics",
  "Congenital Coxa Vara by Dr. Faheem Kotekar",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "Tsc0rwQbj5k",
  "neuromuscular-sb",
  "OrthoClips",
  "Arthrogryposis - Principles of management",
  20,
  "OrthoClips",
  "c"
 ],
 [
  "RNOfO8B54lw",
  "neuromuscular-sb",
  "Conceptual Orthopedics",
  "Arthrogryposis Multiplex Congenita by Dr Faheem Kotekar",
  12,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "xsj9ra4LiN0",
  "haemophilia-jia",
  "Conceptual Orthopedics",
  "Juvenile Idiopathic Arthritis Ortho Lecture by Dr Faheem kotekar",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "hWfhQncBHOY",
  "nf-cpt",
  "Orthopaedic Academy",
  "Neurofibromatosis NF | Tibial Bowing | Cafe Au Lait Spots",
  52,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "sOujDy-RRlQ",
  "hip-arthroplasty",
  "Ravinder Dimri",
  "Hip arthroplasty",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "bBPr7_ftd-Q",
  "hip-arthroplasty",
  "Ravinder Dimri",
  "Total hip replacement: principles and management",
  12,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "6U1eLidQ6y0",
  "hip-arthroplasty",
  "Ravinder Dimri",
  "Offset in total hip replacement",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "o4Dn3O6qDk8",
  "hip-arthroplasty",
  "Ravinder Dimri",
  "Femoral bone defects and stem choices",
  8,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "vxcPXUNSeG0",
  "hip-arthroplasty",
  "Vishal Huggi",
  "THR in the arthritic hip",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "RyS28jI-r9I",
  "hip-arthroplasty",
  "Orthopaedic Academy",
  "Advanced Principles of Total Hip Replacement for the FRCS Exam",
  55,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "EBuxozHdxd4",
  "hip-arthroplasty",
  "Orthopaedic Academy",
  "Mastering Orthopaedic Implants Course - Total Hip Replacement",
  62,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "oqf0vwvvszY",
  "hip-arthroplasty",
  "Conceptual Orthopedics",
  "Preoperative Templating in an Uncemented Total Hip Arthroplasty by Dr. Naufal Nahas",
  38,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "-CeAB8pbgn0",
  "hip-arthroplasty",
  "Orthopaedic Surgical Videos",
  "Basic Skills Total Hip Arthroplasty: Part 1 Approach and Dislocation",
  14,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "XB2cUiSj_9I",
  "hip-arthroplasty",
  "Orthopaedic Surgical Videos",
  "Primary Total Hip Arthroplasty: Posterior Approach Resident Training (Cadaver)",
  52,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "dkcjrl5LLqM",
  "hip-arthroplasty",
  "Orthopaedic Principles",
  "Step-by-Step Approach to Total Hip Replacement",
  58,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "tEvYZjH104U",
  "knee-arthroplasty",
  "Apurv Mehra",
  "TKR (operating theatre recording)",
  6,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "0VPd7R6-_8M",
  "knee-arthroplasty",
  "Orthopaedic Academy",
  "Principles of knee replacement TKR designs for the FRCS Exam",
  54,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "4kNLhlO_dtQ",
  "knee-arthroplasty",
  "Orthopaedic Principles",
  "Total Knee Replacement Step by Step",
  29,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "LR9JckUeS3c",
  "knee-arthroplasty",
  "Orthopaedic Principles",
  "Step-by-Step Approach to Total Knee Replacement",
  59,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "52A5eJ0eGbQ",
  "knee-arthroplasty",
  "Ortho TV : Orthopaedic Video Channel",
  "OrthoTV Original Surgical Technique Video of Total Knee Replacement Dr Sunil Rajan",
  45,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "P6oCM0St2o8",
  "periprosthetic",
  "Vishal Huggi",
  "Philosophy of cemented stems",
  13,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "g1zWi-W4BlY",
  "periprosthetic",
  "Ravinder Dimri",
  "Periprosthetic infection",
  7,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "t-NNF5IHJfI",
  "arthritis",
  "Nabil Ebraheim",
  "Rheumatoid Arthritis of the cervical spine",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Bhin02mMqWs",
  "arthritis",
  "Nabil Ebraheim",
  "Rheumatoid Arthritis Of The Hand",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "d6P0MCjz9T4",
  "arthritis",
  "Nabil Ebraheim",
  "Rheumatoid Arthritis of the hand",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "YvQm3aptBjs",
  "arthritis",
  "Orthobullets",
  "Rheumatoid Arthritis Exam Review - Matthew L. Ramsey, MD",
  16,
  "Orthobullets",
  "c"
 ],
 [
  "Qe0MxGuZC78",
  "avascular-necrosis",
  "Nabil Ebraheim",
  "Avascular Necrosis, Blood Supply Femoral Head",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "ZJr4mf6j2ko",
  "avascular-necrosis",
  "Nabil Ebraheim",
  "Osteonecrosis Of The Hip Stages & Treatment - Everything You Need To Know - Dr. Nabil",
  14,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "qX_J2f9l0AQ",
  "avascular-necrosis",
  "Nabil Ebraheim",
  "Avascular Necrosis, Osteonecrosis",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "kVgSVEY9m8o",
  "avascular-necrosis",
  "Nabil Ebraheim",
  "AVN Causes & Risk Factors",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "bKOlf7XhDuI",
  "rheumatoid",
  "Conceptual Orthopedics",
  "Management Of Rheumatoid Arthritis By Dr. Suvrat Arya",
  6,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "tAET0-Kc7O8",
  "rheumatoid",
  "Conceptual Orthopedics",
  "Clinical Features Of Rheumatoid Arthritis By Dr. Suvrat Arya",
  6,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "PYmzHOkl0mQ",
  "rheumatoid",
  "Conceptual Orthopedics",
  "Rheumatoid Arthritis Introduction and Pathogenesis by Dr. Suvrat Arya",
  8,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "1coFXOqp1Yk",
  "spondyloarthropathy",
  "Conceptual Orthopedics",
  "Ankylosing Spondylitis By Dr. Suvrat Arya",
  6,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "Doc_IQdDU6s",
  "crystal-neuropathic",
  "Nabil Ebraheim",
  "Gout , Pseudogout & Joint Pain",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "KdyEuYhrjlM",
  "crystal-neuropathic",
  "Nabil Ebraheim",
  "Gout and Pseudogout, Joint Pain",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Yy_5rGvFdZk",
  "crystal-neuropathic",
  "Nabil Ebraheim",
  "Gout, Arthritis & Joint Pain",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Vq_77ay00vI",
  "osteotomy-arthrodesis",
  "Conceptual Orthopedics",
  "High Tibial Osteotomy by Dr. Apurv Mehra",
  8,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "xoM3Bm_MVXg",
  "osteotomy-arthrodesis",
  "Orthobullets",
  "High Tibial Osteotomy Exam Review - Mark Pagnano, MD",
  9,
  "Orthobullets",
  "c"
 ],
 [
  "AjUn1iHirzk",
  "osteotomy-arthrodesis",
  "Orthopaedic Academy",
  "OrthoProcedure - High Tibial Osteotomy",
  9,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "iPofpKXYU3Y",
  "osteotomy-arthrodesis",
  "Orthopaedic Surgical Videos",
  "High Tibial Osteotomy",
  9,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "nIpYz3LEB7Q",
  "osteotomy-arthrodesis",
  "Orthopaedic Principles",
  "High Tibial Osteotomy for Medial Compartment OA Knee",
  67,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "C0AF6UTzmts",
  "osteotomy-arthrodesis",
  "Ortho TV : Orthopaedic Video Channel",
  "BAC 2023 : VIDEO TECHNIQUE : HIGH TIBIAL OSTEOTOMY WITH MENISCAL ROOT REPAIR - DR ROSHAN WADE",
  4,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "ENjq5Is94PE",
  "hip-preservation",
  "The Young Orthopod",
  "Femoroacetabular Impingement (FAI) | ANIMATION | BASICS | Femur Anatomy - The Young Orthopod",
  9,
  "The Young Orthopod",
  "c"
 ],
 [
  "b1CdNKnfoog",
  "hip-preservation",
  "Orthobullets",
  "Femoroacetabular Impingement Exam Review - Ernie Sink, MD",
  6,
  "Orthobullets",
  "c"
 ],
 [
  "-W3o_WADI1M",
  "hip-preservation",
  "Nabil Ebraheim",
  "Snapping Hip Syndrome",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "d2VYUaV3W6w",
  "hip-preservation",
  "Orthopaedic Principles",
  "Step-by-Step Approach to Hip Arthroscopy",
  26,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "t_vAT4aKtWY",
  "revision-arthroplasty",
  "Orthobullets",
  "THA Revision Exam Review - Wayne Paprosky, MD",
  28,
  "Orthobullets",
  "c"
 ],
 [
  "5tfhsI4MfOI",
  "revision-arthroplasty",
  "Orthobullets",
  "Acetabular & Femoral Bone Loss Classification, Diagnostic Workup, & Templating - Peter K. Sculco, MD",
  10,
  "Orthobullets",
  "c"
 ],
 [
  "sVkhZySd908",
  "revision-arthroplasty",
  "Orthopaedic Surgical Videos",
  "Total Hip Arthroplasty: Revision of Acetabular and Femoral Components",
  39,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "UQuYq_BeoLs",
  "revision-arthroplasty",
  "Orthopaedic Surgical Videos",
  "Revision Total Hip Replacement",
  13,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "s84ujHkqe3M",
  "revision-arthroplasty",
  "JBJSmedia",
  "Reconstructing Pelvic Discontinuity and Severe Acetabular Bone Loss in Revision Hip Arthroplasty",
  7,
  "JBJSmedia",
  "s"
 ],
 [
  "xkt1NJ1Nr-s",
  "unicompartmental-knee",
  "Orthobullets",
  "Unicompartmental Knee Replacement Exam Review - Mark Pagnano, MD",
  11,
  "Orthobullets",
  "c"
 ],
 [
  "NpbIak62g3E",
  "unicompartmental-knee",
  "Orthopaedic Surgical Videos",
  "Partial Knee Replacement",
  16,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "Rn0Mg_xYqDw",
  "unicompartmental-knee",
  "Orthopaedic Surgical Videos",
  "Biomet Oxford Uni Compartmental Knee Replacement",
  38,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "wDimCIL7iaI",
  "unicompartmental-knee",
  "Orthopaedic Principles",
  "Unicondylar Knee Replacement",
  48,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "NrFHwtLAwFk",
  "hemiarthroplasty",
  "Dr. Vinay Kumar Singh",
  "Hardinge or Lateral Approach Bipolar Hip Hemiarthroplasty (Detailed HD Surgical Video)",
  31,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "skCTi4dZ28M",
  "hemiarthroplasty",
  "Dr. Vinay Kumar Singh",
  "Austin Moore Hip Hemiarthroplasty (Surgical Technique)",
  14,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "8J7v6CDZymQ",
  "hemiarthroplasty",
  "Dr. Vinay Kumar Singh",
  "Shoulder Hemiarthroplasty (Detailed Surgical Technique)",
  38,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "MW8q053-MOs",
  "injections-procedures",
  "Apurv Mehra",
  "Intra-articular shoulder injection",
  4,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "XAh2SjU2luY",
  "injections-procedures",
  "JBJSmedia",
  "Knee Aspiration and Cortisone Injection for the Treatment of Knee Arthritis",
  4,
  "JBJSmedia",
  "s"
 ],
 [
  "OSiPGr-1e9E",
  "injections-procedures",
  "Dr. Vinay Kumar Singh",
  "Subacromial Injection for Shoulder Impingement",
  6,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "rg-jexqdvfw",
  "injections-procedures",
  "Dr. Vinay Kumar Singh",
  "Painfree Intra-articular Injection of Knee",
  4,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "xDePRKeB4kc",
  "shoulder-instability",
  "Nabil Ebraheim",
  "Shoulder Dislocations",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "chK7hTRvacg",
  "shoulder-instability",
  "Nabil Ebraheim",
  "Shoulder Dislocation and Its Types:",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "bC_V5CE7KyQ",
  "shoulder-instability",
  "Nabil Ebraheim",
  "Shoulder Dislocation Anatomy",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "rrO8mOLHq8c",
  "shoulder-instability",
  "Nabil Ebraheim",
  "Shoulder dislocation , Hill Sachs Lesion",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "IDvhOGs_0Tc",
  "shoulder-instability",
  "Ortho TV : Orthopaedic Video Channel",
  "Surgical Video Demonstration of Latarjet Procedure Dr Dipit Sahu",
  11,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "o3bIGZijKzY",
  "rotator-cuff",
  "Nabil Ebraheim",
  "Shoulder Impingement Syndrome",
  11,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "UzeGuzJJGlo",
  "rotator-cuff",
  "Nabil Ebraheim",
  "Internal Impingement of the shoulder",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "AqBynmW7TPg",
  "rotator-cuff",
  "Nabil Ebraheim",
  "Clinical Examination Of Shoulder & Rotator Cuff",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "5FwcAsb8WcE",
  "rotator-cuff",
  "Nabil Ebraheim",
  "Rotator Cuff Tear ,injury",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "3VtAbr5PRoU",
  "rotator-cuff",
  "Orthopaedic Surgical Videos",
  "For Surgical First Assist: Arthroscopic Rotator Cuff Repair",
  56,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "9OOVLyt-gVQ",
  "rotator-cuff",
  "Orthopaedic Surgical Videos",
  "Arthroscopic Rotator Cuff Repair",
  18,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "MVdF_zK4xJA",
  "rotator-cuff",
  "Orthopaedic Principles",
  "Arthroscopic Rotator cuff Repair",
  34,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "Sadt3kF1Nmo",
  "biceps-labrum",
  "Harpreet Singh",
  "Biceps-labral complex pathologies",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "kwzk3kxVLR8",
  "biceps-labrum",
  "Orthopaedic Principles",
  "Distal Biceps Tendon Repair",
  19,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "xn_E_1O6DDs",
  "biceps-labrum",
  "Ortho TV : Orthopaedic Video Channel",
  "SLAP repair By Dr. Roshan Wade",
  8,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "LtEDiTgDw74",
  "shoulder-arthritis",
  "Conceptual Orthopedics",
  "Shoulder arthritis",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "yquGeLIw3n0",
  "shoulder-arthritis",
  "Orthobullets",
  "Total Shoulder Arthroplasty Exam Review - Anthony Romeo, MD",
  24,
  "Orthobullets",
  "c"
 ],
 [
  "UOmkcYUGPuM",
  "shoulder-arthritis",
  "Orthobullets",
  "Reverse Total Shoulder Arthroplasty Exam Review - William N. Levine, MD",
  12,
  "Orthobullets",
  "c"
 ],
 [
  "Z7V-ivbpza4",
  "shoulder-arthritis",
  "Orthopaedic Academy",
  "Shoulder Replacement - What You Need to Know",
  10,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "lEgtZTzO7gw",
  "shoulder-arthritis",
  "Orthopaedic Academy",
  "Reverse Shoulder Arthroplasty for FRCS Ortho Exam | Biomechanics",
  48,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "I_YO2-vXHJs",
  "shoulder-arthritis",
  "Orthopaedic Principles",
  "Reverse Shoulder Arthroplasty for Proximal Humerus Fractures",
  26,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "G2xnUSz0lSE",
  "shoulder-arthritis",
  "Orthopaedic Surgical Videos",
  "Total Shoulder Arthroplasty (Reverse)",
  34,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "0y0kmm1sgRU",
  "shoulder-arthritis",
  "Orthopaedic Principles",
  "Reverse Shoulder Arthroplasty in Fractures- Tips and Tricks",
  27,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "jsAMMmfpKN8",
  "elbow-conditions",
  "Harpreet Singh",
  "Total elbow arthroplasty",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "kAy8q7yJAHM",
  "elbow-conditions",
  "Nabil Ebraheim",
  "Tennis Elbow / Golfer's Elbow",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "CfNIOpRYcNM",
  "elbow-conditions",
  "Nabil Ebraheim",
  "Tennis Elbow - Golfer's Elbow - Anatomy & Treatment",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "omOV_lLKP2c",
  "elbow-conditions",
  "Nabil Ebraheim",
  "Tennis elbow, what is Tennis elbow and why it hurts ? Tennis elbow symptoms, causes and treatment.",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "ODNDNHjthEk",
  "elbow-conditions",
  "Nabil Ebraheim",
  "Tennis Elbow, why it hurts?",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "ulf8hrtlCs8",
  "cruciate-ligaments",
  "Apurv Mehra",
  "ACL",
  4,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "H1wyvX8uYyA",
  "cruciate-ligaments",
  "Orthopaedic Surgical Videos",
  "For Surgical First Assist: Arthroscopic ACL Reconstruction with Hamstring Autograft (Cadaveric)",
  53,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "wbLyrPcVfRY",
  "cruciate-ligaments",
  "Orthopaedic Surgical Videos",
  "ACL Reconstruction Technique: Strategic Tunnel Positioning",
  5,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "6ICB6iIinZ0",
  "cruciate-ligaments",
  "Ortho TV : Orthopaedic Video Channel",
  "ACL Surgery Step-by-Step - DR SACHIN TAPASVI",
  19,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "QviesmjU8Q0",
  "meniscus-knee",
  "Nabil Ebraheim",
  "Knee Pain , Meniscus tear",
  11,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "SnfEmezg7eY",
  "meniscus-knee",
  "Nabil Ebraheim",
  "Knee injury ,Injuries",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "ZtaMlZU27aM",
  "meniscus-knee",
  "Nabil Ebraheim",
  "Knee Pain, Meniscal Tear Diagnosis & MRI",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "S0_EXKytkCA",
  "meniscus-knee",
  "Nabil Ebraheim",
  "Meniscus TEARS",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "P2VcAPn3Ee0",
  "tendo-achilles",
  "Harpreet Singh and Apurv Mehra",
  "Tendo-Achilles tear",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "pyY_Q7YSSBQ",
  "tendo-achilles",
  "Orthopaedic Surgical Videos",
  "Insertional Achilles Tendinosis",
  30,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "DMtUtwEYO94",
  "tendo-achilles",
  "Orthopaedics & Trauma in Youtube",
  "Krackow Suture Technique: Achilles Tendon Rupture Open Repair, Step by Step",
  7,
  "Orthopaedics & Trauma in Youtube",
  "s"
 ],
 [
  "AYmDkI0P2w0",
  "tendo-achilles",
  "Dr. Vinay Kumar Singh",
  "FHL Tendon Transfer For Chronic Achilles Tendon Rupture",
  16,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "VFbe-PhnfJE",
  "patellar-instability",
  "Nabil Ebraheim",
  "Medial Patellofemoral Ligament Of The Knee Anatomy",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "VWAes_OtZWU",
  "patellar-instability",
  "Conceptual Orthopedics",
  "Knee Examination Patellar dislocation by Prof. Dr. Bhasin and Dr. Ashish Taneja",
  7,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "soG-RjRj8wg",
  "patellar-instability",
  "Orthopaedic Principles",
  "Dynamic MPFL Reconstruction",
  27,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "A_R2R1yiDag",
  "patellar-instability",
  "Ortho TV : Orthopaedic Video Channel",
  "MPFL Reconstruction: Surgical Video - Dr. Sachin Tapasvi : ROC 2023",
  9,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "244b3mFTiII",
  "patellar-instability",
  "Ortho TV : Orthopaedic Video Channel",
  "BAC 2025 : MPFL Reconstruction - Dr. K.N Subramaniam",
  40,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "Ul9t9_XWBBo",
  "epicondylitis",
  "Nabil Ebraheim",
  "Tennis Elbow Muscle, Extensor Carpi Radialis Brevis",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "oW3ILA_ask0",
  "epicondylitis",
  "Nabil Ebraheim",
  "Medial Epicondylitis",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "uSHNPJQEs4Q",
  "epicondylitis",
  "Nabil Ebraheim",
  "Tennis Elbow Muscle (ECRB)",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "GFjOWh4p0lw",
  "epicondylitis",
  "Nabil Ebraheim",
  "Tennis Elbow, Extensor Carpi Radialis Brevis",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "mYXf-WrXXWU",
  "collateral-plc",
  "Nabil Ebraheim",
  "Medial Collateral Ligament Of The Knee",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "kyrAO6QolM4",
  "collateral-plc",
  "Orthopaedic Academy",
  "Imaging of Knee (ACL, PCL, Collateral ligaments) - MRI and Xray interpretation",
  15,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "VvnH0P8R2Gc",
  "collateral-plc",
  "Orthopaedic Principles",
  "Posterolateral Corner Reconstruction ( LaPrade Vs Arciero)",
  27,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "yFQjM9b2t0M",
  "collateral-plc",
  "Ortho TV : Orthopaedic Video Channel",
  "Surgical Technique: Don’t Forget about the Posterolateral Corner - Dr. An. Ranawat",
  18,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "s5HqPg_6WOA",
  "tendinopathy-muscle",
  "Nabil Ebraheim",
  "Plantaris Tendon Rupture",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "t0boD9MWRok",
  "tendinopathy-muscle",
  "Nabil Ebraheim",
  "Achilles Tendon rupture ,tear, tendonitis",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "gONIMYDwheY",
  "tendinopathy-muscle",
  "Nabil Ebraheim",
  "Triceps Tendon Rupture",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "TL06H7DgLyU",
  "scapula-slap",
  "Nabil Ebraheim",
  "SLAP Tear",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "iw8iEQfV8Nc",
  "scapula-slap",
  "Nabil Ebraheim",
  "Scapular Winging",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "m5af-WpGyrk",
  "scapula-slap",
  "Nabil Ebraheim",
  "SLAP Tear Diagnosis & Treatment",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "xn-c2goYzLE",
  "sports-examination",
  "Nabil Ebraheim",
  "Shoulder Examination / Subacromial, Cuff",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "BcSYV362CxU",
  "sports-examination",
  "Nabil Ebraheim",
  "Shoulder Examination Inspection & Palpation",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "PCRkXW57Qhs",
  "sports-examination",
  "Nabil Ebraheim",
  "Knee Examination Inspection & Palpation",
  11,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "g-GfDMETaDg",
  "sports-examination",
  "Nabil Ebraheim",
  "Clinical Shoulder Examination and Rotator Cuff Tests Explained",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "XH4bnJcEoq8",
  "spine-anatomy",
  "Nabil Ebraheim",
  "Cervical Spine Anatomy",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "rtPB_-tV4_o",
  "spine-anatomy",
  "Nabil Ebraheim",
  "Cervical Spine Anatomy",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "AWR1M90NG5s",
  "low-back-pain",
  "Nabil Ebraheim",
  "Low Back Pain - Disc Herniation ,Sciatica",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "0Rqc3w5I11Y",
  "low-back-pain",
  "Nabil Ebraheim",
  "Low back pain, Sciatica, Disc Herniation",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "XS2BTLYsn5w",
  "low-back-pain",
  "Nabil Ebraheim",
  "Sciatica",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "QKK4j29zvJ0",
  "low-back-pain",
  "Nabil Ebraheim",
  "Low Back Pain Simple or Complicated",
  11,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "mZb0ivF6-sU",
  "cervical-spine",
  "Jitesh Manghwani",
  "Cervical spine instability",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "trWAE1SU-o4",
  "cervical-spine",
  "Jitesh Manghwani",
  "Cervical spine fractures",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "S03dPVX-I2I",
  "cervical-spine",
  "Orthopaedic Surgical Videos",
  "ACDF (Anterior Cervical Discectomy and Fusion)",
  27,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "xWbNr6AbCnI",
  "cervical-spine",
  "Ortho TV : Orthopaedic Video Channel",
  "Surgical Technique: Anterior Cervical Discectomy and Fusion - Dr Amrithlal A Mascarenhas",
  13,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "ufGPrcVcEYw",
  "cervical-spine",
  "Ortho TV : Orthopaedic Video Channel",
  "Surgical Technique : Anterior Cervical Discectomy and Fusion - Dr Amrithlal",
  13,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "W5oPXkFUDEU",
  "thoracolumbar-fractures",
  "Jitesh Manghwani",
  "Osteoporotic spine fractures (DNB past paper)",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "ryjlG6OGbcE",
  "thoracolumbar-fractures",
  "Ortho TV : Orthopaedic Video Channel",
  "Pedicle screw insertion technique - How to get it right 100 percent in first go - Dr Tarun Dushad",
  8,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "QkprtG-rYPc",
  "lumbar-degenerative",
  "Nabil Ebraheim",
  "Neurological Evaluation Of The Lumbar Nerve Roots",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "GlcAW5A32jI",
  "lumbar-degenerative",
  "Nabil Ebraheim",
  "Low Back Pain & Disc Herniation",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "6F9cRTzvWOU",
  "lumbar-degenerative",
  "Nabil Ebraheim",
  "Lumbar Spinal Canal Stenosis, lowback pain",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "aQyhj9V8UxE",
  "lumbar-degenerative",
  "Nabil Ebraheim",
  "Lumbar Spinal Stenosis",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "wT4pWk_Qxow",
  "spine-tb",
  "Apurv Mehra",
  "Pott's spine",
  7,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "6XZFdyhvjr0",
  "spine-tb",
  "Ortho TV : Orthopaedic Video Channel",
  "Spinal Tuberculosis - Posterior Decompression & Fixation - How to get it right - Dr Vikas Tandon",
  9,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "EWQbKmq__MA",
  "spinal-deformity",
  "Orthobullets",
  "Current New Scoliosis Surgical Management Techniques - Suken H. Shah, MD, MHCDS",
  10,
  "Orthobullets",
  "c"
 ],
 [
  "9UrFp6sH2nI",
  "spinal-deformity",
  "Orthobullets",
  "Congenital Kyphosis - Lindsay Andras, MD, Patrick J Cahill, MD, Moyo Kruyt, MD PhD, John Smith, MD",
  6,
  "Orthobullets",
  "c"
 ],
 [
  "mm-IzsQ49vI",
  "spinal-deformity",
  "Orthobullets",
  "Management of Kyphosis with TGR - Laurel Blakemore, MD (ICEOS 2019)",
  7,
  "Orthobullets",
  "c"
 ],
 [
  "GSUhl_K7G9w",
  "spinal-deformity",
  "Orthobullets",
  "Thoracic Kyphosis w/ Growth Friendly Implant Magnetically Controlled Growing Rod - Ron El-Hawary, MD",
  9,
  "Orthobullets",
  "c"
 ],
 [
  "hZ3xs2VDFXg",
  "spinal-deformity",
  "Orthopaedic Surgical Videos",
  "Posterior Spinal Fusion and Instrumentation for Adolescent Idiopathic Scoliosis",
  6,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "lmb1zw_hjFM",
  "spinal-deformity",
  "Orthopaedic Principles",
  "Surgical correction of Idiopathic Scoliosis",
  52,
  "Orthopaedic Principles",
  "s"
 ],
 [
  "mn5oS21Li8o",
  "spinal-deformity",
  "Ortho TV : Orthopaedic Video Channel",
  "ASSICON Surgical Suite : Scoliosis Posterior correction and fusion - Dr. Dhiraj Sonawane",
  15,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "SDWHtEBwfGA",
  "spinal-cord-injury",
  "Nabil Ebraheim",
  "Spinal Cord Injury, Detailed",
  13,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "UUq3XfhBZfQ",
  "spinal-cord-injury",
  "Nabil Ebraheim",
  "Spinal Cord injury , Examination & Evaluation",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "8nhx_CumPj0",
  "spinal-cord-injury",
  "Nabil Ebraheim",
  "Spinal Cord Injury Complete Or Incomplete",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "aiMEniJHuOE",
  "spinal-cord-injury",
  "Nabil Ebraheim",
  "Compression of the Spinal Cord & Hand Function",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "sHdAGSa1Opc",
  "spondylolisthesis",
  "Nabil Ebraheim",
  "Spondylolysis,Spondylolisthesis,Spondylitis&Spondylosis-EverythingYou Need To Know-Dr.Nabil Ebraheim",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "GRABFu_peYQ",
  "spondylolisthesis",
  "Nabil Ebraheim",
  "Low Back pain, Spondylolysis, Spondylolisthesis, Spondylitis Spondylosis- confusing spine names",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "qzCeVFxyU6Y",
  "cervical-myelopathy",
  "Conceptual Orthopedics",
  "Cervical Myelopathy Explained by Dr. Jitesh Manghwani",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "D4rbSqagXeo",
  "spine-infection-tumour",
  "Conceptual Orthopedics",
  "Spinal Metastasis Explained | Classification, Diagnosis & Management | Dr. Jitesh Manghwani",
  8,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "S1Z440vimTE",
  "spine-instrumentation",
  "Ortho TV : Orthopaedic Video Channel",
  "BASIC SPINE SURGERY FOR ORTHOPODS - Pedicle Screw Insertion Technique - Dr Tarun Dushad",
  8,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "hU7U0YBfOOM",
  "hand-infections",
  "OrthoClips",
  "Current trends in hand infection management",
  15,
  "OrthoClips",
  "c"
 ],
 [
  "t-91DmYFk58",
  "hand-infections",
  "Conceptual Orthopedics",
  "Hand infection by Prof. Dr. Anil Dhal",
  14,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "Z7PPnPBZqj0",
  "hand-infections",
  "Dr. Vinay Kumar Singh",
  "How to Drain a Felon (Pulp Space Infection)",
  5,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "DuyO3IEkSi0",
  "dequervain-trigger",
  "Nabil Ebraheim",
  "De Quervain's Syndrome",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Ej8FwzKnmHo",
  "dequervain-trigger",
  "Nabil Ebraheim",
  "Trigger Finger & Trigger Thumb",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "85n5Bv0n77Y",
  "dequervain-trigger",
  "Nabil Ebraheim",
  "Trigger Finger and trigger thumb",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "lfe4TfpbAfk",
  "dequervain-trigger",
  "Nabil Ebraheim",
  "De Quervain's Syndrome ,Wrist tendonitis",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "8TfzEMlDtyk",
  "dequervain-trigger",
  "Dr. Vinay Kumar Singh",
  "De Quervain's Tenosynovitis Injection Technique",
  4,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "CyM9iLLYY6k",
  "extensor-tendon",
  "Nabil Ebraheim",
  "Boutonniere Deformity",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "ncGPMKpKTv8",
  "extensor-tendon",
  "Nabil Ebraheim",
  "Boutonniere Deformity",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "rdQYUKXF2_8",
  "extensor-tendon",
  "Dr. Vinay Kumar Singh",
  "Boutonniere Deformity Correction by Central Slip Reconstruction using FDS Tendon Slip",
  21,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "aO8pDAJ4skY",
  "brachial-plexus",
  "Ravinder Dimri",
  "Thoracic outlet syndrome",
  13,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "KlNAlkV2tME",
  "brachial-plexus",
  "Orthopaedic Surgical Videos",
  "Brachial Plexus Supra-clavicular Anatomy: A Cadaveric and Intra-operative Correlation",
  13,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "tjyU55ilshQ",
  "nerve-compression",
  "Nabil Ebraheim",
  "Carpal Tunnel Syndrome",
  13,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "OrGinYByH6Q",
  "nerve-compression",
  "Nabil Ebraheim",
  "Median nerve injury, causes, symptoms, diagnosis and treatment. Carpal tunnel syndrome diagnosis.",
  14,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "qRqZiEUyw_8",
  "nerve-compression",
  "Nabil Ebraheim",
  "Carpal Tunnel Injection",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Ys2HZ1O2dZE",
  "nerve-compression",
  "Nabil Ebraheim",
  "Carpal Tunnel Syndrome symptoms and treatment",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "ShNyBmLvpIU",
  "nerve-compression",
  "Orthopaedic Surgical Videos",
  "Open Carpal Tunnel Release",
  19,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "owI-aWBeKjE",
  "nerve-compression",
  "Dr. Vinay Kumar Singh",
  "Carpal Tunnel Decompression in 5 minutes (Detailed HD Surgical Video)",
  9,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "-MB-TvmAIK8",
  "nerve-compression",
  "Dr. Vinay Kumar Singh",
  "Cubital Tunnel Decompression or Ulnar Nerve Release (Detailed Surgical HD Video)",
  7,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "IzOIHLR-MBU",
  "hand-conditions",
  "R K Dimri and Apurv Mehra",
  "Tenodesis explained",
  6,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "AGYm3CJ69n0",
  "hand-conditions",
  "Ortho TV : Orthopaedic Video Channel",
  "How I perform a Trigger Finger Release Dr Nikita Shetty",
  6,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "n9XzXkrDeuU",
  "hand-conditions",
  "Dr. Vinay Kumar Singh",
  "Trigger Finger Injection Technique",
  7,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "yVUxWKtRtGo",
  "hand-conditions",
  "Dr. Vinay Kumar Singh",
  "Trigger Finger Release",
  5,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "x7LNW7hOIds",
  "tendon-transfers",
  "Orthobullets",
  "Pro: I Might Consider A Nerve Transfer: Let Me Tell You When - Mark Rekant, MD",
  5,
  "Orthobullets",
  "c"
 ],
 [
  "gTsSTd37Jhw",
  "tendon-transfers",
  "Ortho TV : Orthopaedic Video Channel",
  "Tendon Transfer for Radial Nerve Palsy",
  10,
  "Ortho TV : Orthopaedic Video Channel",
  "s"
 ],
 [
  "yJE8T_cwoHA",
  "dupuytren",
  "Orthobullets",
  "Collagenase for Dupuytren Contracture - Mark Rekant, MD",
  15,
  "Orthobullets",
  "c"
 ],
 [
  "4PM8y7wU8m0",
  "dupuytren",
  "Orthopaedic Academy",
  "Dupuytren Disease/Contracture | Palmar Fascia | Bands & Cords. Orthopaedic Academy",
  34,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "I_0Bnaf9vNU",
  "dupuytren",
  "Dr. Vinay Kumar Singh",
  "Dupuytren's Contracture Release (Partial Fasciectomy, Detailed HD Video)",
  12,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "9qJhma1gGp8",
  "hand-tumours",
  "Nabil Ebraheim",
  "Ganglion Cyst Wrist",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "9QahuFXXuq4",
  "heel-pain",
  "Nabil Ebraheim",
  "Interdigital Neuroma Morton's Neuroma",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "7jFEMY7oCc0",
  "heel-pain",
  "Nabil Ebraheim",
  "Morton's Neuroma",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "_BsXCCxYI3I",
  "heel-pain",
  "Nabil Ebraheim",
  "The Baxter's Nerve and plantar fasciitis",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Czx-Rk6LTwI",
  "heel-pain",
  "Nabil Ebraheim",
  "Morton's Neuroma , Interdigital Neuroma",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "fcOtImRkqxo",
  "hallux-valgus",
  "Nabil Ebraheim",
  "Bunions Types",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "IS7z95QLozc",
  "hallux-valgus",
  "Nabil Ebraheim",
  "Types of Bunions: Hallux Valgus, Tailor’s Bunion, and Dorsal Bunion Explained",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "nE3W5Fa6t98",
  "hallux-valgus",
  "Orthopaedics & Trauma in Youtube",
  "Bunion Surgery: How to Choose the Right Operation (Chevron, Scarf, Lapidus, MIS)",
  10,
  "Orthopaedics & Trauma in Youtube",
  "s"
 ],
 [
  "W1fgx8E2UuE",
  "hallux-valgus",
  "Dr. Vinay Kumar Singh",
  "Hallux Valgus (Bunion) Correction-Scarf Osteotomy (Detail Surgical Video)",
  26,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "yiqEEmpAc00",
  "hallux-valgus",
  "Orthopaedic Surgical Videos",
  "Flatfoot (PCFD) with Bunion (Hallux Valgus) Reconstruction",
  36,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "z8LRW0FGHJE",
  "planus-cavus",
  "Orthobullets",
  "The Cavus Foot: A Deformity That May Need Treatment & What I Do & When I Do It - Keith L. Wapner, MD",
  8,
  "Orthobullets",
  "c"
 ],
 [
  "RS5ys2g89F0",
  "planus-cavus",
  "Orthopaedic Surgical Videos",
  "Cavus Foot: Part 1 Superficial and Deep Plantar Medial Release",
  5,
  "Orthopaedic Surgical Videos",
  "s"
 ],
 [
  "ysx-FT6fllA",
  "ankle-arthritis",
  "Nabil Ebraheim",
  "Ankle Arthritis",
  8,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "OtA-3Uoa1ic",
  "ankle-arthritis",
  "Dr. Vinay Kumar Singh",
  "Ankle Fusion or Arthrodesis",
  21,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "_q6HFpZVDCI",
  "foot-drop",
  "Nabil Ebraheim",
  "Foot Drop Peroneal Nerve Injury",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "J7-L9MFRXD8",
  "foot-drop",
  "Nabil Ebraheim",
  "Foot Drop, Peroneal Nerve Injury",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "DnBJhTfUVgs",
  "foot-drop",
  "Nabil Ebraheim",
  "Foot Drop, peroneal nerve Injury",
  7,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "1e_hrp8pswo",
  "foot-drop",
  "Nabil Ebraheim",
  "Common Foot & Ankle Tendon Transfers",
  6,
  "Nabil Ebraheim",
  "s"
 ],
 [
  "3pzAATQtXnE",
  "foot-drop",
  "Orthopaedics & Trauma in Youtube",
  "Anterior Transfer of the Posterior Tibial Tendon Through the Interosseous Membrane.",
  3,
  "Orthopaedics & Trauma in Youtube",
  "s"
 ],
 [
  "EXmmUohZpTI",
  "foot-drop",
  "Dr. Vinay Kumar Singh",
  "Tendon Transfer for Footdrop (Bridle Procedure)",
  42,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "MJ-5YXGW7V4",
  "osteochondral-talus",
  "Orthopaedic Academy",
  "Ankle Arthroscopy: Applications, Setup, Positioning, Portal Placement, and Examination",
  11,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "ak3PUeSGt8E",
  "septic-arthritis",
  "Ravinder Dimri",
  "Septic arthritis",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "W_sosC1WlVI",
  "septic-arthritis",
  "Conceptual Orthopedics",
  "Septic Arthritis by Prof. Dr. Ravinder Dimri",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "9YhcfGVgKZw",
  "septic-arthritis",
  "Orthobullets",
  "Hip Septic Arthritis Exam Review - Michael Glotzbecker, MD",
  24,
  "Orthobullets",
  "c"
 ],
 [
  "BnAgU0nuftE",
  "septic-arthritis",
  "Conceptual Orthopedics",
  "Septic Arthritis by Dr Ravinder Dimri",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "qvP6v6zC_bE",
  "osteomyelitis",
  "Nabil Ebraheim",
  "Osteomyelitis Bone Infection",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "lDbcj9dtr4Q",
  "osteomyelitis",
  "Orthobullets",
  "Pediatric Osteomyelitis Exam Review - Lindsay Andras, MD",
  19,
  "Orthobullets",
  "c"
 ],
 [
  "mCOky-4QCUo",
  "osteomyelitis",
  "Conceptual Orthopedics",
  "Chronic Osteomyelitis by Prof. Dr. Sudhir Kumar & Dr. Apurv Mehra - Conceptual Orthopedics",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "yw5BjIadcEc",
  "osteomyelitis",
  "OrthoClips",
  "Chronic osteomyelitis",
  12,
  "OrthoClips",
  "c"
 ],
 [
  "GX_Z6Q8lN8k",
  "bone-joint-tb",
  "Conceptual Orthopedics",
  "Podcast: National Recommendations for Osteoarticular Tuberculosis",
  20,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "GUo2hU0-TsI",
  "bone-joint-tb",
  "Conceptual Orthopedics",
  "Tuberculosis of Spine | A Quick Clinicoradiological Recap",
  9,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "vV1npy6tY8c",
  "bone-joint-tb",
  "Conceptual Orthopedics",
  "TB Spine -Prof S M Tuli -Father of Bone and Joint Tuberculosis",
  15,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "NYY2Dndu9Gk",
  "bone-joint-tb",
  "Conceptual Orthopedics",
  "Podcast: Q & A on Tuberculosis with Prof.Dr.S.M Tuli",
  61,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "GdnQH28fBj8",
  "necrotising-infections",
  "Nabil Ebraheim",
  "Necrotizing Fasciitis .",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "DYktrffWlHY",
  "necrotising-infections",
  "Nabil Ebraheim",
  "Necrotizing Fasciitis",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "fxDm4peTYCQ",
  "necrotising-infections",
  "Nabil Ebraheim",
  "Difficult Necrotizing Fasciitis Part II",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "Ltouyk_AxWg",
  "necrotising-infections",
  "Orthopaedic Academy",
  "Severe soft tissue infections - Necrotising Fasciitis | Gas Gangrene | LRINEC Score",
  36,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "kkOQ3RbJm14",
  "rickets-endemic",
  "Nabil Ebraheim",
  "Vitamin D . Rickets",
  9,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "vlkJjVEItNE",
  "diabetic-foot",
  "Orthopaedic Academy",
  "Diabetic and Charcot Foot | Neuropathy | Monofilament Test | ABPI | Ulcer Management | NICE Guidance",
  35,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "wF22kk-_Mfs",
  "diabetic-foot",
  "Conceptual Orthopedics",
  "Charcot Arthropathy Overview by Dr Anuj Chawla",
  8,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "nNCUFdNYJGY",
  "polio",
  "Conceptual Orthopedics",
  "Polio by Dr. Faheem Kotekar",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "L9mo4IM7fZs",
  "bone-tumours",
  "Vivek Verma and Apurv Mehra",
  "Bone tumours",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "c-oiSdxowvs",
  "bone-tumours",
  "Vivek Jain",
  "Proximal humerus tumours",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "FnPFD8GiHs8",
  "tumour-like-lesions",
  "Nabil Ebraheim",
  "Fibrous Dysplasia",
  5,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "dw6uvdF5r_M",
  "tumour-like-lesions",
  "Nabil Ebraheim",
  "Bone Cyst ,Unicameral Bone Cyst - Everything You Need To Know - Dr. Nabil",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "JTsoJbm_qbg",
  "tumour-like-lesions",
  "Nabil Ebraheim",
  "Metastatic Tumors Of The Spine",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "AfCQYMeg7yM",
  "giant-cell-tumour",
  "Nabil Ebraheim",
  "Chondroblastoma",
  4,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "AesVIyef6HQ",
  "soft-tissue-sarcoma",
  "Conceptual Orthopedics",
  "Soft Tissue Sarcoma By Dr. Vivek Verma",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "Th2zROyFgHM",
  "myeloma-marrow",
  "Nabil Ebraheim",
  "Multiple Myeloma",
  10,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "vBCeIaH90K8",
  "myeloma-marrow",
  "Conceptual Orthopedics",
  "The Commonest Bone Cancer - Multiple Myeloma Presentation & Diagnosis",
  13,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "PLew72aUsC8",
  "myeloma-marrow",
  "Conceptual Orthopedics",
  "Multiple Myeloma A Must-Know Topic For Exam",
  13,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "xFyO24K5GhI",
  "amputations",
  "The Young Orthopod",
  "Amputation Principles | ANIMATION | BASICS | NEET PG | Amputee - The Young Orthopod",
  6,
  "The Young Orthopod",
  "c"
 ],
 [
  "kiNk-Fbto2U",
  "amputations",
  "Orthopaedic Academy",
  "Principles of Limb Amputations | Energy Consumption - The FRCS Exam Answer",
  26,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "_pU7ANghbsI",
  "amputations",
  "Orthopaedics & Trauma in Youtube",
  "Below-Knee (Transtibial) Amputation: Long Posterior Flap (Burgess) Technique — Step by Step",
  8,
  "Orthopaedics & Trauma in Youtube",
  "s"
 ],
 [
  "GOOQtCXUbic",
  "amputations",
  "Orthopaedics & Trauma in Youtube",
  "Below-Knee (Transtibial) Amputation: Long Posterior Flap Technique, Step by Step",
  5,
  "Orthopaedics & Trauma in Youtube",
  "s"
 ],
 [
  "zk11lQqc8qY",
  "amputations",
  "Dr. Vinay Kumar Singh",
  "Below Knee Amputation with Skew Flap (Detailed HD Video)",
  15,
  "Dr. Vinay Kumar Singh",
  "s"
 ],
 [
  "F9CO13nU3_o",
  "rehab-principles",
  "Conceptual Orthopedics",
  "Choosing the RIGHT Walking Aid Explained by Prof. Dr. Anil Dhal",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "u1YVGzRqEZI",
  "thesis-research",
  "Nabil Ebraheim",
  "Spondylolysis, Spondylolisthesis, Spondylitis Spondylosis-Everything Need To Know",
  6,
  "Nabil Ebraheim",
  "c"
 ],
 [
  "pPQjl4PLgng",
  "thesis-research",
  "Conceptual Orthopedics",
  "Thesis Topics of Orthopedics by Dr. Ravinder Dimri & Dr. Harpreet Singh",
  12,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "EpTjyBcM58I",
  "thesis-research",
  "Orthopaedic Academy",
  "Statistics, Data, and Research Methodology for Orthopaedics - Part 1",
  32,
  "Orthopaedic Academy",
  "c"
 ],
 [
  "_NVQQADNs4c",
  "examination-skills",
  "Apurv Mehra",
  "Clinical examination of the hip",
  9,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "LtjDiYOMX3k",
  "examination-skills",
  "Harpreet Singh and Apurv Mehra",
  "Clinical examination of the knee",
  7,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "CCi7e6JoWgU",
  "examination-skills",
  "Apurv Mehra",
  "Palpating and marking bony landmarks",
  10,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "VoAzwb59HYI",
  "osce-viva",
  "Shailesh Pai",
  "OSCE: upper limb trauma",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "fx9P3VAoW4c",
  "osce-viva",
  "Harpreet Singh",
  "DNB OSCE: shoulder and elbow",
  11,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "TNrXxAnDRFQ",
  "osce-viva",
  "Anuj Chawla",
  "Unlocking DNB OSCE practicals",
  14,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "t0Hp4YUzDA4",
  "osce-viva",
  "Shailesh Pai",
  "DNB May 2024 theory paper: trauma questions",
  12,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "9gEY3PV3IGg",
  "osce-viva",
  "Conceptual Orthopedics",
  "DNB OSCE Feb 2024 Exam RECALL",
  32,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "tdgKoh7RkXM",
  "osce-viva",
  "Conceptual Orthopedics",
  "OSCE - Lower Limb Trauma Examination - Conceptual Orthopedics",
  12,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "w8w6CnIBYmI",
  "exam-cases",
  "Conceptual Orthopedics",
  "Short Case - Knee Discussion_Prof. Dr. Anil Dhal",
  12,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "pOrpQX_rPPM",
  "residency-skills",
  "Apurv Mehra",
  "9 rules of residency",
  19,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "ybshjBzX9-s",
  "residency-skills",
  "Apurv Mehra",
  "Bandages: the essentials",
  8,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "cEYP4oQS6l4",
  "residency-skills",
  "Apurv Mehra",
  "Steps for scrubbing before surgery",
  9,
  "Conceptual Orthopedics",
  "c"
 ],
 [
  "67vHigFcQ9w",
  "residency-skills",
  "Apurv Mehra",
  "Pressure ulcer and wound care",
  9,
  "Conceptual Orthopedics",
  "c"
 ]
]
  // Added for the Paper III question topics.
  Object.assign(channels, {
    "James C. Wittig, MD": "https://www.youtube.com/@drjameswittig",
    "Dr.G Bhanu Prakash Animated Medical Videos": "https://www.youtube.com/@doctorbhanuprakash",
    "Jerad Gardner, MD": "https://www.youtube.com/@JMGardnerMD",
    "URMC MSK": "https://www.youtube.com/@urmcmsk1971",
    "RadioGyan - Radiology Made Easy!": "https://www.youtube.com/@RadioGyan",
    "Pixorize": "https://www.youtube.com/@Pixorize",
    "Dr Jagandeep S. Virk - Bone Cancer Specialist": "https://www.youtube.com/@drjagandeeps.virk-bonecanc502",
    "The OrthOncology Clinic | Dr Srimanth B S": "https://www.youtube.com/@TheOrthOncologyClinic",
    "Orthopaedic Clinics": "https://www.youtube.com/@orthopaedicclinics9766",
    "ASRAM Hospital": "https://www.youtube.com/@Asramhospital",
    "Dr. Tushar Mehta": "https://www.youtube.com/@DrTusharMehta",
    "sqadia.com": "https://www.youtube.com/@Sqadiacom",
    "Osteogenesis Imperfecta Foundation": "https://www.youtube.com/@OIFoundation",
    "Lewis Hassell": "https://www.youtube.com/@LewisHassell-OPEN",
    "Advance Hospitals": "https://www.youtube.com/@AdvanceHospitals",
    "Dr Sameer Desai": "https://www.youtube.com/@DrSameerDesai",
    "Prof. Dr. Anisuddin Bhatti": "https://www.youtube.com/@ProfDrAnisuddinBhatti",
    "The AMSSM": "https://www.youtube.com/@TheAMSSM",
    "Med Vids Made Simple": "https://www.youtube.com/@MedVidsMadeSimple",
    "Dr. David Geier": "https://www.youtube.com/@DrDavidGeier",
    "GK Hand Surgery": "https://www.youtube.com/@GKHandSurgery",
    "Conceptual Minds": "https://www.youtube.com/@ConceptualMinds009",
    "RxDx : Orthopedic Residency": "https://www.youtube.com/@RxDxOrthopedicResidency",
    "Ortho Implants For Life": "https://www.youtube.com/@OrthoImplantsForLife",
    "Prosthohub": "https://www.youtube.com/@Prosthohub",
    "The Achiever's Edge By Dr Sandeep Sharma": "https://www.youtube.com/@drsandeepsharma1088",
    "British Orthopaedic Foot & Ankle Society": "https://www.youtube.com/@bofas_uk",
    "NewYorkOrtho": "https://www.youtube.com/@NewYorkOrtho"
  })
  rows.push(
    ["TRz2xskzbKk","osteosarcoma-ewing","James C. Wittig","Ewing sarcoma and other small round blue cell tumours",80,"James C. Wittig, MD","c"],
    ["qcPG7PSmPFg","osteosarcoma-ewing","James C. Wittig","Osteosarcoma and other malignant bone forming tumours",59,"James C. Wittig, MD","c"],
    ["gqGrgeyxB8s","osteosarcoma-ewing","Dr.G Bhanu Prakash Animated Medical Videos","Osteosarcoma",14,"Dr.G Bhanu Prakash Animated Medical Videos","c"],
    ["Z1ARGppMB7g","cartilage-tumours","James C. Wittig","Chondrosarcoma",71,"James C. Wittig, MD","c"],
    ["KJSwR1cDkBU","cartilage-tumours","Andrew Rosenberg","Chondrosarcoma versus enchondroma: pathology",28,"Jerad Gardner, MD","c"],
    ["DqIV2LzPJVc","cartilage-tumours","Vivek Verma","Enchondroma",7,"Conceptual Orthopedics","c"],
    ["LsxSUujmDrI","tumour-radiology","URMC MSK","Imaging of bone tumours",60,"URMC MSK","c"],
    ["otDM3-fHnzc","tumour-radiology","Venkatesh Manchikanti","Imaging of bone tumours: key concepts",47,"RadioGyan - Radiology Made Easy!","c"],
    ["nS6TLBakCaU","tumour-staging-biopsy","Vivek Verma","Biopsy: principles and techniques",13,"Conceptual Orthopedics","c"],
    ["Ofhp1CplgOg","tumour-staging-biopsy","OrthopaedicsPG","Bone tumour staging: Enneking and AJCC",9,"OrthopaedicsPG","c"],
    ["YxfXwlsuj34","tumour-staging-biopsy","OrthopaedicsPG","Principles of biopsy in bone tumours",8,"OrthopaedicsPG","c"],
    ["F4OdXzSVLFo","tumour-staging-biopsy","Orthopaedic Academy","Principles of orthopaedic oncology and bone tumours",66,"Orthopaedic Academy","c"],
    ["gGn3XhZBSQA","benign-bone-tumours","Nabil Ebraheim","Osteoid osteoma",6,"Nabil Ebraheim","c"],
    ["i0P39a0x3WQ","benign-bone-tumours","Pixorize","Osteoid osteoma versus osteoblastoma",9,"Pixorize","c"],
    ["FjaO83mbiB0","limb-salvage","Jagandeep S. Virk","Limb salvage surgery: principles and challenges",23,"Dr Jagandeep S. Virk - Bone Cancer Specialist","c"],
    ["rhHxZfttnss","limb-salvage","Amit Gupta","Limb salvage after malignant tumour resection",4,"Ortho TV : Orthopaedic Video Channel","c"],
    ["ON2--k_9hVI","giant-cell-tumour","Raja Bhaskara Rajasekaran","Giant cell tumour of bone: clinical considerations",19,"Ortho TV : Orthopaedic Video Channel","c"],
    ["XD75Ibjd4SA","giant-cell-tumour","The OrthOncology Clinic | Dr Srimanth B S","Giant cell tumour: diagnosis and treatment",20,"The OrthOncology Clinic | Dr Srimanth B S","c"],
    ["ukCYGB3K728","tb-hip-knee","Rajesh Malhotra","Evaluation and management of the tubercular hip",21,"Ortho TV : Orthopaedic Video Channel","c"],
    ["-YJEpof1mmE","tb-hip-knee","Gopakumar TS","Tuberculosis of the hip joint",20,"Orthopaedic Clinics","c"],
    ["j3jVtc-HoBc","tb-hip-knee","Vijay Shankar","Tuberculosis of the knee",32,"ASRAM Hospital","c"],
    ["0rA0fMlOwZ0","tb-hip-knee","Tushar Mehta","Triple deformity of the knee",7,"Dr. Tushar Mehta","c"],
    ["SN63yWUsMFA","synovial-disorders","Nabil Ebraheim","Pigmented villonodular synovitis",6,"Nabil Ebraheim","c"],
    ["gaAj73QEYi0","synovial-disorders","Orthopaedics & Trauma in Youtube","Pigmented villonodular synovitis",9,"Orthopaedics & Trauma in Youtube","c"],
    ["bHe_tYxtm54","synovial-disorders","sqadia.com","Synovial chondromatosis",14,"sqadia.com","c"],
    ["MRCT8ervOvQ","synovial-disorders","Zero To Finals","Popliteal (Baker) cyst",6,"Zero To Finals","c"],
    ["nwLrluPhPsY","rare-bone-disorders","Osteogenesis Imperfecta Foundation","Melorheostosis: the genes behind the dripping candle wax",18,"Osteogenesis Imperfecta Foundation","c"],
    ["-Cerxlxau38","rare-bone-disorders","Lewis Hassell","Ochronosis and alkaptonuria",8,"Lewis Hassell","c"],
    ["ll4kXxH3Tbs","rare-bone-disorders","Advance Hospitals","Gorham-Stout disease (vanishing bone)",4,"Advance Hospitals","c"],
    ["Z6sFj7tOjr8","contractures","Sameer Desai","Quadriceps contracture: modified Thompson approach",5,"Dr Sameer Desai","s"],
    ["2u50Uyi-T0s","contractures","Andy Williams","The stiff knee",15,"Ortho TV : Orthopaedic Video Channel","c"],
    ["ZJ6toDzDXV4","contractures","Anisuddin Bhatti","Post-polio deformity: principles of reconstruction",68,"Prof. Dr. Anisuddin Bhatti","c"],
    ["CbjUqu5eshk","frozen-shoulder","Praveen Sa","Adhesive capsulitis: unlocking the stiff shoulder",39,"Ortho TV : Orthopaedic Video Channel","c"],
    ["hfa87sqhWQA","frozen-shoulder","The AMSSM","Adhesive capsulitis lecture",51,"The AMSSM","c"],
    ["V-NDGbaOtUo","frozen-shoulder","JJ Medicine","Frozen shoulder: stages and treatment",9,"JJ Medicine","c"],
    ["JfqJC8jI7gE","cartilage-ocd","Med Vids Made Simple","Osteochondritis dissecans of the knee",9,"Med Vids Made Simple","c"],
    ["uo_TTWvE_bc","cartilage-ocd","David Geier","Cartilage injury and osteochondral transfer",5,"Dr. David Geier","c"],
    ["4IU7QCsKNxI","congenital-hand","GK Hand Surgery","Radial club hand: clinical features and classification",24,"GK Hand Surgery","c"],
    ["Fk1pwhmZXfI","congenital-hand","GK Hand Surgery","Congenital syndactyly: the basics",25,"GK Hand Surgery","c"],
    ["2toAbtsNZTQ","congenital-hand","Orthopaedic Principles","Congenital deformities of the upper limb",47,"Orthopaedic Principles","c"],
    ["6NEntVkygLk","connective-tissue","Orthopaedic Principles","Osteogenesis imperfecta",41,"Orthopaedic Principles","c"],
    ["mGsbdz_NbNY","connective-tissue","Conceptual Minds","Osteogenesis imperfecta: features and management",7,"Conceptual Minds","c"],
    ["KzynlHFUsp4","uncommon-infections","sqadia.com","Brucellosis",48,"sqadia.com","c"],
    ["4XPwOZVlALc","leprosy","GK Hand Surgery","The hand in leprosy: nerves and treatment options",22,"GK Hand Surgery","c"],
    ["w9Pk1plnhA8","leprosy","RxDx : Orthopedic Residency","Peripheral neuropathy and deformities in leprosy",22,"RxDx : Orthopedic Residency","c"],
    ["i2n5ITVvEpI","volkmann","GK Hand Surgery","Volkmann ischaemic contracture",10,"GK Hand Surgery","c"],
    ["i9PsRZciUwg","volkmann","John Mukhopadhaya","Volkmann ischaemic contracture: postgraduate class",58,"Ortho TV : Orthopaedic Video Channel","c"],
    ["A9qFA9FFI58","implants-devices","Ortho Implants For Life","Why plates, screws and nails fail",5,"Ortho Implants For Life","c"],
    ["JSBF2UyaxBc","implants-devices","Prosthohub","Implant failure and management, part 1",17,"Prosthohub","c"],
    ["X-eI5R-ntoU","metabolic-bone","Dr.G Bhanu Prakash Animated Medical Videos","Osteomalacia",16,"Dr.G Bhanu Prakash Animated Medical Videos","c"],
    ["ZkJTVrejVJQ","metabolic-bone","Sandeep Sharma","Rickets: a quick review",20,"The Achiever's Edge By Dr Sandeep Sharma","c"],
    ["AN04qRsybYY","nf-cpt","Orthopaedic Principles","Congenital pseudarthrosis of the tibia",37,"Orthopaedic Principles","c"],
    ["EQclTJVejEA","nf-cpt","Faheem Kotekar","Congenital pseudarthrosis of the tibia: short review",6,"Conceptual Orthopedics","c"],
    ["k3TfvW85jM8","flatfoot-coalition","Vincent Mosca","Management of congenital vertical talus",59,"Ortho TV : Orthopaedic Video Channel","c"],
    ["1ZyGIF6dlCc","skeletal-dysplasia","Ortho TV : Orthopaedic Video Channel","Approach to skeletal dysplasia",51,"Ortho TV : Orthopaedic Video Channel","c"],
    ["iHq03MZQvls","rheumatoid-hand-thumb","Ravinder Dimri","The rheumatoid hand",9,"Conceptual Orthopedics","c"],
    ["N7p38uub8W8","rheumatoid-hand-thumb","GK Hand Surgery","Swan neck deformity: causes and treatment",21,"GK Hand Surgery","c"],
    ["KJ500qgZpJM","orthoses-prosthetics","Amit Sharma","Splints and traction",44,"Ortho TV : Orthopaedic Video Channel","c"],
    ["Hl5DpQfUPaw","orthoses-prosthetics","British Orthopaedic Foot & Ankle Society","Principles of orthoses, prostheses and shoe wear",49,"British Orthopaedic Foot & Ankle Society","c"],
    ["7ReW3mMPl8U","hallux-valgus","Anuj Chawla","Hallux valgus",14,"Conceptual Orthopedics","c"],
    ["1zK7uBZAZdI","hallux-valgus","NewYorkOrtho","Hallux valgus: board review",21,"NewYorkOrtho","c"]
  )
  // Added for the Paper III question topics: neurogenic bladder.
  Object.assign(channels, {
    "The Miami Project and The Buoniconti Fund": "https://www.youtube.com/@themiamiprojectandthebuoni3944"
  })
  rows.push(
    ["JUk2m0Qa21g","paraplegia-care","Osmosis from Elsevier","Neurogenic bladder",8,"Osmosis from Elsevier","c"],
    ["QNvQJgI_Qf4","paraplegia-care","The Miami Project and The Buoniconti Fund","Neurogenic bladder after spinal cord injury",58,"The Miami Project and The Buoniconti Fund","c"]
  )
  // General Medicine and Psychiatry videos are kept in videos-spec.js.
  const spec = typeof module !== 'undefined' ? require('./videos-spec.js') : window.VideosSpec
  Object.assign(channels, spec.channels)
  rows.push(...spec.rows)
  const videos = rows.map(([id, topic, by, title, mins, ch, kind]) => ({ id, topic, by, title, mins, ch, kind }))
  const api = { channels, videos }
  if (typeof module !== 'undefined') module.exports = api
  else window.Videos = api
})()
