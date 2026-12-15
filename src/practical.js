// Practical-exam topics: spotters, signs, examination routines, procedures and common cases.
// Each note id matches a syllabus topic id in the "practical" subject. Original summaries of standard textbook facts.
// A senior should review them, and they should be checked against local exam patterns.
;(function () {
  // [id, area, room, title, searchTerm, points, highYield, viva]
  const N = (id, title, searchTerm, points, highYield, viva) =>
    ({ id, area: 'Exam prep', channel: 'exam-prep', title, searchTerm, points, highYield, viva })
  // M(topic, question, right answer, [three wrong answers], explanation). The right answer is written first and rotated at load.
  const M = (topic, text, right, wrong, why) => ({ topic, text, options: [right, ...wrong], answer: 0, why })

  const topics = [
    N('px-instruments', 'Instruments: identify and explain', 'orthopaedic instruments spotters identification', [
      'Answer every instrument spotter in four parts: name, group, use, and one caution. Thirty seconds is enough.',
      'Bone holding and reduction: Lane bone-holding forceps, Verbrugge clamp, pointed reduction (Weber) clamp, towel clip.',
      'Cutting and removing: osteotome, gouge, curette, Liston bone cutter, Gigli saw, Luer rongeur, Kerrison rongeur for the spine.',
      'Retractors: Hohmann (hooks behind bone and levers soft tissue, risk to nerves), Langenbeck, Bennett, self-retaining Weitlaner, Cobb periosteal elevator.',
      'Fixation set: drill with drill sleeve to protect soft tissue, depth gauge, tap, countersink, screwdriver, plate bender, tension device.'
    ], 'Say the group first (for example "a bone-holding forceps"), then the use. Examiners reward structure more than the exact brand name.',
    ['Name this instrument and say where you would use it.', 'List the instruments you need to plate a forearm fracture.']),

    N('px-implants', 'Implants: plates, screws, nails, wires and prostheses', 'orthopaedic implants plates screws nails spotters', [
      'Dynamic compression plate (DCP): oval holes let the screw head slide down a slope to give axial compression. The LC-DCP touches less bone.',
      'Reconstruction plate bends in more than one plane (pelvis, clavicle). One-third tubular plate is thin, for the fibula and malleoli. Locking plates give angular stability in osteoporotic bone.',
      'Cortical screws have fine threads over the whole length. Cancellous screws have coarse threads with a wide pitch and are often partly threaded to act as lag screws. Cannulated screws pass over a guide wire.',
      'Nails: interlocking nail (static or dynamic locking), cephalomedullary nail (Gamma, PFN) for trochanteric fractures, elastic (TENS) nails for children.',
      'Wires: K-wire (Kirschner), Steinmann pin, cerclage wire, and tension band wiring for olecranon and patella.',
      'Prostheses: Austin Moore (uncemented, fenestrated), Thompson (cemented, collared), bipolar, total hip (cup, liner, head, stem), total knee (femoral, tibial, polyethylene insert).'
    ], 'For every implant give four things: name, material (stainless steel, titanium, cobalt-chrome), indication, and one complication.',
    ['Identify this implant and give three indications.', 'What is the difference between a DCP and a locking plate?']),

    N('px-radiographs', 'Radiograph spotters: how to present a film', 'orthopaedic radiograph spotters classic signs', [
      'Present in order: view and region, then alignment, bones, cartilage (joint space), soft tissue. Say what is abnormal, then your diagnosis, then the next step.',
      'Metabolic: Looser zones (osteomalacia), bone-in-bone (osteopetrosis), rugger-jersey spine (renal osteodystrophy), Erlenmeyer flask femur (Gaucher disease).',
      'Tumours: sunburst and Codman triangle (osteosarcoma), onion-skin (Ewing sarcoma), soap bubble (giant cell tumour), shepherd crook deformity (fibrous dysplasia).',
      'Joints: bamboo spine (ankylosing spondylitis), pencil-in-cup (psoriatic arthritis), rat-bite erosions with overhanging edge (gout), periarticular osteopenia with erosions (rheumatoid arthritis).',
      'Paediatric: crescent sign and sclerosis (Perthes), Trethowan line (slipped epiphysis), widened physis with cupping (rickets).'
    ], 'Name the sign, then the condition, then one confirming test or the next step. Do not stop at the sign.',
    ['Present this radiograph in a structured manner.', 'What is your next investigation and why?']),

    N('px-measurements', 'Angles and measurements on radiographs', 'orthopaedic radiograph angles measurements Cobb Bohler', [
      'Cobb angle measures scoliosis. A curve over 10 degrees defines scoliosis. Bracing is usually for 25 to 40 degrees in a growing child, and surgery is considered above about 45 to 50 degrees.',
      'Calcaneus: Bohler angle 20 to 40 degrees (flattened after a fracture). Gissane angle about 120 to 145 degrees.',
      'Hip: centre-edge angle of Wiberg 25 to 40 degrees (under 20 means dysplasia). Neck-shaft angle about 125 to 135 degrees. Shenton line should be a smooth arc.',
      'Infant hip: Hilgenreiner line passes through the triradiate cartilages. Perkin line drops vertically from the edge of the acetabulum. The ossific nucleus should lie in the lower inner quadrant.',
      'Wrist: radial inclination about 22 degrees, volar tilt about 11 degrees, radial height about 11 mm. Elbow: Baumann angle 70 to 75 degrees in children.'
    ], 'Know the normal value and what an abnormal value means. Drawing the line on the film earns marks.',
    ['How do you measure the Cobb angle?', 'What do Hilgenreiner and Perkin lines tell you in a child with DDH?']),

    N('px-specimens', 'Gross specimens and histology slides', 'bone tumour specimen histology slides orthopaedics', [
      'Approach every specimen: name the organ or bone, describe what you see, give the diagnosis, then one complication or associated finding.',
      'Osteosarcoma: metaphyseal tumour with sunburst periosteal reaction and a Codman triangle. Histology shows malignant cells making osteoid.',
      'Giant cell tumour: eccentric lytic lesion at the epiphysis. Histology shows multinucleated giant cells among mononuclear stromal cells.',
      'Osteochondroma: a bony outgrowth with a hyaline cartilage cap, growing away from the joint. Ewing sarcoma: small round blue cells with Homer-Wright rosettes.',
      'Chronic osteomyelitis: sequestrum (dead bone), involucrum (new bone shell) and cloaca (opening for pus). Tuberculosis: caseating granulomas with Langhans giant cells.'
    ], 'Describe before you diagnose. Point to the feature that makes the diagnosis (for example the cartilage cap or the sequestrum).',
    ['Describe this specimen and give your diagnosis.', 'What histological features separate Ewing sarcoma from osteosarcoma?']),

    N('px-splints-traction', 'Splints, casts and traction', 'Thomas splint traction orthopaedics skin skeletal traction cast', [
      'Thomas splint: ring sits at the ischial tuberosity. Used for first aid and transport of femoral shaft fractures. Hamilton Russell and Balkan beam are used for traction in bed.',
      'Skin traction is limited to about 4 to 5 kg because the skin cannot bear more. Skeletal traction through a Steinmann pin or Denham pin takes larger weights.',
      'Pin direction protects the nerves and vessels: proximal tibia pin goes lateral to medial (protects the common peroneal nerve). Distal femur pin goes medial to lateral (protects the femoral vessels).',
      'Cervical traction uses Gardner-Wells tongs or a halo. Common casts: thumb spica (scaphoid), above-elbow, cylinder, patellar tendon bearing (PTB) for tibial fractures.',
      'Complications: pressure sores, compartment syndrome, pin tract infection, common peroneal palsy, and skin problems under the cast.'
    ], 'Always say what the device holds, the weight you use, and what you check each day (pin sites, circulation, nerve function).',
    ['What are the contraindications to skin traction?', 'Describe how you insert a proximal tibial traction pin.']),

    N('px-signs-tests', 'Classic signs and eponymous tests', 'orthopaedic eponymous tests clinical signs', [
      'Trendelenburg test: stand on the affected leg. If the opposite pelvis drops, the abductors of the standing side are weak. Thomas test shows a fixed flexion deformity of the hip.',
      'Froment sign: asked to hold paper between thumb and index finger, the thumb IP joint flexes because adductor pollicis (ulnar nerve) is weak.',
      'Silfverskiold test: with the knee flexed, dorsiflexion improves if gastrocnemius is tight and stays limited if the soleus or the ankle is the problem.',
      'Always state the test, how you do it, what a positive result looks like and what it means. Compare with the other side.',
      'Other high-yield ones: Phalen and Tinel (carpal tunnel), Finkelstein (De Quervain), Lachman (ACL), Ortolani and Barlow (infant hip), Allen (hand circulation).'
    ], 'A good answer to "what is this test" is: what it detects, how it is done, what is positive, and one cause.',
    ['Demonstrate the Trendelenburg test and interpret the result.', 'Which test would you use to separate gastrocnemius from soleus tightness?']),

    N('px-exam-shoulder-elbow', 'Shoulder and elbow examination', 'shoulder examination routine orthopaedics', [
      'Look, feel, move, special tests, neurovascular status, and the joints above and below. Always expose both shoulders and compare.',
      'Move: active then passive abduction, flexion, external and internal rotation. A painful arc between about 60 and 120 degrees suggests supraspinatus tendinopathy. AC joint pain is usually at 120 to 180 degrees.',
      'Cuff tests: empty can (Jobe) for supraspinatus, lift-off for subscapularis, external rotation lag for infraspinatus. Instability: apprehension and relocation tests, sulcus sign.',
      'Elbow: carrying angle about 5 to 15 degrees of valgus. Normal range 0 to 140 degrees of flexion. Lateral epicondyle tenderness with resisted wrist extension is tennis elbow.',
      'Always check the cervical spine and the axillary nerve (deltoid sensation and contraction).'
    ], 'In a short case say the diagnosis early (for example "I think this is a frozen shoulder") and then show the examination that supports it.',
    ['Examine this shoulder.', 'How would you tell a cuff tear from a frozen shoulder on examination?']),

    N('px-exam-hand-wrist', 'Hand and wrist examination', 'hand wrist examination routine orthopaedics', [
      'Look at the whole hand: posture, scars, wasting (thenar and first dorsal interosseous), deformity, nails and skin. Compare both hands.',
      'Feel: tenderness (snuffbox, lunate, ulnar head), nodules and cords. Move: active and passive finger and wrist movement. Check the tendons one by one.',
      'Test FDS by blocking the other fingers in extension and asking for PIP flexion. Test FDP by holding the PIP joint and asking for DIP flexion.',
      'Median nerve: thenar wasting and weak abduction. Ulnar nerve: claw hand and Froment sign. Radial nerve: wrist drop. Do Phalen, Tinel and Finkelstein tests where needed.',
      'Allen test checks the radial and ulnar arteries. Scaphoid tenderness in the snuffbox needs imaging even if early films are normal.'
    ], 'Work through the hand systematically: skin, bone, joint, tendon, nerve, vessel.',
    ['Examine this hand.', 'How do you test FDS and FDP separately?']),

    N('px-exam-spine', 'Spine examination', 'spine examination routine orthopaedics', [
      'Look at the posture, deformity (kyphosis, scoliosis, loss of lordosis), skin (hairy patch, scars) and gait. Feel the spinous processes and paraspinal muscles for tenderness and spasm.',
      'Move: flexion, extension, lateral flexion and rotation. Schober test measures lumbar flexion (normal increase more than about 5 cm). Chest expansion under about 2.5 cm suggests ankylosing spondylitis.',
      'Adams forward bend test shows a rib hump in structural scoliosis. Straight leg raise (30 to 70 degrees) and femoral stretch test show root irritation.',
      'Neurology is the core of the spine exam: power, tone, reflexes, sensation in each dermatome, and perianal sensation and tone if you suspect cauda equina.',
      'Spurling test reproduces arm pain from a cervical root. Always check for upper motor neuron signs in neck problems (Hoffmann, clonus).'
    ], 'Never skip the neurological examination and the hips. Pain in the back can come from the hip or from a visceral cause.',
    ['Examine this patient with back pain.', 'What are the red flags for back pain?']),

    N('px-exam-hip', 'Hip examination', 'hip examination routine orthopaedics Thomas Trendelenburg', [
      'Look at the gait and stance, wasting and scars. Observe the pelvis for tilt. Feel for tenderness over the trochanter, groin and sacroiliac joint.',
      'True leg length is from the ASIS to the medial malleolus. Apparent length is from the umbilicus. An adduction contracture gives apparent shortening.',
      'Move: flexion, abduction, adduction, internal and external rotation. In the child with a limp, loss of internal rotation is an early sign of hip disease. Thomas test shows fixed flexion deformity.',
      'Trendelenburg test checks the abductors. Galeazzi sign compares femoral length with knees flexed. FABER stresses the hip and sacroiliac joint.',
      'Always check the knee and the spine. Hip pain is often referred to the knee, especially in children.'
    ], 'State true and apparent length, fixed deformities and the Trendelenburg result in every hip short case.',
    ['Examine this hip.', 'Why does an adduction deformity cause apparent shortening?']),

    N('px-exam-knee', 'Knee examination', 'knee examination routine orthopaedics ligaments meniscus', [
      'Look at alignment (varus or valgus), swelling, quadriceps wasting and scars. Feel for warmth, effusion (patellar tap for a large one, bulge sign for a small one) and joint-line tenderness.',
      'Move: active and passive range, extension lag, and patellar tracking (J sign suggests maltracking).',
      'Ligaments: Lachman and anterior drawer (ACL), pivot shift, posterior drawer and posterior sag (PCL), varus and valgus stress at 0 and 30 degrees (collaterals), dial test (posterolateral corner).',
      'Menisci: joint-line tenderness, McMurray and Apley tests. Locking in a bucket-handle tear blocks extension.',
      'Examine the hip and the vascular and neurological status of the leg before you finish.'
    ], 'Compare with the other knee. Say which test you do for which structure and what a positive result means.',
    ['Examine this knee for ligament injury.', 'How do you differentiate a meniscal tear from an ACL tear?']),

    N('px-exam-foot-ankle', 'Foot and ankle examination', 'foot ankle examination routine orthopaedics', [
      'Examine standing and walking. Look at the arch (flat or high), heel alignment from behind, and the forefoot. Take off the shoes and socks and look at the soles for callosities.',
      'Flexible flatfoot restores the arch and inverts the heel when the patient stands on tiptoe. A rigid flatfoot suggests tarsal coalition.',
      'Achilles: Thompson (calf squeeze) test is positive in rupture. Silfverskiold test separates gastrocnemius from soleus tightness.',
      'Ankle ligaments: anterior drawer for the ATFL, talar tilt for the calcaneofibular ligament, squeeze test for the syndesmosis. Medial heel pain at the first steps suggests plantar fasciitis.',
      'Always check the pulses, sensation (especially in the diabetic foot) and footwear.'
    ], 'In diabetic foot cases comment on pulses, neuropathy, ulcers and deformity (Charcot) before anything else.',
    ['Examine this foot.', 'How do you recognise a rigid flatfoot?']),

    N('px-neuro-exam', 'Limb neurological examination', 'neurological examination limb dermatomes myotomes reflexes orthopaedics', [
      'Order: inspection, tone, power (MRC grades 0 to 5), reflexes, sensation, coordination, gait. Compare sides.',
      'Upper limb roots: C5 shoulder abduction and biceps jerk, C6 wrist extension and brachioradialis jerk, C7 elbow extension and triceps jerk, C8 finger flexion, T1 intrinsic hand muscles.',
      'Lower limb roots: L3 and L4 knee extension and knee jerk, L4 ankle dorsiflexion, L5 great toe extension, S1 plantarflexion and ankle jerk.',
      'Peripheral nerves: radial (wrist drop, first dorsal web), median (thenar weakness, index tip), ulnar (claw, little finger), axillary (deltoid, regimental badge area), common peroneal (foot drop, dorsum of the foot).',
      'Upper motor neuron signs: spasticity, brisk reflexes, clonus, extensor plantar. Lower motor neuron signs: wasting, fasciculations, low tone, absent reflexes.'
    ], 'Say whether the lesion is a root, a plexus or a peripheral nerve and why, based on the pattern of loss.',
    ['Perform a neurological examination of the lower limb.', 'How do you tell a root lesion from a peripheral nerve lesion?']),

    N('px-procedures', 'Procedure stations: aspiration, casting and injections', 'orthopaedic OSCE procedure station aspiration plaster injection tourniquet', [
      'Every station starts the same way: greet, check identity, explain, take consent, wash hands, check allergy and prepare the equipment. Say each step aloud.',
      'Knee aspiration: sterile skin preparation, needle from the superolateral side with the knee extended, send fluid for cell count, culture and crystals.',
      'Intra-articular injection is contraindicated if there is infection of the joint or the skin over it, or a prosthetic joint. Warn about flare and infection.',
      'Plaster: pad evenly, apply the plaster smoothly without pulling, mould and avoid pressure points, leave fingers or toes free. Warn the patient to return urgently for severe pain, swelling, numbness or colour change.',
      'Tourniquet: exsanguinate the limb, use the lowest safe pressure, record the time and release at the end. Do not inflate over a recent fracture or on a limb with severe peripheral vascular disease.'
    ], 'The mark scheme rewards consent, asepsis, communication and safety as much as the technique itself.',
    ['Take me through how you would aspirate a swollen knee.', 'What do you tell a patient after you apply a cast?']),

    N('px-communication', 'Communication and ethics stations', 'orthopaedic OSCE communication breaking bad news consent handover', [
      'Breaking bad news (SPIKES): Setting, Perception, Invitation, Knowledge, Emotions, Strategy and summary. Use plain language, pause and check understanding.',
      'Consent needs capacity, adequate information (benefits, risks, alternatives) and no pressure. The signed form is only a record of the discussion.',
      'Handover (SBAR): Situation, Background, Assessment, Recommendation. Mention pending tasks and anything that could go wrong.',
      'An angry relative: stay calm, listen without interrupting, acknowledge the concern, explain what is being done and offer a follow-up. Do not argue and do not blame colleagues.',
      'Never share patient identifiers in messaging groups or social media. Share cases with details removed.'
    ], 'Use the patient name, sit down, and end by asking if there are any questions. These small things carry marks.',
    ['You must tell a family that their relative has a bone tumour. How do you start?', 'How do you give a safe handover?']),

    N('px-common-cases', 'Common exam cases: what to look for', 'orthopaedic long case short case clubfoot Volkmann polio nonunion', [
      'Clubfoot (CTEV): cavus, adductus, varus and equinus. Note whether it is flexible, previous treatment, scars and the heel position.',
      'Volkmann contracture: finger flexion that changes with wrist position (fingers extend better when the wrist is flexed), sensory loss and forearm scars.',
      'Chronic osteomyelitis: sinus, scars, tenderness, deformity, limb length and neighbouring joint stiffness. Ask about discharge, fever and previous surgery.',
      'Leprosy: thickened nerves (ulnar at the elbow, common peroneal at the fibular neck), claw hand, foot drop, anaesthetic patches and trophic ulcers.',
      'Nonunion tibia, malunited Colles fracture, polio residual limb, cerebral palsy gait, osteoarthritis knee, cubitus varus, TB spine and PIVD are classic cases. Know one routine for each.'
    ], 'Give the diagnosis, the evidence for it, the deformity, and then what you would do. Keep your presentation under two minutes.',
    ['Present a case of residual poliomyelitis of the lower limb.', 'What do you look for in a case of malunited fracture of the forearm?'])
  ]

  const rows = [
    M('px-instruments', 'A Hohmann retractor is used to:', 'Lever soft tissue away by hooking behind the bone', ['Cut the periosteum', 'Hold a plate on the bone', 'Measure screw length'], 'Hard levering can injure nerves and vessels.'),
    M('px-instruments', 'The instrument used to measure the length of a screw is the:', 'Depth gauge', ['Tap', 'Countersink', 'Trephine'], 'Measure before choosing the screw.'),
    M('px-instruments', 'A Cobb elevator is used to:', 'Strip periosteum or muscle from bone', ['Cut cancellous bone', 'Drive a nail', 'Hold a K-wire'], 'It is used in spine and fracture surgery.'),
    M('px-instruments', 'A Kerrison rongeur is used mainly in:', 'Spinal surgery, to nibble bone at the edge of the canal', ['Tendon repair', 'Hip reaming', 'Plaster removal'], 'It has a thin footplate for a narrow space.'),

    M('px-implants', 'The oval holes of a dynamic compression plate allow:', 'Axial compression as the screw head slides down the slope', ['Locking of the screw head', 'Contouring in three planes', 'A nail to pass through'], 'Eccentric drilling increases the compression.'),
    M('px-implants', 'A reconstruction plate is useful because it:', 'Can be bent in more than one plane', ['Is cannulated', 'Is rigid and flat only', 'Has no holes'], 'It is used for the pelvis and clavicle.'),
    M('px-implants', 'A cancellous screw has:', 'Coarse threads with a wide pitch, often partly threaded', ['Fine threads over the whole length', 'No threads', 'A locking head only'], 'It is used in metaphyseal bone.'),
    M('px-implants', 'Which hemiarthroplasty stem is fenestrated and uncemented?', 'Austin Moore', ['Thompson', 'Charnley', 'Exeter'], 'The Thompson stem is smooth and cemented.'),

    M('px-radiographs', 'The ABCS approach to reading a radiograph stands for:', 'Alignment, bones, cartilage (joint space) and soft tissue', ['Anatomy, bone, contrast and soft tissue', 'Age, bone, callus and sclerosis', 'Angle, bone, cortex and spur'], 'It gives a structured order.'),
    M('px-radiographs', 'Erlenmeyer flask deformity of the distal femur is typical of:', 'Gaucher disease', ['Rickets', 'Scurvy', 'Hypophosphatasia'], 'It is also seen in osteopetrosis and thalassaemia.'),
    M('px-radiographs', 'Pencil-in-cup deformity is typical of:', 'Psoriatic arthritis', ['Gout', 'Osteoarthritis', 'Rheumatoid arthritis'], 'It affects the distal interphalangeal joints.'),
    M('px-radiographs', 'A bamboo spine on X-ray indicates:', 'Ankylosing spondylitis', ['Paget disease', 'Scheuermann disease', 'Pott spine'], 'Syndesmophytes bridge the vertebrae.'),

    M('px-measurements', 'A Cobb angle above which value defines scoliosis?', '10 degrees', ['5 degrees', '20 degrees', '40 degrees'], 'Bracing is for about 25 to 40 degrees in a growing child.'),
    M('px-measurements', 'The normal centre-edge angle of Wiberg in an adult is about:', '25 to 40 degrees', ['0 to 10 degrees', '45 to 60 degrees', 'Over 70 degrees'], 'Under 20 degrees suggests dysplasia.'),
    M('px-measurements', 'The Baumann angle is used in:', 'Supracondylar humeral fractures in children', ['Distal radius fractures', 'Perthes disease', 'Scoliosis'], 'The normal value is about 70 to 75 degrees.'),
    M('px-measurements', 'Hilgenreiner line is drawn through the:', 'Triradiate cartilages', ['Femoral heads', 'Ischial tuberosities', 'Iliac crests'], 'Perkin line is drawn at right angles to it.'),

    M('px-specimens', 'Homer-Wright rosettes are seen in:', 'Ewing sarcoma', ['Osteosarcoma', 'Giant cell tumour', 'Chondrosarcoma'], 'They are found in small round blue cell tumours.'),
    M('px-specimens', 'A bony outgrowth with a cartilage cap that points away from the joint is an:', 'Osteochondroma', ['Enchondroma', 'Osteoid osteoma', 'Bone island'], 'Cap thickness over 2 cm in an adult is worrying.'),
    M('px-specimens', 'Caseating granulomas with Langhans giant cells indicate:', 'Tuberculosis', ['Gout', 'Osteosarcoma', 'Rheumatoid arthritis'], 'Look for acid-fast bacilli.'),
    M('px-specimens', 'In chronic osteomyelitis the opening in the involucrum for pus to drain is the:', 'Cloaca', ['Nidus', 'Sequestrum', 'Brodie cavity'], 'The sequestrum is the dead bone inside.'),

    M('px-splints-traction', 'A Thomas splint is mainly used for:', 'First aid and transport of a femoral shaft fracture', ['Distal radius fracture', 'Clavicle fracture', 'Scaphoid fracture'], 'The ring sits against the ischial tuberosity.'),
    M('px-splints-traction', 'A cast that is too tight is most dangerous because it can cause:', 'Compartment syndrome and pressure sores', ['Delayed union only', 'Osteoporosis in a week', 'Joint infection'], 'Split the cast and review urgently if pain rises.'),    M('px-splints-traction', 'The usual maximum weight for skin traction is about:', '4 to 5 kg', ['1 kg', '15 kg', '25 kg'], 'The skin cannot bear more.'),
    M('px-splints-traction', 'Gardner-Wells tongs are used for:', 'Skull traction in cervical spine injuries', ['Femoral traction', 'Pelvic binding', 'Clavicle reduction'], 'Halo traction is an alternative.'),

    M('px-signs-tests', 'A positive Thomas test shows:', 'A fixed flexion deformity of the hip', ['Abductor weakness', 'ACL laxity', 'Hip dysplasia'], 'The other hip is flexed fully to flatten the lumbar spine.'),
    M('px-signs-tests', 'The Trendelenburg test is positive when:', 'The pelvis drops on the side opposite the standing leg', ['The pelvis rises on the opposite side', 'The knee flexes', 'The foot rolls over'], 'The abductors of the standing side are weak.'),
    M('px-signs-tests', 'The Froment sign tests the:', 'Adductor pollicis (ulnar nerve)', ['Abductor pollicis brevis (median nerve)', 'Extensor pollicis longus (radial nerve)', 'Opponens pollicis'], 'The thumb IP joint flexes to compensate.'),
    M('px-signs-tests', 'The Silfverskiold test separates:', 'Gastrocnemius tightness from soleus tightness', ['Achilles rupture from tendinopathy', 'Nerve palsy from muscle disease', 'Syndesmosis injury from sprain'], 'Dorsiflexion is tested with the knee flexed and extended.'),

    M('px-exam-shoulder-elbow', 'The empty can (Jobe) test examines the:', 'Supraspinatus', ['Subscapularis', 'Infraspinatus', 'Teres minor'], 'Resisted abduction at 90 degrees with the thumbs down.'),
    M('px-exam-shoulder-elbow', 'The lift-off test examines the:', 'Subscapularis', ['Supraspinatus', 'Teres minor', 'Deltoid'], 'The patient lifts the hand off the back against resistance.'),
    M('px-exam-shoulder-elbow', 'The normal carrying angle of the elbow in an adult is about:', '5 to 15 degrees of valgus', ['0 degrees', '30 degrees of varus', '40 degrees of valgus'], 'It is greater in women.'),
    M('px-exam-shoulder-elbow', 'The painful arc of supraspinatus tendinopathy is typically between:', '60 and 120 degrees of abduction', ['0 and 30 degrees', '120 and 180 degrees only', 'There is no arc'], 'AC joint pain is usually felt at 120 to 180 degrees.'),

    M('px-exam-hand-wrist', 'The Phalen test reproduces the symptoms of:', 'Carpal tunnel syndrome', ['Cubital tunnel syndrome', 'De Quervain tenosynovitis', 'Guyon canal syndrome'], 'The wrist is held flexed for up to a minute.'),
    M('px-exam-hand-wrist', 'The Allen test checks:', 'The patency of the radial and ulnar arteries', ['Median nerve function', 'A scaphoid fracture', 'Flexor tendon continuity'], 'It shows which artery supplies the hand.'),
    M('px-exam-hand-wrist', 'The Finkelstein test is positive in:', 'De Quervain tenosynovitis', ['Trigger finger', 'Scaphoid fracture', 'Dupuytren disease'], 'Ulnar deviation with the thumb in the palm causes pain.'),
    M('px-exam-hand-wrist', 'To test flexor digitorum superficialis you should:', 'Hold the other fingers extended and ask for PIP flexion', ['Flex the DIP joint only', 'Extend the wrist', 'Hold the MCP joint flexed'], 'Blocking the others removes the action of the profundus.'),

    M('px-exam-spine', 'The Schober test measures:', 'Lumbar spine flexion', ['Cervical rotation', 'Chest expansion', 'Hip abduction'], 'A normal increase is more than about 5 cm.'),
    M('px-exam-spine', 'The Spurling test reproduces:', 'Cervical radicular arm pain', ['Lumbar claudication', 'Hip pain', 'Carpal tunnel pain'], 'It uses neck extension, side bending and axial pressure.'),
    M('px-exam-spine', 'Chest expansion under about 2.5 cm suggests:', 'Ankylosing spondylitis', ['Scoliosis', 'Disc prolapse', 'Spondylolisthesis'], 'The costovertebral joints are affected.'),
    M('px-exam-spine', 'The Adams forward bend test shows:', 'A rib hump in structural scoliosis', ['A disc prolapse', 'A pars defect', 'Hip dysplasia'], 'A scoliometer can measure the angle.'),

    M('px-exam-hip', 'True leg length is measured from the:', 'ASIS to the medial malleolus', ['Umbilicus to the medial malleolus', 'Greater trochanter to the heel', 'L5 to the foot'], 'Apparent length is measured from the umbilicus.'),
    M('px-exam-hip', 'A hip adduction contracture produces:', 'Apparent shortening', ['Apparent lengthening', 'True lengthening', 'No change'], 'The pelvis tilts up on that side.'),
    M('px-exam-hip', 'The Galeazzi sign shows:', 'A difference in femoral or tibial length with the knees flexed', ['Abductor weakness', 'Fixed flexion', 'Femoral anteversion'], 'It is used in the infant hip.'),
    M('px-exam-hip', 'The FABER test stresses the:', 'Hip and sacroiliac joint', ['Knee collateral ligaments', 'Ankle syndesmosis', 'Lumbar disc'], 'FABER means flexion, abduction and external rotation.'),

    M('px-exam-knee', 'The McMurray test detects:', 'Meniscal tears', ['ACL tears', 'Patellar instability', 'PCL injury'], 'A click or pain is felt on rotating the flexed knee.'),
    M('px-exam-knee', 'A positive posterior sag sign suggests:', 'PCL injury', ['ACL injury', 'MCL injury', 'Meniscal tear'], 'The tibia drops back with the knee flexed to 90 degrees.'),
    M('px-exam-knee', 'The patellar tap sign detects:', 'A large knee effusion', ['Patellar instability', 'A ligament tear', 'A plica'], 'The bulge sign detects a small effusion.'),
    M('px-exam-knee', 'The J sign is seen in:', 'Patellar maltracking', ['ACL deficiency', 'Meniscal tear', 'Baker cyst'], 'The patella jumps laterally in terminal extension.'),

    M('px-exam-foot-ankle', 'The Thompson (Simmonds) test is positive when:', 'Squeezing the calf produces no plantarflexion', ['Squeezing produces dorsiflexion', 'The foot is cold', 'The pulses are absent'], 'It indicates a ruptured Achilles tendon.'),
    M('px-exam-foot-ankle', 'In a flexible flatfoot, standing on tiptoe:', 'Restores the medial arch and inverts the heel', ['Leaves the arch flat', 'Everts the heel', 'Causes a snap'], 'A rigid flatfoot does not change.'),
    M('px-exam-foot-ankle', 'The anterior drawer test of the ankle assesses the:', 'ATFL', ['Deltoid ligament', 'Syndesmosis', 'Spring ligament'], 'The talus slides forward in the mortise.'),
    M('px-exam-foot-ankle', 'Medial heel pain with the first steps in the morning suggests:', 'Plantar fasciitis', ['Achilles rupture', 'Tarsal coalition', 'Gout'], 'Pain is worst at the medial calcaneal tubercle.'),

    M('px-neuro-exam', 'The knee jerk is mainly supplied by the:', 'L3 and L4 roots', ['S1 root', 'L5 root', 'C6 root'], 'The femoral nerve carries it.'),
    M('px-neuro-exam', 'The ankle jerk tests mainly the:', 'S1 root', ['L4 root', 'L5 root', 'L2 root'], 'The tibial nerve is the pathway.'),
    M('px-neuro-exam', 'Wrist drop with sensory loss in the first dorsal web suggests injury of the:', 'Radial nerve', ['Median nerve', 'Ulnar nerve', 'Axillary nerve'], 'The lesion is above the elbow if the triceps is also weak.'),
    M('px-neuro-exam', 'Numbness in a regimental badge area suggests injury of the:', 'Axillary nerve', ['Radial nerve', 'Musculocutaneous nerve', 'Suprascapular nerve'], 'Check deltoid contraction too.'),

    M('px-procedures', 'The first step in any procedure station is:', 'Introducing yourself, explaining and taking consent', ['Opening the sterile pack', 'Marking the skin', 'Applying the dressing'], 'Check identity and allergies too.'),
    M('px-procedures', 'After applying a plaster you should tell the patient to return urgently for:', 'Severe pain, swelling, numbness or colour change', ['A change in the weather', 'Mild itching only', 'A loose bandage on day one'], 'These are signs of compartment syndrome.'),
    M('px-procedures', 'Before an intra-articular injection you must exclude:', 'Infection of the joint or the overlying skin', ['An old fracture', 'A family history of gout', 'An old scar'], 'Infection is an absolute contraindication.'),
    M('px-procedures', 'Before inflating a tourniquet you should:', 'Exsanguinate the limb and record the time', ['Inflate over bare skin', 'Leave it on for 4 hours', 'Inflate before exsanguination'], 'Use the lowest safe pressure.'),

    M('px-communication', 'SPIKES is a protocol for:', 'Breaking bad news', ['Handover', 'Fracture classification', 'Consent for surgery'], 'The steps run from setting to strategy.'),
    M('px-communication', 'SBAR stands for:', 'Situation, background, assessment and recommendation', ['Surgery, bed, allergy and risk', 'Sign, bleep, ask and report', 'Staff, ward, admission and result'], 'It is used for handover and escalation.'),
    M('px-communication', 'An angry relative is best handled by:', 'Listening calmly, acknowledging concern and explaining the plan', ['Arguing', 'Leaving the ward', 'Ignoring them'], 'Offer a follow-up conversation.'),
    M('px-communication', 'The best way to explain a procedure to a patient is:', 'Simple words in their own language, checking their understanding', ['Medical terms only', 'A written form only', 'English only'], 'Ask them to repeat the plan back to you.'),

    M('px-common-cases', 'The four components of clubfoot are:', 'Cavus, adductus, varus and equinus', ['Calcaneus, abduction, valgus and equinus', 'Cavus, abduction, valgus and equinus', 'Planus, adductus, varus and equinus'], 'The mnemonic is CAVE.'),
    M('px-common-cases', 'In Volkmann contracture the fingers extend better when:', 'The wrist is flexed', ['The wrist is extended', 'The elbow is extended', 'The shoulder is abducted'], 'The shortened flexors are slackened by wrist flexion.'),
    M('px-common-cases', 'In a case of chronic osteomyelitis you should look for:', 'Sinus, scar, tenderness, deformity, limb length and joint stiffness', ['Only fever', 'Only the blood count', 'Nothing besides the X-ray'], 'Ask about discharge and previous surgery.'),
    M('px-common-cases', 'A claw hand with a thickened ulnar nerve at the elbow suggests:', 'Leprosy', ['Rheumatoid arthritis', 'Volkmann contracture', 'Cervical rib'], 'Look for anaesthetic patches too.')
  ]

  // Rotate so the right answer is not always first.
  const questions = rows.map((x, i) => {
    const n = x.options.length, k = (i + 2) % n
    return { id: `z${i + 1}`, ...x, options: x.options.map((_, j) => x.options[(j + k) % n]), answer: (n - k) % n }
  })

  const api = { topics, questions }
  if (typeof module !== 'undefined' && module.exports) module.exports = api
  else window.Practical = api
})()
