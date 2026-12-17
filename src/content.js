// Starter orthopaedic study content, written for revision. Always check against your textbooks and local guidelines.
;(function () {
  const DAY_MS = 86400000

  // Each topic belongs to a discussion room (channel) on the server.
  const baseTopics = [
    {
      id: 'fracture-healing', area: 'Basic science', channel: 'basic-science',
      title: 'Fracture healing and nonunion', searchTerm: 'fracture healing nonunion',
      points: [
        'Primary (direct) healing needs absolute stability with compression, such as a lag screw or compression plate. Cutting cones cross the fracture line and there is little or no visible callus.',
        'Secondary (indirect) healing happens with relative stability (cast, nail, bridge plate): haematoma and inflammation, soft callus (cartilage), hard callus (woven bone), then remodelling.',
        "Remodelling follows Wolff's law: bone adapts to the loads placed on it.",
        'Risk factors for nonunion: smoking, NSAIDs, infection, diabetes, poor blood supply, excessive motion and a large gap.'
      ],
      highYield: 'Hypertrophic nonunion (good blood supply, too much motion) needs more stability. Atrophic nonunion (poor biology) needs biology as well, such as bone graft.',
      viva: ['Describe the stages of secondary fracture healing.', 'How does your choice of fixation change the type of healing?']
    },
    {
      id: 'open-fractures', area: 'Trauma', channel: 'trauma',
      title: 'Open fractures: Gustilo and Anderson', searchTerm: 'open fracture Gustilo Anderson management',
      points: [
        'Type I: wound under 1 cm and clean. Type II: 1 to 10 cm without extensive soft tissue damage.',
        'Type III: wound over 10 cm, or high-energy injury, or extensive soft tissue damage, contamination or segmental fracture.',
        'IIIA: bone can still be covered by soft tissue. IIIB: needs a soft tissue flap and has periosteal stripping. IIIC: arterial injury needing repair.',
        'Early intravenous antibiotics (ideally within an hour), tetanus cover, wound irrigation and debridement, skeletal stabilisation and early soft tissue cover.'
      ],
      highYield: 'The final grade is given in theatre after debridement, not in the emergency department. Plan orthoplastic (orthopaedic and plastic) care for type IIIB.',
      viva: ['How do you manage a Gustilo IIIB open tibial fracture from arrival to cover?', 'Why does timing of antibiotics matter more than the choice of cast?']
    },
    {
      id: 'compartment-syndrome', area: 'Trauma', channel: 'trauma',
      title: 'Acute compartment syndrome', searchTerm: 'acute compartment syndrome diagnosis fasciotomy',
      points: [
        'Most common after tibial shaft and forearm fractures. Diagnosis is clinical.',
        'Earliest signs: pain out of proportion and pain on passive stretch of the muscles in the compartment. Pulselessness is a late sign.',
        'In children look for the three As: anxiety, agitation and an increasing need for analgesia.',
        'Remove or split all circumferential dressings and casts, keep the limb at heart level, and proceed to fasciotomy if suspicion persists.',
        'Delta pressure (diastolic pressure minus compartment pressure) of 30 mmHg or less supports the diagnosis. The leg has four compartments.'
      ],
      highYield: 'A normal pulse does not exclude compartment syndrome. Do not elevate the limb above the heart.',
      viva: ['A patient with a tibial nailing has increasing pain overnight. What do you do?', 'Name the four compartments of the leg and the muscles in each.']
    },
    {
      id: 'femoral-neck', area: 'Trauma', channel: 'trauma',
      title: 'Femoral neck fractures', searchTerm: 'femoral neck fracture management arthroplasty fixation',
      points: [
        'Garden: I incomplete or valgus impacted, II complete and undisplaced, III complete with partial displacement, IV complete with full displacement.',
        'The main blood supply to the femoral head in adults is the medial femoral circumflex artery, through the retinacular vessels. Displacement threatens it, so avascular necrosis is a risk.',
        'Young patients: urgent reduction and fixation (cannulated screws or a sliding hip screw).',
        'Older patients with displaced fractures: arthroplasty. Total hip replacement suits active, independent patients; hemiarthroplasty suits the frail.',
        'Early surgery (within 24 to 48 hours) is linked to better outcomes in older patients.'
      ],
      highYield: 'In a young patient with a displaced neck of femur fracture, treat it as an emergency: delay raises the risk of avascular necrosis.',
      viva: ['An independent 80-year-old has a displaced intracapsular fracture. What are your options and why?', 'What determines the choice between fixation and arthroplasty?']
    },
    {
      id: 'ankle-fractures', area: 'Trauma', channel: 'trauma',
      title: 'Ankle fractures and the syndesmosis', searchTerm: 'ankle fracture Weber classification syndesmosis',
      points: [
        'Weber A: fibular fracture below the syndesmosis. B: at the level of the syndesmosis. C: above it, with syndesmotic injury likely.',
        'Ottawa ankle rules: X-ray if there is pain in the malleolar zone plus bone tenderness at the back edge or tip of either malleolus, or the patient cannot take four steps.',
        'A medial clear space wider than 4 mm suggests deltoid ligament injury and an unstable mortise.',
        'Weber B fractures may be stable or unstable: check the medial side and consider weight-bearing or stress views.'
      ],
      highYield: 'Always ask whether the mortise is stable. Anatomical reduction of the talus under the tibia matters more than the fracture label.',
      viva: ['How do you decide if a Weber B ankle fracture needs surgery?', 'How would you test the syndesmosis in theatre?']
    },
    {
      id: 'supracondylar', area: 'Paediatrics', channel: 'paediatrics',
      title: 'Supracondylar humerus fractures', searchTerm: 'supracondylar humerus fracture children Gartland',
      points: [
        'Most are extension type, from a fall on an outstretched hand.',
        'Gartland: I undisplaced, II displaced with the posterior cortex intact (hinge), III completely displaced. Later authors added IV, unstable in both flexion and extension.',
        'The anterior interosseous nerve is the nerve most often injured in extension-type fractures. The brachial artery can also be injured.',
        'Type III: closed reduction and percutaneous pinning. Act urgently if the hand is white and pulseless.',
        'Cubitus varus (gunstock deformity) is the most common late deformity. It comes from malunion, not growth arrest.'
      ],
      highYield: 'Check and record hand perfusion and nerve function (including the anterior interosseous nerve) before and after any manipulation.',
      viva: ['How do you assess a child with a displaced supracondylar fracture in the emergency department?', 'What is the management of a pulseless pink hand after reduction?']
    },
    {
      id: 'septic-arthritis-hip', area: 'Paediatrics', channel: 'paediatrics',
      title: 'Septic arthritis of the hip in children', searchTerm: 'paediatric septic arthritis hip Kocher criteria',
      points: [
        'An emergency: untreated infection can destroy the joint.',
        'Kocher criteria: fever above 38.5 °C, refusal to bear weight, ESR above 40 mm/h and white cell count above 12,000. The more present, the higher the probability.',
        'Caird added CRP above 2.0 mg/dL (20 mg/L) as an independent predictor.',
        'Ultrasound shows an effusion; aspiration of the joint confirms infection. Washout and antibiotics follow.',
        'Main differential: transient synovitis, which is usually afebrile and mildly raised in markers.'
      ],
      highYield: 'Do not give antibiotics before aspiration when the child is stable, so that the organism can be grown.',
      viva: ['Differentiate septic arthritis from transient synovitis in a limping child.', 'What are the long-term complications of missed hip sepsis?']
    },
    {
      id: 'tha-approaches', area: 'Arthroplasty', channel: 'arthroplasty',
      title: 'Approaches to the hip for replacement', searchTerm: 'total hip arthroplasty surgical approaches complications',
      points: [
        'Posterior: preserves the abductors, but historically has a higher dislocation risk, reduced by repairing the posterior soft tissues. The sciatic nerve is at risk.',
        'Direct lateral (Hardinge): splits the abductors. Injury to the superior gluteal nerve causes a Trendelenburg gait.',
        'Direct anterior (Smith-Petersen): works in the plane between tensor fasciae latae (superior gluteal nerve) and sartorius (femoral nerve). The lateral femoral cutaneous nerve is at risk.',
        'Common early complications: dislocation, infection, leg length difference, nerve injury and venous thromboembolism.'
      ],
      highYield: 'Link each approach to its nerve at risk. Examiners ask this often.',
      viva: ['Compare the posterior and direct anterior approaches.', 'What would you do for a patient with a limp and weak abduction after a lateral approach?']
    },
    {
      id: 'cauda-equina', area: 'Spine', channel: 'spine',
      title: 'Cauda equina syndrome', searchTerm: 'cauda equina syndrome diagnosis decompression',
      points: [
        'Suspect it with back pain plus bilateral or alternating leg symptoms, saddle (perineal) numbness, new bladder or bowel dysfunction or sexual dysfunction.',
        'Examine perianal sensation, anal tone and bladder function. A bladder scan for post-void residual helps.',
        'Urgent MRI of the lumbosacral spine, followed by prompt surgical decompression if compression is confirmed.',
        'Incomplete syndrome (altered sensation, reduced urinary control) has a better outcome than retention. Early recognition changes the result.'
      ],
      highYield: 'Do not wait for retention: by then the outlook is worse. A normal rectal examination does not exclude early cauda equina syndrome.',
      viva: ['A patient with back pain mentions numbness when wiping. What do you do?', 'Why is timing of decompression disputed, and what is the safe approach?']
    },
    {
      id: 'bone-tumours', area: 'Oncology', channel: 'tumour',
      title: 'Bone tumours: pattern recognition', searchTerm: 'bone tumour osteosarcoma Ewing sarcoma giant cell tumour imaging',
      points: [
        'In adults over 40, a destructive lesion is more likely a metastasis (breast, prostate, lung, kidney, thyroid) than a primary bone tumour.',
        'Osteosarcoma: age 10 to 20, metaphysis around the knee, sunburst pattern and Codman triangle, raised ALP. Treated with chemotherapy and resection.',
        'Ewing sarcoma: diaphysis, onion-skin periosteal reaction, t(11;22) giving EWS-FLI1.',
        'Giant cell tumour: epiphyseal, ages 20 to 40, eccentric lytic lesion.',
        'Staging imaging comes before biopsy, and the biopsy track should be planned with the surgeon who will do the definitive resection.'
      ],
      highYield: 'A badly placed biopsy can turn a limb-salvage case into an amputation. Refer to the sarcoma centre before biopsy.',
      viva: ['A 14-year-old has knee pain and a lesion at the distal femur. Walk me through your work-up.', 'What are the principles of biopsy for a suspected sarcoma?']
    },
    {
      id: 'scaphoid', area: 'Hand and upper limb', channel: 'hand',
      title: 'Scaphoid fractures', searchTerm: 'scaphoid fracture occult diagnosis management',
      points: [
        'Typical mechanism: fall on an outstretched hand. Signs: anatomical snuffbox tenderness, scaphoid tubercle tenderness, pain on axial thumb compression.',
        'The waist is the most common site. The blood supply enters distally from the radial artery and flows backwards, so proximal pole fractures have a high risk of avascular necrosis and nonunion.',
        'Initial X-rays can be normal. If suspicion remains, immobilise and re-image after about 10 to 14 days, or get an MRI.',
        'Undisplaced waist fractures: cast or percutaneous screw. Displaced fractures: open reduction and internal fixation.'
      ],
      highYield: 'Clinical suspicion with normal X-rays means treat as a fracture until proven otherwise.',
      viva: ['A young man has snuffbox tenderness but normal X-rays. What is your plan?', 'Explain why the proximal pole heals poorly.']
    }
  ]

  const more = typeof module !== 'undefined' ? require('./notes.js') : window.Notes
  const practical = typeof module !== 'undefined' ? require('./practical.js') : window.Practical
  const speciality = typeof module !== 'undefined' ? require('./spec-content.js') : window.SpecContent
  const topics = [...baseTopics, ...more.topics, ...practical.topics, ...speciality.topics]

  // answer is the index of the correct option
  const q = (id, topic, text, options, answer, why) => ({ id, topic, text, options, answer, why })
  const baseQuestions = [
    q('m1', 'fracture-healing', 'Which feature marks primary (direct) bone healing?',
      ['Abundant external callus', 'Cutting cones crossing the fracture with little callus', 'A soft callus of cartilage', 'A haematoma only'], 1,
      'Absolute stability allows osteons to cross the fracture directly, so there is little visible callus.'),
    q('m2', 'fracture-healing', 'An atrophic nonunion is mainly caused by:',
      ['Excessive motion at the fracture', 'Poor biology or blood supply', 'Too much callus', 'Rigid fixation only'], 1,
      'Atrophic nonunions show little callus because the biology is poor. Hypertrophic nonunions are caused by too much motion.'),
    q('m3', 'open-fractures', 'In the Gustilo and Anderson classification, type IIIC means:',
      ['A clean wound under 1 cm', 'A wound of 1 to 10 cm', 'Extensive soft tissue loss needing a flap', 'An arterial injury needing repair'], 3,
      'IIIC has a vascular injury that needs repair, whatever the soft tissue damage.'),
    q('m4', 'open-fractures', 'Which is the key early step in treating an open fracture?',
      ['Delay antibiotics until debridement', 'Early intravenous antibiotics and tetanus cover', 'Apply a cast and review in a week', 'Close the wound primarily in the emergency department'], 1,
      'Early antibiotics (ideally within an hour) reduce infection, alongside tetanus cover, debridement and stabilisation.'),
    q('m5', 'compartment-syndrome', 'Which is the earliest reliable clinical sign of compartment syndrome?',
      ['Absent pulse', 'Pain on passive stretch', 'Pallor', 'Complete paralysis'], 1,
      'Pulselessness, pallor and paralysis are late. Pain out of proportion and on passive stretch come first.'),
    q('m6', 'compartment-syndrome', 'A patient in a tight cast has worsening pain. What is the first step?',
      ['Elevate the leg above the heart', 'Split or loosen all circumferential dressings', 'Wait six hours and review', 'Apply ice'], 1,
      'Release everything that constricts the limb, keep it at heart level, and reassess. Proceed to fasciotomy if suspicion persists.'),
    q('m7', 'femoral-neck', 'What is the main blood supply to the adult femoral head?',
      ['Medial femoral circumflex artery', 'Lateral femoral circumflex artery', 'Artery of the ligamentum teres', 'Obturator artery'], 0,
      'The medial femoral circumflex artery supplies it through the retinacular vessels. The ligamentum teres artery is minor in adults.'),
    q('m8', 'femoral-neck', 'Which is the best treatment for a fit, independent 78-year-old with a displaced intracapsular hip fracture?',
      ['Cannulated screws', 'Arthroplasty', 'Skin traction', 'Sliding hip screw'], 1,
      'Displaced intracapsular fractures in older patients are best treated by replacing the joint, because fixation fails more often.'),
    q('m9', 'ankle-fractures', 'A Weber C ankle fracture is:',
      ['Below the syndesmosis', 'At the level of the syndesmosis', 'Above the syndesmosis', 'Of the medial malleolus only'], 2,
      'Weber C is above the syndesmosis, so the syndesmosis is likely to be injured.'),
    q('m10', 'supracondylar', 'What is the most common late complication of a supracondylar humerus fracture?',
      ['Cubitus valgus', 'Cubitus varus', 'Avascular necrosis of the capitellum', 'Volkmann contracture'], 1,
      'Cubitus varus (gunstock deformity) comes from malunion. Volkmann contracture is serious but less common.'),
    q('m11', 'supracondylar', 'A Gartland type II supracondylar fracture is:',
      ['Undisplaced', 'Displaced with an intact posterior cortex', 'Completely displaced', 'Unstable in flexion and extension'], 1,
      'Type II keeps a hinge of posterior cortex. Type III is completely displaced.'),
    q('m12', 'septic-arthritis-hip', 'Which is NOT one of the original Kocher criteria?',
      ['Fever above 38.5 °C', 'Refusal to bear weight', 'ESR above 40 mm/h', 'CRP above 20 mg/L'], 3,
      'Kocher used fever, non-weight-bearing, ESR and white cell count. CRP was added later by Caird.'),
    q('m13', 'tha-approaches', 'A Trendelenburg gait after a direct lateral hip approach is most likely from injury to the:',
      ['Femoral nerve', 'Superior gluteal nerve', 'Inferior gluteal nerve', 'Obturator nerve'], 1,
      'The superior gluteal nerve supplies gluteus medius and minimus, the hip abductors.'),
    q('m14', 'cauda-equina', 'Which finding best suggests cauda equina syndrome in a patient with back pain?',
      ['Unilateral sciatica', 'Saddle numbness with urinary dysfunction', 'Positive straight leg raise', 'Paraspinal muscle spasm'], 1,
      'Saddle anaesthesia with bladder or bowel dysfunction needs an urgent MRI.'),
    q('m15', 'bone-tumours', 'Codman triangle and a sunburst periosteal reaction are classically seen in:',
      ['Osteoid osteoma', 'Osteosarcoma', 'Enchondroma', 'Simple bone cyst'], 1,
      'They are aggressive periosteal reactions typical of osteosarcoma.'),
    q('m16', 'bone-tumours', 'The translocation t(11;22) is associated with:',
      ['Osteosarcoma', 'Ewing sarcoma', 'Chondrosarcoma', 'Giant cell tumour'], 1,
      'Ewing sarcoma carries the EWS-FLI1 fusion from t(11;22).'),
    q('m17', 'scaphoid', 'Which scaphoid fracture site has the highest risk of avascular necrosis?',
      ['Distal pole', 'Tubercle', 'Waist', 'Proximal pole'], 3,
      'The blood supply enters distally and runs backwards, so the proximal pole is the most vulnerable.'),
    q('m18', 'scaphoid', 'A patient has snuffbox tenderness but normal X-rays. What is the next step?',
      ['Discharge with advice', 'Immobilise and re-image or get an MRI', 'Start full mobilisation', 'Inject steroid'], 1,
      'Occult scaphoid fractures are missed on early films, so treat as a fracture and re-image after 10 to 14 days or do an MRI.')
  ]

  const extra = typeof module !== 'undefined' ? require('./mcq.js') : window.Mcq
  const extra2 = typeof module !== 'undefined' ? require('./mcq2.js') : window.Mcq2
  const questions = [...baseQuestions, ...more.questions, ...extra.questions, ...extra2.questions, ...practical.questions, ...speciality.questions]

  // Areas used for case discussions and filters.
  const areas = [...new Set(topics.map(t => t.area))]

  const questionsFor = topicId => questions.filter(x => x.topic === topicId)

  const enc = encodeURIComponent

  // Links open searches on published sources. Nothing is copied from them.
  function searchLinks({ searchTerm }) {
    const site = domain => `https://www.google.com/search?q=${enc(`site:${domain} ${searchTerm}`)}`
    const pubmed = query => `https://pubmed.ncbi.nlm.nih.gov/?term=${enc(query)}`
    return [
      { label: 'PubMed: review articles', url: pubmed(`(${searchTerm}) AND review[pt]`) },
      { label: 'PubMed: case series', url: pubmed(`(${searchTerm}) AND case series`) },
      { label: 'Free textbooks and StatPearls (NCBI Bookshelf)', url: `https://www.ncbi.nlm.nih.gov/books/?term=${enc(searchTerm)}` },
      { label: 'Orthobullets: topic summaries', url: site('orthobullets.com') },
      { label: 'Wheeless\' Textbook of Orthopaedics (free)', url: site('wheelessonline.com') },
      { label: 'AAOS OrthoInfo: clear clinical summaries', url: site('orthoinfo.aaos.org') },
      { label: 'Radiopaedia: imaging cases', url: `https://radiopaedia.org/search?q=${enc(searchTerm)}` },
      { label: 'YouTube: lectures and videos', url: `https://www.youtube.com/results?search_query=${enc(searchTerm + ' lecture')}` }
    ]
  }

  function questionOfTheDay(dateText) {
    const day = Math.floor(Date.parse(dateText) / DAY_MS)
    return questions[day % questions.length]
  }

  const api = { topics, questions, areas, questionsFor, searchLinks, questionOfTheDay }
  if (typeof module !== 'undefined') module.exports = api
  else window.Content = api
})()
