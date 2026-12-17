// Paper III notes: basics, sports, hand, foot, upper limb and rehabilitation. Original summaries of standard
// textbook facts, written for short essays. Not yet checked by a specialist. Rows: [topic id, points, high yield, viva, ...MCQs].
;(function () {
  const rows = [
    ['frozen-shoulder', [
      'Painful global restriction of active and passive movement with a normal X-ray; external rotation is lost first. Commoner at 40 to 60 years, in diabetes and thyroid disease, and after immobilisation.',
      'Stages: freezing (pain, 2 to 9 months), frozen (stiffness, 4 to 12 months) and thawing (recovery, over 5 months or more).',
      'Pathology: fibroblastic contracture of the capsule, especially the rotator interval and coracohumeral ligament.',
      'Treatment: analgesia and gentle exercise, intra-articular steroid, hydrodilatation; manipulation under anaesthesia or arthroscopic capsular release if stiffness persists.'
    ], 'Loss of passive external rotation with a normal X-ray is the clue.',
    ['How do you tell frozen shoulder from a cuff tear?', 'What are the risks of manipulation?'],
    ['The movement usually lost first and most in frozen shoulder is:', 'External rotation', 'Flexion', 'Extension', 'Internal rotation only', 'Contracture of the rotator interval limits external rotation.'],
    ['Which condition is most strongly associated with frozen shoulder?', 'Diabetes mellitus', 'Gout', 'Osteopetrosis', 'Haemophilia', 'Diabetes increases both the risk and the duration.'],
    ['A normal radiograph with loss of both active and passive movement suggests:', 'Frozen shoulder', 'Large cuff tear', 'Glenohumeral osteoarthritis', 'Chronic dislocation', 'A cuff tear keeps passive movement; arthritis and dislocation show on X-ray.'],
    ['The correct order of the stages of frozen shoulder is:', 'Freezing, frozen, thawing', 'Frozen, freezing, thawing', 'Thawing, freezing, frozen', 'Freezing, thawing, frozen', 'Pain comes first, then stiffness, then recovery.']],

    ['epicondylitis', [
      'Lateral epicondylitis: angiofibroblastic degeneration of extensor carpi radialis brevis origin from overuse, not true inflammation. Pain on resisted wrist and middle finger extension (Cozen and Mill tests).',
      'Differentials: radial tunnel syndrome, radiocapitellar arthritis, plica and cervical radiculopathy.',
      'Treatment: activity change, eccentric exercise and counterforce brace; most settle in 1 to 2 years. Injections give short-term relief only for steroid; PRP is an option.',
      'Surgery after 6 to 12 months of failure: excision of the diseased tendon (Nirschl), open or arthroscopic. Medial epicondylitis affects the flexor-pronator origin; check the ulnar nerve.'
    ], 'The tendon is ECRB.',
    ['Describe Cozen test.', 'What is Nirschl procedure?']],

    ['meniscus-knee', [
      'Tears: longitudinal, bucket handle, radial, horizontal and root. Repair red-zone tears; trim only unstable irreparable tears.',
      'Discoid lateral meniscus: Watanabe types complete, incomplete and Wrisberg. Snapping knee in a child; saucerise and stabilise if symptomatic.',
      'Internal derangement: mechanical symptoms from meniscus, loose body, cruciate tear or plica; examine with McMurray, Thessaly and Lachman tests, confirm with MRI.',
      'Meniscal cyst and popliteal cyst are related to intra-articular pathology.'
    ], 'Save the meniscus: repair where blood supply allows.',
    ['What is the Wrisberg type of discoid meniscus?', 'Which tears are repairable?']],

    ['articular-cartilage', [
      'Zones: superficial (parallel type II collagen), middle, deep (perpendicular fibres), tidemark and calcified cartilage. No blood or nerve supply; nutrition by diffusion with loading.',
      'Matrix: water 65 to 80 percent, type II collagen for tensile strength and proteoglycans (aggrecan with chondroitin and keratan sulphate on hyaluronan) for compression.',
      'Osteoarthritis: early rise in water, loss of proteoglycan, then collagen breakdown by matrix metalloproteinases.',
      'Repair: partial thickness injury does not heal; full thickness heals with fibrocartilage. Options: microfracture, mosaicplasty, autologous chondrocyte implantation and allograft.'
    ], 'Draw the zones with the direction of collagen fibres.',
    ['What is the role of aggrecan?', 'Why does cartilage heal poorly?']],

    ['minimal-access', [
      'Arthroscope: rigid lens system (4 mm, 30 degrees for the knee and shoulder), light source, camera, irrigation and shaver.',
      'Principles: triangulation, correct portals, adequate distension and visualisation, systematic examination of the whole joint.',
      'Uses: diagnosis, meniscus and ligament surgery, loose bodies, synovectomy, cuff and labral repair, hip and small joints.',
      'Complications: iatrogenic cartilage damage, haemarthrosis, infection, nerve injury, fluid extravasation and DVT.'
    ], 'Knee portals: anterolateral for the scope, anteromedial for instruments.',
    ['Why is a 30 degree scope used?', 'Name the portals for knee arthroscopy.']],

    ['orthopaedic-imaging', [
      'MRI: T1 shows anatomy (fat bright), T2 and STIR show fluid and oedema. Best for soft tissue, marrow, disc and early AVN. Contraindicated with some pacemakers and metal fragments.',
      'CT: bone detail, fracture planning and tumour matrix.',
      'Bone scan: technetium-99m MDP shows bone turnover in three phases; used for metastases, occult fracture, infection and osteoid osteoma. It may be cold in myeloma.',
      'Other isotopes: gallium and labelled white cells for infection; FDG PET-CT for staging; DEXA for bone density.'
    ], 'For any modality: principle, uses, limitations.',
    ['What are the phases of a bone scan?', 'Which lesions may be cold on a bone scan?']],

    ['gait', [
      'Gait cycle: stance about 60 percent (initial contact, loading response, mid stance, terminal stance, pre-swing) and swing 40 percent (initial, mid and terminal swing). Double support occurs twice.',
      'Determinants of gait (Saunders): pelvic rotation, pelvic tilt, knee flexion in stance, foot and ankle motion (two) and lateral pelvic displacement.',
      'Abnormal gaits: antalgic (short stance), Trendelenburg, short limb, high stepping, stiff knee, scissoring, crouch, ataxic and festinant.',
      'Running has a float phase and no double support.'
    ], 'Draw the cycle with percentages.',
    ['Why is the stance phase short in antalgic gait?', 'What causes a high stepping gait?']],

    ['hand-conditions', [
      'Madelung deformity: disturbed growth of the volar-ulnar part of the distal radial physis; bayonet wrist with prominent ulnar head, in adolescent girls; Vickers ligament; linked to Leri-Weill dyschondrosteosis. Treat with ligament release and physiolysis early, radial osteotomy later.',
      'Complex regional pain syndrome (Sudeck dystrophy): pain out of proportion, swelling, colour and sweating change, stiffness and patchy osteopenia after trauma; Budapest criteria; early physiotherapy, analgesia, neuropathic drugs and sympathetic block.',
      'Dupuytren contracture: palmar fascia disease with ring and little finger flexion.',
      'Kirner deformity and camptodactyly are other finger deformities to know.'
    ], 'Prevention and early movement matter most in CRPS.',
    ['What is Vickers ligament?', 'What are the Budapest criteria?']],

    ['extensor-tendon', [
      'Eight zones; odd numbers lie over joints.',
      'Mallet finger (zone 1): loss of active DIP extension; splint in extension for 6 to 8 weeks continuously; fix if a large fragment with volar subluxation.',
      'Boutonniere (zone 3, central slip): PIP flexion and DIP hyperextension; Elson test; splint PIP in extension.',
      'Swan neck: PIP hyperextension and DIP flexion from mallet, volar plate laxity or intrinsic tightness.'
    ], 'Elson test finds a central slip injury early.',
    ['How long do you splint a mallet finger?', 'Why does boutonniere develop late?']],

    ['brachial-plexus', [
      'Roots C5 to T1, then trunks, divisions, cords and branches. Traction injury in motorcycle crashes is commonest in adults.',
      'Preganglionic (avulsion) signs: Horner syndrome, winged scapula, paralysed hemidiaphragm, severe deafferentation pain, pseudomeningocele on MRI or CT myelogram and normal sensory potentials with no sensation.',
      'Timing: immediate repair for sharp open injury; otherwise explore at 3 to 6 months if no recovery.',
      'Options: nerve grafting, nerve transfers (Oberlin ulnar fascicle to biceps, spinal accessory to suprascapular), free functioning muscle, tendon transfers and shoulder fusion. Priority: elbow flexion, then shoulder stability.'
    ], 'Separate preganglionic from postganglionic first.',
    ['Why is sensory conduction normal in root avulsion?', 'What is the Oberlin transfer?']],

    ['heel-pain', [
      'Plantar fasciitis: degenerative change at the medial calcaneal origin; first-step pain and tenderness. The spur is incidental.',
      'Treatment: stretching of calf and fascia, heel pad, night splint, weight control; steroid injection with risk of rupture, shockwave therapy; fasciotomy rarely.',
      'Differentials: tarsal tunnel syndrome, Baxter nerve entrapment, stress fracture, fat pad atrophy, Sever disease and seronegative arthritis.',
      'Morton neuroma is forefoot pain, usually the third web space.'
    ], 'More than nine in ten settle without surgery.',
    ['Why is pain worst with the first step?', 'What is the windlass mechanism?']],

    ['planus-cavus', [
      'Adult acquired flatfoot: usually tibialis posterior dysfunction. Johnson and Strom stages: I tendinitis, no deformity; II flexible deformity; III rigid; IV (Myerson) ankle valgus.',
      'Signs: too many toes, failure of single heel raise.',
      'Treatment: orthosis; stage II flexor digitorum longus transfer with calcaneal osteotomy; stage III triple arthrodesis.',
      'Pes cavus: look for a neurological cause (Charcot-Marie-Tooth, spine). Coleman block test shows whether the hindfoot varus is flexible and driven by the first ray.'
    ], 'Stage decides surgery: flexible gets transfer and osteotomy, rigid gets fusion.',
    ['What is the too many toes sign?', 'Describe the Coleman block test.']],

    ['foot-drop', [
      'Causes by level: L5 root, sciatic nerve (hip surgery, posterior dislocation, injection), common peroneal nerve at the fibular neck, neuropathy (leprosy, diabetes) and muscle or motor neuron disease.',
      'Level test: inversion is lost in L5 root lesions but spared in peroneal nerve palsy; EMG of the short head of biceps separates sciatic from peroneal.',
      'Treatment: cause first, ankle-foot orthosis, nerve repair or graft early.',
      'No recovery after about a year: tibialis posterior transfer through the interosseous membrane; fusion if fixed deformity.'
    ], 'Check inversion to localise.',
    ['Which muscle do you transfer for foot drop?', 'Why does the peroneal part of the sciatic nerve suffer more?']],

    ['kienbock-wrist', [
      'Kienbock disease: avascular necrosis of the lunate; young adult with dorsal wrist pain and weak grip; associated with negative ulnar variance.',
      'Lichtman stages: I normal X-ray, MRI positive; II sclerosis; IIIA collapse with normal scaphoid angle; IIIB collapse with fixed scaphoid rotation; IIIC fragmentation; IV carpal arthritis.',
      'Treatment: immobilise early; radial shortening if ulnar negative; vascularised bone graft; scaphotrapezial or scaphocapitate fusion or proximal row carpectomy for collapse; wrist fusion for arthritis.',
      'SLAC wrist progresses radial styloid, then radioscaphoid, then capitolunate: proximal row carpectomy or four-corner fusion.'
    ], 'Treatment follows the Lichtman stage and ulnar variance.',
    ['Why is the radiolunate joint spared in SLAC?', 'What is ulnar variance?']],

    ['malunion-upper-limb', [
      'Cubitus varus: from malreduced supracondylar fracture (medial tilt and internal rotation); mainly cosmetic, with risk of lateral condyle fracture and tardy instability.',
      'Measure the carrying angle and Baumann angle.',
      'Correction: lateral closing wedge (French) osteotomy, dome or step-cut osteotomy, usually a year or more after fracture.',
      'Neglected Monteggia: ulnar osteotomy with or without annular ligament reconstruction. Distal radius malunion: corrective osteotomy with graft.'
    ], 'Cubitus varus does not remodel.',
    ['What is the French osteotomy?', 'What complications can follow correction?']],

    ['rehab-principles', [
      'Aims: relieve pain, restore movement and strength, and return function. Exercise is passive, active assisted, active and resisted.',
      'Heat: hot packs and paraffin wax (superficial); short wave diathermy (27.12 MHz electromagnetic, deep heating) and ultrasound (deep). Avoid short wave with metal implants, pacemakers, pregnancy, malignancy and impaired sensation.',
      'Hydrotherapy uses buoyancy to unload joints and warmth to relax muscle.',
      'Gait aids: a stick goes in the hand opposite the painful hip; crutches need strong triceps and latissimus.'
    ], 'Give the frequency and contraindications of short wave diathermy.',
    ['Why is a stick held in the opposite hand?', 'List the contraindications of short wave diathermy.']],

    ['examination-skills', [
      'Referred pain: hip pain felt at the knee (obturator nerve); spine to buttock and leg; neck to shoulder and arm; diaphragm, heart and lung to the shoulder; abdomen and pelvis to the back.',
      'Investigate by history and examining the joint above and below, neurological and vascular examination, then targeted imaging, nerve studies and diagnostic injections.',
      'Every examination: look, feel, move, measure, special tests and neurovascular status.',
      'Screen for red flags: night pain, weight loss, fever, neurological loss and past malignancy.'
    ], 'A child with knee pain needs the hip examined.',
    ['Why is hip pain referred to the knee?', 'What are the red flags in back pain?']],

    ['ilizarov-deformity', [
      'Distraction osteogenesis: low energy corticotomy, latency of 5 to 7 days, distraction about 1 mm a day in four steps, then consolidation about twice as long as distraction. New bone forms by intramembranous ossification.',
      'Uses: lengthening, deformity correction, bone transport for defects and infected non-union, and joint contractures. Ilizarov hip reconstruction: proximal valgus-extension osteotomy for pelvic support and a distal osteotomy for length and alignment.',
      'Chondrodiastasis lengthens by slow distraction across an open growth plate (about 0.25 to 0.5 mm a day).',
      'Problems: pin site infection, joint stiffness, delayed regenerate, nerve injury and axis deviation.'
    ], 'Quote latency, rate and rhythm.',
    ['What is the law of tension stress?', 'How do you manage a poor regenerate?']]
  ]
  if (typeof module !== 'undefined') module.exports = rows
  else window.ColdNotes3 = rows
})()
