// More revision notes and MCQs, written as original summaries of standard textbook facts.
// Each note id matches a syllabus topic id. Always check against your textbooks and local guidelines.
;(function () {
  // [id, area, room, title, searchTerm, points, highYield, viva]
  const N = (id, area, channel, title, searchTerm, points, highYield, viva) =>
    ({ id, area, channel, title, searchTerm, points, highYield, viva })

  const topics = [
    N('polytrauma', 'Trauma', 'trauma', 'Polytrauma and damage control', 'polytrauma damage control orthopaedics', [
      'Follow ATLS: airway, breathing, circulation, disability, exposure. Life-threatening problems are treated before fractures.',
      'The lethal triad is hypothermia, acidosis and coagulopathy. Patients with it do badly with long operations.',
      'Damage control orthopaedics means quick temporary stabilisation (external fixation, splints) and delayed definitive fixation once physiology is restored.',
      'Fat embolism syndrome (hypoxia, petechiae, confusion) classically appears 24 to 72 hours after long bone fracture.'
    ], 'In a shocked patient with a pelvic or femoral fracture, control bleeding and resuscitate first. Definitive fixation can wait.',
    ['What is the lethal triad and why does it change your surgical plan?', 'How do you decide between early total care and damage control?']),

    N('fixation-principles', 'Trauma', 'trauma', 'Principles of fracture fixation', 'fracture fixation principles absolute relative stability', [
      'Absolute stability (lag screw with neutralisation plate, compression plate) gives primary bone healing with no callus.',
      'Relative stability (nail, bridge plate, external fixator, cast) allows micromotion and gives callus (secondary healing).',
      'A lag screw compresses by gripping only the far fragment: a gliding hole in the near cortex and a threaded hole in the far cortex.',
      "Perren's strain theory: tissue tolerates only limited strain. Lamellar bone about 2 percent, granulation tissue far more, so a large gap with motion produces fibrous tissue."
    ], 'Simple fracture patterns suit absolute stability. Comminuted fractures suit relative stability, which keeps the biology intact.',
    ['When would you choose a bridge plate over compression plating?', 'Explain how a lag screw achieves compression.']),

    N('nonunion-malunion', 'Trauma', 'trauma', 'Non-union and bone defects', 'nonunion classification treatment Masquelet', [
      'Weber and Cech: hypertrophic (elephant foot, horse hoof) shows callus and needs stability. Atrophic shows none and needs biology.',
      'Work up for infection, smoking, nutrition, metabolic and endocrine causes, and instability before choosing treatment.',
      'The Masquelet technique: debride, place a cement spacer to form an induced membrane, then graft the cavity after about 4 to 8 weeks.',
      'Autologous bone graft is the gold standard for biology. Bone transport (Ilizarov) fills larger segmental defects.'
    ], 'Always exclude infection in a non-union. An infected non-union is treated with debridement and staged reconstruction.',
    ['How do you tell hypertrophic from atrophic non-union and how does treatment differ?', 'Describe the stages of the Masquelet technique.']),

    N('pelvis-acetabulum', 'Trauma', 'trauma', 'Pelvic ring and acetabular fractures', 'pelvic ring fracture Young Burgess acetabulum Letournel', [
      'Young-Burgess: APC (open book) I to III, lateral compression (LC) I to III, vertical shear, and combined. APC III has complete posterior SI ligament disruption.',
      'Tile: A stable, B rotationally unstable but vertically stable, C rotationally and vertically unstable.',
      'Bleeding is mainly venous and from fracture surfaces. Apply a pelvic binder at the level of the greater trochanters, then consider external fixation, packing or angioembolisation.',
      'Blood at the urethral meatus means a urethral injury: do a retrograde urethrogram before catheterising. Acetabulum: Judet views and Letournel classification (5 elementary and 5 associated patterns).'
    ], 'Hypotension with a pelvic fracture: bind early, stabilise, and look for other sources of bleeding too.',
    ['How do you manage an unstable pelvic fracture in the resuscitation room?', 'Name the elementary acetabular fracture patterns.']),

    N('proximal-humerus', 'Trauma', 'trauma', 'Proximal humerus fractures', 'proximal humerus fracture Neer classification', [
      'Neer: four parts (greater tuberosity, lesser tuberosity, articular head, shaft). A part counts only if displaced more than 1 cm or angulated more than 45 degrees.',
      'Most fractures are minimally displaced and are treated in a sling with early movement.',
      'Main blood supply is the anterior circumflex humeral artery (arcuate branch). Four-part and anatomical neck fractures carry higher avascular necrosis risk.',
      'The axillary nerve is at risk. Test sensation over the lateral deltoid. Options for displaced fractures: locking plate, hemiarthroplasty or reverse shoulder arthroplasty in older patients.'
    ], 'Document axillary nerve function before any treatment. Deltoid contraction is unreliable when the patient is in pain.',
    ['How do you classify a proximal humerus fracture?', 'When would you choose reverse shoulder arthroplasty?']),

    N('humeral-shaft', 'Trauma', 'trauma', 'Humeral shaft fractures and radial nerve palsy', 'humeral shaft fracture radial nerve palsy', [
      'Radial nerve palsy occurs in about 10 percent and is usually a neurapraxia. Most recover without surgery.',
      'Holstein-Lewis: spiral fracture of the distal third with a higher risk of radial nerve injury.',
      'Most closed fractures heal in a functional (Sarmiento) brace. Roughly 20 degrees anterior angulation, 30 degrees varus and 3 cm shortening are acceptable.',
      'Surgery is considered for open fractures, vascular injury, polytrauma, a floating elbow, bracing failure and pathological fractures.'
    ], 'A radial nerve palsy present at injury is observed. Loss after manipulation or open injury makes exploration more likely.',
    ['What is a Holstein-Lewis fracture?', 'How do you manage a closed humeral shaft fracture with a wrist drop?']),

    N('elbow-forearm', 'Trauma', 'trauma', 'Elbow and forearm fractures', 'Monteggia Galeazzi terrible triad radial head fracture', [
      'Monteggia: ulna fracture with radial head dislocation. Bado type I (anterior) is the commonest. The radiocapitellar line must pass through the capitellum in every view.',
      'Galeazzi: fracture of the radial shaft with distal radioulnar joint (DRUJ) disruption. Fix the radius and then test the DRUJ.',
      'Terrible triad: elbow dislocation with radial head and coronoid fractures. It is unstable and usually needs surgery.',
      'Adult both-bone forearm fractures need plating with restoration of radial bow. Children are mostly treated closed.'
    ], 'In any isolated ulna fracture, look for a radial head dislocation. Missed Monteggia injuries are a classic error.',
    ['Describe the Bado classification.', 'Why do Galeazzi fractures need surgery in adults?']),

    N('distal-radius', 'Trauma', 'hand', 'Distal radius fractures', 'distal radius fracture Colles Smith Barton', [
      'Colles: extra-articular with dorsal displacement (dinner-fork deformity). Smith: volar displacement. Barton: intra-articular rim fracture. Chauffeur: radial styloid.',
      'Normal values: radial inclination about 22 degrees, radial height about 11 to 12 mm, volar tilt about 11 degrees.',
      'Complications: acute carpal tunnel syndrome, delayed extensor pollicis longus rupture, malunion, stiffness and complex regional pain syndrome.',
      'Treatment: closed reduction and cast for stable patterns, or fixation (volar locking plate, K-wires) when unstable or intra-articular.'
    ], 'Delayed EPL rupture can follow even an undisplaced fracture. Always check median nerve function.',
    ['Describe the X-ray parameters you check after reduction.', 'What complications do you warn the patient about?']),

    N('hand-injuries', 'Hand', 'hand', 'Hand fractures and tendon injuries', 'hand fractures flexor tendon injury zones mallet finger', [
      'Flexor tendon zones I to V. Zone II (no-man\'s land) holds both FDS and FDP in the sheath and has the worst outcomes.',
      'Mallet finger (terminal extensor injury): splint the DIP joint in extension continuously for about 6 to 8 weeks.',
      'Bennett: intra-articular fracture-dislocation of the thumb metacarpal base. The abductor pollicis longus displaces the shaft. Rolando: comminuted version.',
      'Jersey finger is FDP avulsion, most often the ring finger. Check rotation of fingers in every metacarpal and phalangeal fracture.'
    ], 'Rotational malalignment of a finger is more disabling than angulation. Check by flexing all fingers.',
    ['Describe the zones of flexor tendon injury.', 'How do you treat a mallet finger?']),

    N('trochanteric-femur', 'Trauma', 'trauma', 'Intertrochanteric fractures', 'intertrochanteric fracture dynamic hip screw cephalomedullary nail', [
      'Extracapsular fractures, so the head blood supply is preserved and avascular necrosis is rare.',
      'Stable (posteromedial cortex intact) can be fixed with a sliding hip screw. Unstable, reverse oblique and subtrochanteric patterns need a cephalomedullary nail.',
      'Tip-apex distance under 25 mm lowers the risk of cut-out.',
      'Operate early (within 24 to 48 hours) in older adults. Mortality is high, so involve orthogeriatrics.'
    ], 'In reverse oblique fractures a sliding hip screw fails because the shaft medialises. Use a nail.',
    ['How do you decide between a sliding hip screw and a nail?', 'What is tip-apex distance?']),

    N('femoral-shaft', 'Trauma', 'trauma', 'Femoral shaft fractures', 'femoral shaft fracture intramedullary nailing', [
      'Locked reamed intramedullary nailing is the standard in adults.',
      'Blood loss can reach 1 to 1.5 litres. Expect shock and plan resuscitation.',
      'Early stabilisation reduces fat embolism and pulmonary complications.',
      'Ipsilateral femoral neck fracture is often missed. Image the neck on every femoral shaft fracture. A floating knee (femur plus tibia) has worse outcomes.'
    ], 'Look for an ipsilateral femoral neck fracture before and after nailing.',
    ['How do you manage a femoral shaft fracture in a polytrauma patient?', 'What are the complications of nailing?']),

    N('tibial-plateau', 'Trauma', 'trauma', 'Tibial plateau fractures', 'tibial plateau fracture Schatzker classification', [
      'Schatzker: I lateral split, II lateral split-depression (commonest), III pure lateral depression, IV medial plateau, V bicondylar, VI metaphyseal-diaphyseal dissociation.',
      'Medial plateau fractures (IV) are higher energy and may be a knee dislocation: check the popliteal artery and perform a vascular assessment.',
      'Swollen soft tissues: use a spanning external fixator, then fix definitively once the skin settles. Compartment syndrome is a risk.',
      'Fixation aims to restore the articular surface and axial alignment, usually with buttress plating and bone graft or substitute for depression.'
    ], 'Do not rush to plate swollen, blistered skin. Staged treatment lowers wound complications.',
    ['Describe the Schatzker classification.', 'What associated injuries do you look for?']),

    N('talus-calcaneus', 'Trauma', 'trauma', 'Talus and calcaneus fractures', 'talus fracture Hawkins calcaneus fracture Bohler angle', [
      'Hawkins classification of talar neck fractures: I undisplaced, II subtalar subluxation or dislocation, III also ankle dislocation, IV also talonavicular dislocation. Avascular necrosis risk rises with grade.',
      'The Hawkins sign (subchondral lucency at 6 to 8 weeks) suggests the talus is revascularising.',
      'Calcaneal fractures follow falls from height. Bohler angle (normally 20 to 40 degrees) is reduced. CT is used for the Sanders classification.',
      'About 10 percent of calcaneal fractures have an associated spinal fracture. Also watch for foot compartment syndrome.'
    ], 'After a fall from height with a calcaneal fracture, examine the spine.',
    ['Describe the Hawkins classification.', 'What does Bohler angle tell you?']),

    N('hip-dislocation', 'Trauma', 'trauma', 'Hip dislocation', 'traumatic hip dislocation posterior', [
      'Posterior dislocation is most common (about 90 percent), typically from a dashboard injury: limb shortened, flexed, adducted and internally rotated.',
      'Anterior dislocation: limb abducted and externally rotated.',
      'Reduce urgently, ideally within 6 hours, because avascular necrosis risk rises with delay.',
      'The sciatic nerve (peroneal division) is at risk. Check for an associated posterior wall fracture and get a CT after reduction.'
    ], 'Document neurovascular status before and after reduction.',
    ['How does a posterior hip dislocation present?', 'Why does timing of reduction matter?']),

    N('paediatric-fractures', 'Paediatrics', 'paediatrics', 'Paediatric fractures and growth plate injuries', 'Salter Harris classification paediatric fractures', [
      'Salter-Harris (SALTR): I Slipped (through the physis), II Above (metaphyseal fragment, commonest), III Lower (epiphysis, intra-articular), IV Through (metaphysis, physis and epiphysis), V Rammed (crush).',
      'Types III and IV need anatomical reduction. Type V has the worst prognosis because of growth arrest.',
      'Remodelling is better in younger children, near the joint and in the plane of joint motion.',
      'Suspect non-accidental injury with metaphyseal corner (bucket-handle) fractures, posterior rib fractures, fractures in non-walking infants and injuries of different ages.'
    ], 'A fracture history that does not fit the injury or the child\'s age needs safeguarding action.',
    ['Describe the Salter-Harris classification.', 'Which fracture patterns suggest child abuse?']),

    N('ddh', 'Paediatrics', 'paediatrics', 'Developmental dysplasia of the hip', 'developmental dysplasia of hip Pavlik harness Barlow Ortolani', [
      'Risk factors: female sex, first born, breech presentation, family history, oligohydramnios. The left hip is more often affected.',
      'Barlow tests whether a reduced hip can be dislocated. Ortolani reduces a dislocated hip with a clunk.',
      'Ultrasound (Graf) is used until the ossific nucleus appears at about 4 to 6 months, then X-ray.',
      'Under 6 months: Pavlik harness. Overtight flexion can cause femoral nerve palsy and forced abduction can cause avascular necrosis. Later: closed reduction and spica, then open reduction with or without osteotomy.'
    ], 'Late presentation: limited abduction, leg length discrepancy (Galeazzi sign) and Trendelenburg gait once walking.',
    ['How do you screen for DDH?', 'How does treatment change with age?']),

    N('perthes-scfe', 'Paediatrics', 'paediatrics', 'Perthes disease and slipped capital femoral epiphysis', 'Perthes disease SCFE slipped capital femoral epiphysis', [
      'Perthes: avascular necrosis of the femoral head in children aged about 4 to 8, more often boys. Stages: initial, fragmentation, reossification and remodelling.',
      'Herring lateral pillar classification (A, B, C) predicts outcome. Onset after age 8 and lateral pillar C do worse. Treatment aims to keep the head contained.',
      'SCFE: obese adolescent (10 to 16 years) with hip or knee pain. The epiphysis slips posteroinferiorly. Klein line fails to intersect the epiphysis.',
      'Stable SCFE (can bear weight): in situ pinning with one screw. Unstable SCFE has a high risk of avascular necrosis. Atypical age or body size: check endocrine causes.'
    ], 'Knee pain in an adolescent can come from the hip. Always examine and image the hip.',
    ['How do you classify SCFE and why?', 'What is the principle of treating Perthes disease?']),

    N('clubfoot', 'Paediatrics', 'paediatrics', 'Clubfoot (CTEV) and the Ponseti method', 'clubfoot Ponseti method congenital talipes equinovarus', [
      'Deformity components remembered as CAVE: Cavus, Adductus, Varus, Equinus.',
      'Ponseti: serial weekly casts. Correct the cavus first by supinating the forefoot (lift the first ray), abduct the foot around the talar head, and correct equinus last.',
      'Most need a percutaneous Achilles tenotomy, followed by a final cast for about 3 weeks.',
      'Bracing (foot abduction bar) is essential: full time for about 3 months, then nights until about 4 to 5 years. Relapse is mostly from poor brace use.'
    ], 'Never pronate the forefoot or the cavus worsens. Correct cavus before heel varus and equinus.',
    ['Describe the order of correction in the Ponseti method.', 'What are the causes of relapse?']),

    N('cerebral-palsy', 'Paediatrics', 'paediatrics', 'Cerebral palsy', 'cerebral palsy orthopaedic management hip surveillance', [
      'Spastic type is most common. GMFCS levels I to V describe gross motor function.',
      'Hip surveillance is essential: migration percentage above about 30 percent signals risk of dislocation.',
      'Spasticity can be treated with botulinum toxin, physiotherapy and bracing, and selective surgery (adductor release, hamstring lengthening, tendo-Achilles lengthening, hip osteotomy).',
      'Do gait analysis before multilevel surgery and operate on multiple levels at the same time to reduce repeated surgery.'
    ], 'Hip migration is often painless early. Regular pelvic X-rays catch it.',
    ['What is GMFCS?', 'How do you manage a hip at risk in a child with spastic quadriplegia?']),

    N('spinal-deformity', 'Spine', 'spine', 'Scoliosis', 'adolescent idiopathic scoliosis Cobb angle bracing', [
      'Scoliosis is a lateral curve with a Cobb angle above 10 degrees. Adolescent idiopathic scoliosis is the commonest type, usually a right thoracic curve in girls.',
      'Adams forward bend test shows the rib hump. Risser grade estimates remaining growth.',
      'Bracing is considered for curves of about 25 to 40 degrees in skeletally immature patients. Surgery is considered above about 45 to 50 degrees.',
      'Look for red flags (pain, left thoracic curve, neurological signs, early onset) and get an MRI because they suggest an underlying cause.'
    ], 'Painful or left thoracic curves are not idiopathic until proven otherwise. Do an MRI.',
    ['How do you assess a child with scoliosis?', 'When do you brace and when do you operate?']),

    N('knee-arthroplasty', 'Arthroplasty', 'arthroplasty', 'Total knee arthroplasty', 'total knee arthroplasty alignment balancing complications', [
      'Indications: end-stage arthritis with pain and disability after failed non-operative care. Active infection is a contraindication.',
      'Aims: neutral mechanical axis, restored joint line, balanced flexion and extension gaps and correct component rotation.',
      'Femoral component rotation is set parallel to the transepicondylar axis. Whiteside line is another landmark.',
      'Complications: infection, stiffness, instability, patellar maltracking, aseptic loosening, periprosthetic fracture and venous thromboembolism.'
    ], 'A tight flexion gap causes stiffness. A loose flexion gap causes instability. Balance both.',
    ['What are the goals of a TKA?', 'How do you choose between cruciate-retaining and posterior-stabilised designs?']),

    N('periprosthetic', 'Arthroplasty', 'arthroplasty', 'Periprosthetic joint infection', 'periprosthetic joint infection DAIR two-stage revision', [
      'Staphylococcus aureus and coagulase-negative staphylococci are the commonest organisms. Biofilm makes antibiotics alone unreliable.',
      'Diagnosis: clinical signs, raised ESR and CRP, synovial fluid white cell count and culture, and intra-operative cultures or histology. Use current ICM or MSIS criteria.',
      'Early infection (within about 4 weeks of surgery) or acute haematogenous infection with a stable implant: debridement, antibiotics and implant retention (DAIR) with modular exchange.',
      'Chronic infection: two-stage revision with an antibiotic cement spacer is the standard.'
    ], 'Do not start antibiotics before aspiration and cultures unless the patient is septic.',
    ['How do you investigate a painful hip replacement?', 'When is DAIR appropriate?']),

    N('avascular-necrosis', 'Arthroplasty', 'arthroplasty', 'Avascular necrosis of the femoral head', 'avascular necrosis femoral head Ficat Arlet core decompression', [
      'Causes: corticosteroids, alcohol, trauma (femoral neck fracture or dislocation), sickle cell disease, Gaucher disease, decompression sickness.',
      'Ficat-Arlet: stage I normal X-ray, stage II sclerosis or cysts, stage III crescent sign and collapse, stage IV secondary osteoarthritis.',
      'MRI is the most sensitive early test (double-line sign).',
      'Pre-collapse: core decompression (with or without grafting). After collapse: total hip arthroplasty.'
    ], 'A young patient with groin pain, risk factors and normal X-rays needs an MRI.',
    ['How do you stage AVN of the femoral head?', 'What are the options before collapse?']),

    N('shoulder-instability', 'Sports and shoulder', 'trauma', 'Shoulder instability', 'anterior shoulder instability Bankart Hill-Sachs Latarjet', [
      'Anterior dislocation is by far the commonest. Bankart lesion: avulsion of the anteroinferior labrum. Hill-Sachs lesion: impaction defect of the posterolateral humeral head.',
      'Young, active patients have a high recurrence rate after a first dislocation.',
      'Significant glenoid bone loss (about 20 to 25 percent, inverted-pear glenoid) favours a Latarjet coracoid transfer over soft tissue repair.',
      'Check the axillary nerve. Posterior dislocation is linked to seizures and electric shock and is often missed: the axillary view shows it.'
    ], 'Always take an axillary or Velpeau view. A posterior dislocation can look normal on an AP film.',
    ['What lesions are seen in recurrent anterior dislocation?', 'When is a Latarjet indicated?']),

    N('rotator-cuff', 'Sports and shoulder', 'trauma', 'Rotator cuff, impingement and frozen shoulder', 'rotator cuff tear impingement frozen shoulder adhesive capsulitis', [
      'Supraspinatus is the commonest tendon torn (Jobe empty-can test). Infraspinatus: external rotation lag. Teres minor: Hornblower sign. Subscapularis: lift-off and belly-press tests.',
      'Subacromial impingement: painful arc with positive Neer and Hawkins-Kennedy tests.',
      'Frozen shoulder (adhesive capsulitis): global loss of motion, external rotation lost first. Linked to diabetes and thyroid disease. Phases: freezing, frozen, thawing, over 1 to 3 years.',
      'Treat frozen shoulder with analgesia, physiotherapy and intra-articular steroid. Consider manipulation or capsular release if it fails.'
    ], 'Passive external rotation is also limited in frozen shoulder. In cuff tears it is usually preserved.',
    ['Which test examines which cuff muscle?', 'How do you distinguish frozen shoulder from a cuff tear?']),

    N('cruciate-ligaments', 'Sports and shoulder', 'trauma', 'ACL and PCL injuries', 'anterior cruciate ligament injury Lachman Segond fracture', [
      'ACL: Lachman test is the most sensitive and the pivot-shift test is the most specific. The Segond fracture (lateral tibial capsular avulsion) is almost pathognomonic.',
      'PCL: dashboard injury, posterior sag and posterior drawer tests. Many are treated non-operatively.',
      'ACL grafts: bone-patellar tendon-bone (bone-to-bone healing, anterior knee pain), hamstring and quadriceps tendon.',
      'Look for associated meniscal tears and collateral injury. Skeletally immature patients need physeal-sparing techniques.'
    ], 'Chronic ACL deficiency leads to meniscal damage and early arthritis. Rehabilitation and counselling matter as much as surgery.',
    ['How do you examine for ACL injury?', 'Compare the graft options for ACL reconstruction.']),

    N('cervical-spine', 'Spine', 'spine', 'Cervical spine injuries', 'cervical spine fractures Jefferson hangman odontoid', [
      'Jefferson fracture: C1 burst from axial load. Hangman fracture: bilateral C2 pars fracture (traumatic spondylolisthesis).',
      'Odontoid fractures (Anderson and D\'Alonzo): I tip, II base (highest non-union risk), III into the body.',
      'An atlanto-dens interval above 3 mm in adults suggests transverse ligament injury.',
      'Bilateral facet dislocation carries a high risk of cord injury. Immobilise, assess neurology and get CT and MRI before any reduction.'
    ], 'Clear the cervical spine only by validated criteria. Unconscious patients need imaging or a protocol.',
    ['Classify odontoid fractures.', 'What is the mechanism of a hangman fracture?']),

    N('thoracolumbar-fractures', 'Spine', 'spine', 'Thoracolumbar spine fractures', 'thoracolumbar fracture burst Chance fracture classification', [
      'Denis three columns: anterior, middle and posterior. A burst fracture involves the anterior and middle columns, with possible retropulsion into the canal.',
      'Chance fracture is a flexion-distraction injury (seat belt) with a high rate of associated intra-abdominal injuries.',
      'TLICS scores injury morphology, integrity of the posterior ligamentous complex and neurological status to guide surgery.',
      'Stable burst fractures without neurological deficit can be treated with bracing. Instability or deficit needs surgery.'
    ], 'Check the abdomen in a seat-belt injury. Check the PLC on MRI before calling a fracture stable.',
    ['Explain the three-column concept.', 'What is TLICS?']),

    N('spine-tb', 'Spine', 'spine', 'Spinal tuberculosis', 'spinal tuberculosis Pott spine management', [
      'Commonest site is the thoracolumbar region. The paradiscal pattern is the most common. Disc is relatively preserved early compared with pyogenic infection.',
      'Features: back pain, constitutional symptoms, gibbus, cold abscess, and neurological deficit (Pott paraplegia).',
      'Anti-tubercular therapy is the mainstay. Follow current national guidelines for regimen and duration.',
      'Surgery is for neurological deterioration, instability, large abscess, or severe or progressive kyphosis.'
    ], 'Most patients with early Pott spine, even with some deficit, respond to drugs and bracing. Operate for failure or instability.',
    ['How do you differentiate TB spine from pyogenic spondylodiscitis?', 'What are the indications for surgery?']),

    N('spinal-cord-injury', 'Spine', 'spine', 'Spinal cord injury', 'spinal cord injury ASIA central cord Brown-Sequard', [
      'ASIA grades: A complete (no sacral sparing), B sensory incomplete, C motor incomplete (less than half of key muscles at least grade 3), D motor incomplete (half or more), E normal.',
      'Central cord syndrome: older patient with hyperextension injury, arms weaker than legs.',
      'Brown-Sequard: ipsilateral weakness and loss of proprioception, contralateral loss of pain and temperature. Anterior cord syndrome has the worst motor prognosis.',
      'Neurogenic shock: hypotension with bradycardia and warm peripheries. Spinal shock ends with return of the bulbocavernosus reflex.'
    ], 'Look for sacral sparing: it separates complete from incomplete injury and changes prognosis.',
    ['Describe the ASIA impairment scale.', 'How does neurogenic shock differ from haemorrhagic shock?']),

    N('nerve-injury', 'Basic science', 'basic-science', 'Peripheral nerve injury', 'peripheral nerve injury Seddon Sunderland Wallerian degeneration', [
      'Seddon: neurapraxia (conduction block, full recovery), axonotmesis (axon disruption, endoneurium intact) and neurotmesis (complete disruption).',
      'Sunderland grades I to V (I neurapraxia, II axonotmesis, V neurotmesis).',
      'Wallerian degeneration occurs distal to the injury. Axons regenerate at about 1 mm per day. Tinel sign follows the advancing front.',
      'EMG denervation changes (fibrillation potentials) appear after about 2 to 3 weeks. Explore sharp lacerations early. Observe closed injuries for about 3 months.'
    ], 'A nerve that does not show Tinel progression or recovery by about 3 months in a closed injury needs further testing and exploration.',
    ['Compare Seddon and Sunderland classifications.', 'When do you explore a nerve injury?']),

    N('nerve-compression', 'Hand', 'hand', 'Nerve compression syndromes', 'carpal tunnel syndrome cubital tunnel ulnar nerve compression', [
      'Carpal tunnel (median nerve): night pain and tingling in thumb, index, middle and half of ring finger. Positive Phalen, Tinel and Durkan tests. Thenar atrophy is late.',
      'Sensation over the thenar eminence is spared because the palmar cutaneous branch arises proximal to the tunnel.',
      'Treat with night splints and steroid injection. Release surgery for persistent or severe disease and weakness.',
      'Cubital tunnel (ulnar nerve): numbness in ring and little fingers, Froment sign, Wartenberg sign, claw hand when advanced.'
    ], 'Constant numbness, wasting or weakness needs nerve conduction studies and earlier surgery.',
    ['Why is thenar sensation spared in carpal tunnel?', 'How do you differentiate ulnar nerve compression at the elbow and at Guyon canal?']),

    N('osteomyelitis', 'Infection', 'general', 'Osteomyelitis', 'osteomyelitis diagnosis treatment sequestrum involucrum', [
      'Staphylococcus aureus is the commonest organism. Salmonella is classically associated with sickle cell disease.',
      'In children, haematogenous infection starts in the metaphysis because of slow, sinusoidal blood flow.',
      'X-ray changes appear after 10 to 14 days. MRI is the most sensitive early. ESR and CRP help in diagnosis and follow-up.',
      'Chronic osteomyelitis: sequestrum (dead bone), involucrum (new bone sheath) and cloaca (drainage). Treat with debridement and 4 to 6 weeks or more of culture-directed antibiotics.'
    ], 'Take blood cultures and bone samples before antibiotics when the child is stable. Early MRI avoids delayed diagnosis.',
    ['Why is the metaphysis the common site in children?', 'Explain sequestrum, involucrum and cloaca.']),

    N('tumour-like-lesions', 'Tumour', 'tumour', 'Benign bone lesions and fibrous dysplasia', 'fibrous dysplasia unicameral bone cyst osteoid osteoma', [
      'Fibrous dysplasia: ground-glass appearance and a shepherd\'s crook deformity of the proximal femur. GNAS mutation. McCune-Albright syndrome has café-au-lait spots and endocrine problems.',
      'Unicameral bone cyst: children, proximal humerus or femur, fallen-fragment sign. Aneurysmal bone cyst: expansile with fluid-fluid levels on MRI.',
      'Osteoid osteoma: night pain relieved by aspirin or NSAIDs, a nidus under 1.5 cm. Treat with radiofrequency ablation or excision.',
      'Enchondroma is common in the phalanges of the hand. Multiple enchondromas suggest Ollier disease (with haemangiomas, Maffucci).'
    ], 'Pain at rest or at night in a child with a bone lesion needs a full work-up before assuming it is benign.',
    ['Describe the features of osteoid osteoma.', 'What imaging features suggest fibrous dysplasia?']),

    N('metabolic-bone', 'Basic science', 'basic-science', 'Metabolic bone disease', 'osteoporosis rickets osteomalacia Paget disease', [
      'Osteoporosis is defined by a DEXA T-score of -2.5 or lower. Fragility fractures of the spine, hip and wrist are typical. Treatment includes calcium, vitamin D and bisphosphonates.',
      'Rickets and osteomalacia: vitamin D deficiency with low or normal calcium, low phosphate and raised alkaline phosphatase. Widened, cupped physes and a rachitic rosary in children.',
      'Paget disease: raised alkaline phosphatase with normal calcium and phosphate, bone pain and deformity. Sarcomatous change is rare.',
      'Atypical femoral fractures (transverse, lateral cortex beaking) are linked to long-term bisphosphonate use.'
    ], 'After any fragility fracture, treat the bone disease as well as the fracture.',
    ['How do you diagnose and treat osteoporosis?', 'Compare biochemistry in osteoporosis, osteomalacia and Paget disease.']),
    N("approach-hip-pelvis", "Surgical approaches", "general", "Approaches to the hip and pelvis", "surgical approaches hip pelvis acetabulum", [
      "Smith-Petersen (anterior): plane between sartorius (femoral nerve) and tensor fasciae latae (superior gluteal nerve). The lateral femoral cutaneous nerve is at risk.",
      "Watson-Jones (anterolateral): plane between tensor fasciae latae and gluteus medius. Both share the superior gluteal nerve, so it is intermuscular rather than truly internervous.",
      "Hardinge (direct lateral): splits gluteus medius. Splitting more than about 5 cm above the greater trochanter risks the superior gluteal nerve and a Trendelenburg gait.",
      "Posterior (Moore, Kocher-Langenbeck): splits gluteus maximus. The sciatic nerve is at risk, and the ascending branch of the medial femoral circumflex artery should be protected.",
      "Ilioinguinal (Letournel): reaches the anterior column and inner table. Watch for the corona mortis, an anastomosis between the obturator and external iliac or inferior epigastric vessels."
    ], "The posterior approach has the highest dislocation risk unless the capsule and short rotators are repaired. Know the nerve at risk for every approach.",
    ["What is the internervous plane of the Smith-Petersen approach?", "Which nerve is at risk in a direct lateral approach and how do you avoid injuring it?"]),

    N("approach-shoulder-humerus", "Surgical approaches", "general", "Approaches to the shoulder and humerus", "deltopectoral approach humerus radial nerve", [
      "Deltopectoral: plane between deltoid (axillary nerve) and pectoralis major (pectoral nerves). The cephalic vein lies in the groove and is usually kept with the deltoid.",
      "The axillary nerve runs on the deep surface of deltoid, about 5 to 7 cm below the acromion. Avoid splitting the deltoid far distally.",
      "Posterior shoulder (Judet): plane between infraspinatus (suprascapular nerve) and teres minor (axillary nerve).",
      "Anterolateral humerus: split brachialis. The radial nerve lies between brachialis and brachioradialis in the distal third and is protected by brachialis.",
      "Posterior humerus (triceps splitting): the radial nerve lies in the spiral groove between the heads of triceps. Identify and protect it."
    ], "The musculocutaneous nerve is at risk from strong medial retraction of the conjoint tendon in the deltopectoral approach.",
    ["Describe the deltopectoral approach and the plane it uses.", "How do you protect the radial nerve in a posterior approach to the humerus?"]),

    N("approach-elbow-forearm", "Surgical approaches", "general", "Approaches to the elbow and forearm", "Henry Thompson Kocher approach forearm posterior interosseous nerve", [
      "Kocher (lateral elbow): plane between anconeus (radial nerve) and extensor carpi ulnaris (posterior interosseous nerve).",
      "Henry (anterior radius): proximally between brachioradialis (radial nerve) and pronator teres (median nerve). The forearm is supinated to move the posterior interosseous nerve (PIN) away.",
      "Thompson (dorsal radius): between extensor carpi radialis brevis and extensor digitorum. The forearm is pronated to move the PIN away. The PIN lies within supinator.",
      "Subcutaneous border of the ulna: plane between flexor carpi ulnaris (ulnar nerve) and extensor carpi ulnaris (PIN).",
      "Posterior elbow with olecranon osteotomy exposes the distal humerus. The ulnar nerve must be identified and protected."
    ], "Henry: supinate. Thompson: pronate. In both the aim is to keep the PIN away from the dissection.",
    ["How do you protect the posterior interosseous nerve in the Henry and Thompson approaches?", "Which approach exposes the distal humerus and what are its risks?"]),

    N("fat-embolism-crush", "Trauma", "trauma", "Fat embolism, crush syndrome and fracture complications", "fat embolism crush syndrome", [
      "Fat embolism syndrome: respiratory distress, neurological change and a petechial rash (axillae, conjunctivae, upper chest) 24 to 72 hours after long bone or pelvic fracture. Gurd criteria help diagnosis.",
      "Treatment is supportive (oxygen, ventilation). Early fracture stabilisation lowers the risk.",
      "Crush syndrome: muscle necrosis leads to myoglobinuria, hyperkalaemia, acidosis and acute kidney injury. Start intravenous fluids early and monitor the ECG for hyperkalaemia.",
      "Myositis ossificans: heterotopic bone in muscle (brachialis at the elbow, quadriceps). Avoid massage and forced stretching. Excise only after maturation if it limits movement.",
      "Complex regional pain syndrome: pain out of proportion with allodynia and vasomotor change. Early mobilisation and physiotherapy. Vitamin C reduces the risk after wrist fracture."
    ], "Hyperkalaemia is what kills in crush syndrome. Give fluids early and watch the potassium and ECG.",
    ["How do you diagnose fat embolism syndrome?", "What is the initial management of crush syndrome?"]),

    N("vascular-injuries", "Trauma", "trauma", "Vascular injuries and limb salvage", "extremity vascular injury ankle brachial index", [
      "Hard signs (pulsatile bleeding, expanding haematoma, absent pulse, bruit or thrill, signs of ischaemia) mean immediate surgical exploration.",
      "Soft signs (history of bleeding, nerve deficit, diminished pulse, nearby fracture) need an ankle-brachial index and imaging. An index below 0.9 needs further imaging.",
      "Order of work: restore flow early with a temporary shunt, stabilise the bone, then repair the vessel and perform fasciotomy.",
      "Muscle tolerates warm ischaemia for about 6 hours. Prolonged ischaemia needs prophylactic fasciotomy because of reperfusion swelling.",
      "MESS scores skeletal and soft tissue injury, ischaemia, shock and age. A high score suggests amputation but must not replace judgement."
    ], "Knee dislocation and supracondylar humerus fractures with a pulseless hand should always raise the question of arterial injury.",
    ["What are hard and soft signs of vascular injury?", "What is the sequence of treatment for a limb with fracture and vascular injury?"]),

    N("pathological-fractures", "Tumour", "tumour", "Pathological fractures and metastatic bone disease", "pathological fracture metastatic bone Mirels score", [
      "Mirels score uses site, pain, lesion type and size (1 to 3 each). A score of 9 or more suggests prophylactic fixation. 7 or less can be observed or irradiated.",
      "The commonest sources of bone metastases are breast, prostate, lung, kidney and thyroid.",
      "Work up before fixing a suspected pathological fracture: full imaging of the bone, staging, and biopsy if the primary is unknown. Do not nail first and ask later.",
      "Hypervascular lesions (renal, thyroid) can bleed heavily. Consider pre-operative embolisation.",
      "Intramedullary devices protect the whole bone. Lesions of the femoral neck or head with poor bone are better replaced."
    ], "Biopsy before nailing a lesion of unknown origin. A primary sarcoma treated like a metastasis is a classic disaster.",
    ["How does the Mirels score guide treatment?", "What is the work-up of a pathological fracture with no known primary?"]),

    N("shoulder-girdle-dislocations", "Trauma", "trauma", "AC joint, SC joint and scapulothoracic injuries", "acromioclavicular Rockwood sternoclavicular dislocation", [
      "Rockwood: I sprain, II AC torn with CC sprained, III both torn, IV posterior displacement into trapezius, V gross superior displacement, VI inferior displacement (subcoracoid).",
      "Types I and II are treated non-operatively. Type III is usually non-operative. Types IV to VI usually need surgery.",
      "SC joint: anterior dislocation is common and usually treated non-operatively. Posterior dislocation can compress the trachea, oesophagus and great vessels. Get a CT and a thoracic surgeon available before reduction.",
      "Scapulothoracic dissociation is a high-energy injury with lateral scapular displacement and a high rate of brachial plexus and subclavian or axillary artery injury.",
      "Floating shoulder: ipsilateral clavicle and glenoid neck fractures (superior shoulder suspensory complex)."
    ], "Posterior SC dislocation is the one that can threaten life. Image it and prepare for vascular injury.",
    ["Describe the Rockwood classification.", "What are the dangers of posterior sternoclavicular dislocation?"]),

    N("perilunate", "Hand", "hand", "Perilunate injuries and carpal instability", "perilunate dislocation Mayfield scapholunate", [
      "Mayfield stages I to IV: scapholunate disruption, then capitolunate, then lunotriquetral, then volar lunate dislocation.",
      "Greater arc injuries go through bone (trans-scaphoid perilunate fracture-dislocation). Lesser arc injuries are purely ligamentous.",
      "Signs on films: scapholunate gap above about 3 mm (Terry-Thomas sign), the spilled teacup sign of the lunate on lateral, broken Gilula arcs.",
      "Acute median nerve compression is common. Treat with urgent reduction, ORIF of fractures and ligament repair.",
      "Missed injuries lead to scapholunate advanced collapse (SLAC wrist)."
    ], "Look at Gilula arcs on every wrist film in high-energy trauma. These injuries are missed more often than they should be.",
    ["What are the Mayfield stages?", "What does the spilled teacup sign show?"]),

    N("subtrochanteric", "Trauma", "trauma", "Subtrochanteric fractures", "subtrochanteric femur fracture cephalomedullary nail atypical", [
      "The region runs from the lesser trochanter to about 5 cm below it and carries very high stresses.",
      "The proximal fragment is flexed (iliopsoas), abducted (gluteals) and externally rotated. The distal fragment is pulled up and adducted.",
      "A long cephalomedullary nail is the standard. Obtaining reduction before nailing is the key step. Plates have a higher failure rate.",
      "Atypical femoral fractures (transverse, lateral cortical beaking, thigh prodrome) are linked to long-term bisphosphonates. Stop the drug and consider prophylactic nailing for incomplete fractures.",
      "Classifications: Seinsheimer and Russell-Taylor."
    ], "Poor reduction is what fails these fractures, not the implant. Reduce first and nail second.",
    ["How does the deforming force pattern affect reduction?", "How do you recognise an atypical femoral fracture?"]),

    N("knee-dislocation", "Trauma", "trauma", "Knee dislocation and multiligament injury", "knee dislocation popliteal artery Schenck", [
      "Schenck (KD) classification is by torn ligaments: KD I one cruciate, II both cruciates, III both cruciates and one collateral, IV all four, V fracture-dislocation.",
      "Always assume a popliteal artery injury. ABI below 0.9 means CT angiography. A normal ABI still needs serial examination.",
      "Reduce immediately, then splint or apply an external fixator. Revascularise within about 6 hours.",
      "Common peroneal nerve injury is common, especially with posterolateral dislocations.",
      "Ligament reconstruction is staged or early depending on the injury and soft tissue state."
    ], "A knee that has spontaneously reduced can still hide an arterial intimal tear. Treat every multiligament knee as a dislocation.",
    ["Why is the popliteal artery vulnerable in knee dislocation?", "How do you screen for vascular injury?"]),

    N("lisfranc-midfoot", "Trauma", "trauma", "Lisfranc and Chopart injuries", "Lisfranc injury tarsometatarsal fleck sign", [
      "The base of the second metatarsal is the keystone. The Lisfranc ligament runs from the medial cuneiform to the base of the second metatarsal. There is no ligament between the first and second metatarsal bases.",
      "Signs: widening above about 2 mm between the first and second metatarsal bases, the fleck sign (avulsion at the second metatarsal base) and malalignment of the medial border of the second metatarsal with the medial cuneiform.",
      "Take weight-bearing films. Use CT or MRI when films are doubtful.",
      "Unstable injuries need ORIF or primary arthrodesis of the medial joints.",
      "Beware foot compartment syndrome and dorsalis pedis artery injury."
    ], "Subtle Lisfranc injuries are missed. If a midfoot swelling follows a twist, get weight-bearing films.",
    ["What is the fleck sign?", "Why is the second metatarsal base important?"]),

    N("patella-extensor", "Trauma", "trauma", "Patella fractures and extensor mechanism injuries", "patella fracture tension band quadriceps tendon rupture", [
      "A transverse fracture is the commonest. Fix if the extensor mechanism is lost, the step-off is more than about 2 mm or the gap is more than about 3 mm.",
      "Tension band wiring turns distraction on the anterior surface into compression at the joint when the knee flexes.",
      "Partial patellectomy suits comminuted pole fractures. Total patellectomy weakens extension.",
      "Quadriceps tendon rupture gives a low (baja) patella. Patellar tendon rupture gives a high (alta) patella. Risk factors are diabetes, renal failure, steroids and quinolones.",
      "Early repair gives the best result. Delayed cases need reconstruction."
    ], "Test straight-leg raise. If the patient cannot do it, the extensor mechanism has failed.",
    ["How does tension band wiring work?", "How do you distinguish quadriceps from patellar tendon rupture on films?"]),

    N("condyle-pulled-elbow", "Paediatrics", "paediatrics", "Lateral condyle and medial epicondyle fractures, pulled elbow", "lateral condyle fracture children pulled elbow", [
      "Lateral condyle fractures are the second commonest paediatric elbow fracture. Displacement above about 2 mm needs fixation. Milch types describe the fracture line and Jakob stages describe displacement.",
      "Neglect leads to non-union, cubitus valgus and tardy ulnar nerve palsy.",
      "Medial epicondyle fracture: the fragment can be trapped in the joint after elbow dislocation. Operate for an incarcerated fragment or instability.",
      "Pulled elbow (nursemaid elbow): children 1 to 4 years after longitudinal traction. Reduce by supination and flexion or hyperpronation. No X-ray needed if the history is typical.",
      "Ossification order (CRITOE): capitellum 1, radial head 3, internal epicondyle 5, trochlea 7, olecranon 9, external epicondyle 11 years."
    ], "Lateral condyle fractures are unstable and displace in a cast. Err on the side of fixation.",
    ["What is the ossification sequence of the elbow?", "How do you reduce a pulled elbow?"]),

    N("limping-child", "Paediatrics", "paediatrics", "Limping child, transient synovitis and Kocher criteria", "limping child septic arthritis hip Kocher criteria", [
      "Think by age: toddler (septic arthritis, transient synovitis, toddler fracture, DDH), 4 to 10 years (Perthes, transient synovitis, JIA), adolescent (SCFE, stress fracture).",
      "Kocher criteria for septic hip: non-weight bearing, ESR above 40, WBC above 12,000, fever above 38.5 degrees. Three or four predictors make septic arthritis very likely.",
      "Septic arthritis of the hip is an emergency. Aspirate or wash out urgently because delay risks avascular necrosis.",
      "Ultrasound shows an effusion in both septic and transient synovitis. Aspiration separates them.",
      "Transient synovitis is a diagnosis of exclusion. It settles in a week or two with rest and anti-inflammatories."
    ], "A febrile child who will not bear weight needs blood tests and an urgent senior decision about aspiration.",
    ["What are the Kocher criteria?", "How do you differentiate transient synovitis from septic arthritis?"]),

    N("blount-genu", "Paediatrics", "paediatrics", "Blount disease, genu varum and valgum", "Blount disease tibia vara genu valgum guided growth", [
      "Physiological varus peaks at 1 to 2 years and corrects to valgus around 3 to 4 years, settling near normal by 7.",
      "Suspect pathology when deformity is unilateral, progressive, severe, persists after age 2 to 3, or the child is short.",
      "Blount disease is growth disturbance of the posteromedial proximal tibial physis. Langenskiold stages I to VI describe radiological progression. A metaphyseal-diaphyseal angle above 11 degrees suggests risk.",
      "Treatment: bracing in early infantile disease, then osteotomy. Guided growth (eight-plate) suits adolescents and valgus deformity.",
      "Causes of pathological genu valgum: rickets, fluorosis, post-traumatic (Cozen), dysplasias."
    ], "Check vitamin D and phosphate before calling a deformity physiological or Blount in a child with rickets features.",
    ["How do you tell physiological from pathological genu varum?", "What are the options for treating Blount disease?"]),

    N("lld", "Paediatrics", "paediatrics", "Limb length discrepancy", "limb length discrepancy epiphysiodesis lengthening", [
      "Measure clinically with blocks, then with a scanogram or CT scanogram. Estimate remaining growth with the Moseley straight-line graph or the Paley multiplier method.",
      "Distal femur grows about 9 mm per year and the proximal tibia about 6 mm per year. The distal femur contributes about 37 percent of the whole leg length.",
      "Under 2 cm: observe or shoe raise. About 2 to 5 cm: epiphysiodesis (timed by remaining growth) or shortening. Above about 5 cm: lengthening.",
      "Very large discrepancies may need prosthetic fitting after Syme or Boyd amputation.",
      "Girls usually stop growing around 14 and boys around 16."
    ], "Epiphysiodesis timing is based on skeletal age, not chronological age.",
    ["How do you plan the treatment of a limb length discrepancy?", "Which physes contribute most to leg length?"]),

    N("rheumatoid", "Arthroplasty", "arthroplasty", "Rheumatoid arthritis", "rheumatoid arthritis orthopaedic surgery cervical spine", [
      "Symmetrical inflammatory polyarthritis of small joints, with rheumatoid factor and anti-CCP. Morning stiffness lasts over an hour. Erosions and periarticular osteopenia appear on films.",
      "Cervical spine: atlantoaxial subluxation is commonest. Get flexion-extension lateral films before any anaesthetic. An atlanto-dens interval above 3 mm needs attention.",
      "Hand: ulnar drift, swan-neck and boutonniere deformities, extensor tendon rupture from the ulnar head (Vaughan-Jackson) and flexor pollicis longus rupture (Mannerfelt).",
      "Disease-modifying drugs (methotrexate, biologics) are managed with the rheumatologist around surgery. Cover for chronic steroid use.",
      "Replacement arthroplasty works well but infection risk is higher."
    ], "Always clear the cervical spine and discuss steroid and biologic cover before surgery in rheumatoid patients.",
    ["What precautions do you take before anaesthetising a rheumatoid patient?", "Describe the common hand deformities."]),

    N("spondyloarthropathy", "Arthroplasty", "arthroplasty", "Ankylosing spondylitis and seronegative arthropathies", "ankylosing spondylitis spinal fracture", [
      "HLA-B27 positive, sacroiliitis, syndesmophytes and the bamboo spine. Reduced chest expansion and a reduced modified Schober test.",
      "A rigid ankylosed spine fractures like a long bone (often transverse through the disc) even after minor trauma and is highly unstable. Image the whole spine with CT and MRI and watch for epidural haematoma.",
      "Treat spinal fractures surgically with long-segment fixation. Avoid forced extension on a flat table.",
      "Hip involvement: total hip replacement for ankylosed hips, with heterotopic ossification prophylaxis.",
      "Reactive arthritis (urethritis, conjunctivitis, arthritis) and psoriatic arthritis (DIP involvement, dactylitis, pencil-in-cup) are the other seronegative types."
    ], "Treat any new neck or back pain after minor trauma in a patient with AS as a fracture until proven otherwise.",
    ["What spinal injury risks come with ankylosing spondylitis?", "Name features of psoriatic arthritis."]),

    N("crystal-neuropathic", "Arthroplasty", "arthroplasty", "Gout, pseudogout and neuropathic joints", "gout pseudogout Charcot joint", [
      "Gout: monosodium urate, needle-shaped crystals, strongly negatively birefringent. First MTP (podagra) is classic. Punched-out erosions with overhanging edges.",
      "Pseudogout: calcium pyrophosphate dihydrate, rhomboid crystals, weakly positively birefringent. Chondrocalcinosis of the menisci or triangular fibrocartilage.",
      "Acute gout: NSAIDs, colchicine or steroids. Start allopurinol or febuxostat only after the attack settles.",
      "Charcot joint: diabetes (foot and ankle), syringomyelia (shoulder), tabes dorsalis (knee), leprosy. Eichenholtz stages: fragmentation, coalescence, consolidation.",
      "Charcot features (the six Ds): distension, density, debris, dislocation, disorganisation, destruction. Treat with total contact casting and protected weight bearing."
    ], "A hot, swollen joint always needs aspiration to exclude infection even when crystals are present.",
    ["How do you tell gout from pseudogout on polarised microscopy?", "What are the causes of Charcot joints by site?"]),

    N("osteotomy-arthrodesis", "Arthroplasty", "arthroplasty", "Osteotomies and arthrodesis around joints", "osteotomy arthrodesis position of fusion", [
      "High tibial osteotomy suits medial compartment arthritis with varus in a young active patient. The aim is a mechanical axis through the lateral compartment (Fujisawa point). Opening wedge keeps length. Closing wedge risks the peroneal nerve.",
      "Pelvic osteotomies: Salter (innominate, hinge at the pubic symphysis, needs a congruent hip), Pemberton and Dega (acetabular), Chiari (medial displacement), periacetabular osteotomy (Ganz) in adolescents and adults.",
      "Positions of fusion (check your textbook): hip about 25 to 30 degrees flexion with neutral rotation, knee about 0 to 7 degrees flexion with 5 to 7 degrees valgus, ankle neutral with 5 degrees hindfoot valgus, wrist 10 to 20 degrees extension, shoulder about 30 degrees abduction, flexion and internal rotation.",
      "Arthrodesis is chosen for young heavy workers, failed arthroplasty or infection, and tumour reconstruction."
    ], "Positions of arthrodesis are a favourite viva question. Learn them for hip, knee, ankle, wrist, shoulder and elbow.",
    ["Give the positions of arthrodesis for hip, knee and ankle.", "What are the principles of a high tibial osteotomy?"]),

    N("patellar-instability", "Sports and shoulder", "trauma", "Patellar instability", "patellar instability MPFL reconstruction", [
      "Risk factors: trochlear dysplasia, patella alta, increased TT-TG distance (above about 20 mm), ligamentous laxity, genu valgum and femoral anteversion.",
      "Caton-Deschamps or Insall-Salvati ratio above about 1.2 indicates patella alta.",
      "The medial patellofemoral ligament (MPFL) is the main soft tissue restraint to lateral translation in early flexion. It usually tears at the femoral attachment.",
      "First-time dislocation without an osteochondral fragment is treated non-operatively. Recurrent instability needs MPFL reconstruction, with tibial tubercle osteotomy for a high TT-TG.",
      "Osteochondral fractures are common (medial patella, lateral femoral condyle). Look for them on films and MRI."
    ], "An isolated lateral release does not cure recurrent dislocation and can make things worse.",
    ["What anatomical factors predispose to patellar dislocation?", "When do you add a tibial tubercle osteotomy?"]),

    N("low-back-pain", "Spine", "spine", "Low back pain, disc prolapse and sciatica", "low back pain red flags disc prolapse", [
      "Red flags: age under 20 or over 55 at onset, trauma, fever, weight loss, cancer history, night pain, neurological deficit and bladder or bowel symptoms.",
      "Most episodes settle within 6 weeks with activity, analgesia and physiotherapy.",
      "A posterolateral L4-5 disc compresses the traversing L5 root (weak great toe extension, dorsal foot numbness). L5-S1 compresses S1 (ankle jerk lost, lateral foot numbness). L3-4 compresses L4 (knee jerk, quadriceps).",
      "Straight leg raise is positive between about 30 and 70 degrees. Crossed SLR is highly specific. Femoral stretch tests L2 to L4.",
      "Microdiscectomy suits failed conservative care or progressive deficit. Cauda equina syndrome is an emergency."
    ], "Far lateral discs hit the exiting root. Posterolateral discs hit the traversing root.",
    ["What are the red flags in low back pain?", "Which root is affected by an L4-5 posterolateral disc?"]),

    N("spondylolisthesis", "Spine", "spine", "Spondylolysis and spondylolisthesis", "spondylolisthesis Meyerding Wiltse classification", [
      "Wiltse: dysplastic, isthmic (commonest at L5-S1), degenerative (commonest at L4-5, in older women), traumatic, pathological, post-surgical.",
      "Meyerding grades by slip: I up to 25 percent, II 25 to 50, III 50 to 75, IV 75 to 100, V over 100 percent (spondyloptosis).",
      "Pars defects appear as a collar on the Scotty dog on oblique films. CT shows the defect and SPECT shows activity.",
      "Low grade: activity modification, physiotherapy and a brace in adolescents. Persistent pain or deficit: decompression and fusion. High-grade slips in children are usually fused."
    ], "In degenerative spondylolisthesis the L5 root is spared and the L4 root is affected at L4-5.",
    ["Classify spondylolisthesis.", "How do you grade a slip?"]),

    N("cervical-myelopathy", "Spine", "spine", "Cervical spondylosis, myelopathy and radiculopathy", "cervical spondylotic myelopathy surgery", [
      "Signs: clumsy hands, broad-based spastic gait, hyperreflexia, Hoffmann sign, clonus, Babinski and inverted supinator sign. The finger escape sign and grip-release test are useful.",
      "Canal diameter under about 13 mm on a lateral film indicates stenosis. MRI shows cord compression and T2 signal change.",
      "Progressive myelopathy needs surgery. Anterior approaches (ACDF, corpectomy) suit one to three levels and kyphosis.",
      "Posterior approaches (laminoplasty, laminectomy with fusion) suit multilevel disease with preserved lordosis.",
      "OPLL: anterior surgery risks dural tears and CSF leak. Posterior surgery is often preferred for extensive disease."
    ], "Myelopathy plus radiculopathy gives LMN signs at the level and UMN signs below it.",
    ["What are the clinical signs of cervical myelopathy?", "How do you choose between anterior and posterior surgery?"]),

    N("dequervain-trigger", "Hand", "hand", "De Quervain disease and trigger finger", "De Quervain tenosynovitis trigger finger", [
      "De Quervain: stenosing tenosynovitis of the first dorsal compartment (abductor pollicis longus and extensor pollicis brevis). Finkelstein test is positive. Treat with a thumb spica splint, steroid injection, then release.",
      "At release, look for a separate EPB subcompartment and protect the superficial radial nerve branches.",
      "Trigger finger: A1 pulley stenosis with catching or locking. Quinnell grades I to IV. More common in diabetes and rheumatoid arthritis.",
      "Steroid injection is first line. Percutaneous or open A1 release for failure.",
      "Intersection syndrome is pain about 4 to 6 cm proximal to the wrist where APL and EPB cross the radial wrist extensors."
    ], "Missing the separate EPB subcompartment is the commonest reason for failed De Quervain release.",
    ["What is Finkelstein test?", "How do you treat trigger finger?"]),

    N("dupuytren", "Hand", "hand", "Dupuytren disease", "Dupuytren contracture treatment", [
      "Fibromatosis of the palmar fascia, commoner in men of Northern European descent. Associated with diabetes, alcohol, smoking and epilepsy. Ring and little fingers are most affected.",
      "Associated: Garrod knuckle pads, Peyronie disease, Ledderhose disease (plantar).",
      "Spiral cord displaces the neurovascular bundle towards the midline and superficially, so it is at risk during surgery.",
      "Tubiana stages by total passive extension deficit: I up to 45 degrees, II 45 to 90, III 90 to 135, IV over 135. Treat for MCP contracture above about 30 degrees or any PIP contracture. Hueston tabletop test is a bedside guide.",
      "Options: needle aponeurotomy, collagenase injection, limited fasciectomy, dermofasciectomy. Recurrence is common."
    ], "Know the spiral cord and the digital nerve. It is the main operative risk.",
    ["What is a spiral cord and why does it matter?", "What are the indications for surgery?"]),

    N("tendon-transfers", "Hand", "hand", "Tendon transfers and nerve repair", "tendon transfers radial median ulnar nerve palsy", [
      "Principles: supple joints, good skin cover, expendable donor with adequate power, one tendon for one function, straight line of pull, synergy, similar excursion.",
      "Radial nerve palsy: pronator teres to ECRB (wrist extension), FCR or FCU to EDC (finger extension), palmaris longus to EPL (thumb extension).",
      "Low median palsy: opponensplasty (EIP or ring FDS transfer). High median palsy also needs FPL and index and middle FDP restoration.",
      "Ulnar palsy: Zancolli lasso or Stiles-Bunnell for claw hand, EPL rerouting for Froment sign.",
      "Foot drop: tibialis posterior transfer through the interosseous membrane."
    ], "Transfers are done after nerve recovery has plateaued and joints are supple.",
    ["List the standard transfers for radial nerve palsy.", "What are the principles of tendon transfer?"]),

    N("hand-infections", "Hand", "hand", "Hand infections", "hand infections flexor tenosynovitis Kanavel", [
      "Kanavel signs of flexor sheath infection: finger held in flexion, fusiform swelling, tenderness along the sheath and pain on passive extension.",
      "Treat flexor tenosynovitis with urgent drainage, irrigation and intravenous antibiotics. Very early cases may respond to antibiotics and elevation.",
      "Felon (pulp space abscess): drain through a longitudinal volar or lateral incision. Paronychia: lateral nail fold drainage.",
      "Deep palmar spaces (thenar and midpalmar) and Parona space in the forearm. A horseshoe abscess links the thumb and little finger sheaths.",
      "Human bites (clenched-fist injury) carry Eikenella and need debridement and antibiotics. Diabetic and immunocompromised patients do worse."
    ], "A clenched-fist wound over the knuckle is a joint and tendon infection until proven otherwise.",
    ["What are the Kanavel signs?", "How do you treat a felon?"]),

    N("necrotising-infections", "Infection", "general", "Necrotising fasciitis, gas gangrene and tetanus", "necrotising fasciitis gas gangrene LRINEC", [
      "Necrotising fasciitis: pain out of proportion, rapid spread, systemic toxicity, late skin change (dusky skin, bullae, crepitus). Type I is polymicrobial. Type II is group A streptococcus with or without Staph aureus.",
      "LRINEC score uses CRP, WBC, haemoglobin, sodium, creatinine and glucose. A score of 6 or more raises suspicion. Do not delay surgery for imaging.",
      "Treat with urgent radical debridement, broad-spectrum antibiotics including clindamycin, and intensive care.",
      "Gas gangrene: Clostridium perfringens, alpha toxin. Gram stain shows large gram-positive rods with few white cells. Treat with debridement, penicillin and clindamycin. Hyperbaric oxygen is adjunctive.",
      "Tetanus: Clostridium tetani. Debride dirty wounds and give toxoid with or without immunoglobulin according to immunisation status."
    ], "The diagnosis is clinical and the treatment is surgical. Do not wait for scores or scans in a toxic patient.",
    ["What is the LRINEC score?", "How do you manage a patient with suspected necrotising fasciitis?"]),

    N("polio", "Infection", "general", "Poliomyelitis and post-polio residual paralysis", "poliomyelitis residual paralysis tendon transfer", [
      "Poliovirus damages anterior horn cells, causing asymmetric flaccid paralysis with normal sensation. Stages: acute, convalescent, chronic residual (after about 2 years).",
      "Common deformities: equinus or equinovarus foot, knee flexion contracture or genu recurvatum, hip flexion-abduction-external rotation contracture, paralytic scoliosis.",
      "Order of treatment: correct contractures, then tendon transfer, then bracing. A transferred muscle must have enough power.",
      "Quadriceps power is crucial for walking without a brace. Hamstring transfer to the quadriceps and callipers are used.",
      "Post-polio syndrome is new weakness decades after the illness."
    ], "Correct contractures before transfers. A tight joint ruins a transfer.",
    ["What is the sequence of management of post-polio deformities?", "Which cells does the virus affect?"]),

    N("leprosy", "Infection", "general", "Leprosy deformities and nerve involvement", "leprosy deformities nerve", [
      "Mycobacterium leprae. Nerve thickening and sensory loss, patches and trophic ulcers. Ulnar nerve is the commonest nerve involved, then median and common peroneal.",
      "Ridley-Jopling classification: tuberculoid, borderline tuberculoid, borderline, borderline lepromatous, lepromatous. WHO disability grades 0, 1, 2.",
      "Reactions: type 1 (reversal, delayed hypersensitivity) and type 2 (erythema nodosum leprosum). Steroids help nerve function impairment.",
      "Management combines multidrug therapy (follow current national guidelines), nerve decompression, protective footwear and tendon transfers once the disease is quiescent.",
      "Deformities: claw hand, foot drop, lagophthalmos, plantar ulcers."
    ], "Protect the anaesthetic foot. Most orthopaedic disability in leprosy is preventable.",
    ["Which nerves are commonly involved in leprosy?", "How do you manage a plantar ulcer in leprosy?"]),

    N("rickets-endemic", "Basic science", "basic-science", "Rickets, renal bone disease, fluorosis and rare metabolic disorders", "rickets renal osteodystrophy fluorosis scurvy", [
      "Nutritional rickets: low or normal calcium, low phosphate, high alkaline phosphatase and PTH. Films show widened, cupped, frayed metaphyses. Clinically: rachitic rosary, Harrison sulcus, bow legs.",
      "Hypophosphataemic (vitamin D resistant) rickets: usually X-linked dominant PHEX mutation. Low phosphate, normal calcium and PTH. Treat with phosphate and calcitriol.",
      "Renal osteodystrophy: raised PTH and phosphate, low calcium. Rugger-jersey spine. Hyperparathyroidism: brown tumours and subperiosteal resorption of the phalanges.",
      "Skeletal fluorosis: endemic in parts of India with high water fluoride. Osteosclerosis, ligament ossification, genu valgum and cord compression.",
      "Scurvy: subperiosteal haemorrhage, Trummerfeld zone and Wimberger ring. Osteopetrosis: marble bones, Erlenmeyer flask deformity."
    ], "The biochemical pattern separates nutritional, hypophosphataemic and renal rickets. Learn it as a table.",
    ["Compare the biochemistry of nutritional and hypophosphataemic rickets.", "What are the features of skeletal fluorosis?"]),

    N("tumour-staging-biopsy", "Tumour", "tumour", "Evaluation, staging and biopsy of bone tumours", "bone tumour staging biopsy principles Enneking", [
      "Enneking (MSTS) staging: benign 1 (latent), 2 (active), 3 (aggressive). Malignant I (low grade) and II (high grade), each A intracompartmental or B extracompartmental. III is metastatic.",
      "Surgical margins: intralesional, marginal, wide, radical.",
      "Stage before you biopsy: plain films, MRI of the whole bone (skip lesions), CT chest, bone scan or PET, plus ALP and LDH.",
      "Biopsy principles: placed by or with the treating tumour team, a longitudinal incision, through muscle and not between compartments, away from neurovascular bundles, with careful haemostasis. The tract must be excisable.",
      "Core needle biopsy is usually first choice. Send tissue for culture as well."
    ], "A badly placed biopsy can make limb salvage impossible. Image first, then biopsy.",
    ["Describe Enneking staging.", "What are the principles of biopsy of a suspected sarcoma?"]),

    N("osteosarcoma-ewing", "Tumour", "tumour", "Osteosarcoma and Ewing sarcoma", "osteosarcoma Ewing sarcoma treatment", [
      "Osteosarcoma: commonest primary malignant bone tumour in young people (after myeloma overall). Metaphysis of the distal femur, proximal tibia and proximal humerus. Sunburst pattern and Codman triangle. ALP is raised. Lung is the commonest metastatic site.",
      "Treatment: neoadjuvant chemotherapy (methotrexate, doxorubicin, cisplatin), surgery (usually limb salvage), then adjuvant chemotherapy. Good necrosis (above 90 percent) predicts a better outcome.",
      "Ewing sarcoma: small round blue cell tumour, t(11;22) EWS-FLI1, CD99 positive. Diaphysis of long bones and pelvis, onion-skin periosteal reaction, fever and raised ESR can mimic osteomyelitis.",
      "Ewing treatment: chemotherapy plus surgery and/or radiotherapy (radiosensitive).",
      "Risk factors for osteosarcoma: Paget disease, prior radiation, retinoblastoma."
    ], "Ewing sarcoma can look like infection. Biopsy and culture both.",
    ["Compare the radiology and site of osteosarcoma and Ewing sarcoma.", "What is the translocation of Ewing sarcoma?"]),

    N("giant-cell-tumour", "Tumour", "tumour", "Giant cell tumour and benign bone tumours", "giant cell tumour of bone Campanacci denosumab", [
      "Eccentric lytic epiphyseal-metaphyseal lesion in skeletally mature adults aged about 20 to 40. Distal femur, proximal tibia and distal radius are common.",
      "Histology: multinucleated giant cells with mononuclear stromal cells that express RANKL. Locally aggressive and occasionally metastasises to the lung.",
      "Campanacci grades I to III. Treat with extended curettage plus an adjuvant (phenol, liquid nitrogen or cement). Resect grade III or recurrent disease.",
      "Denosumab (anti-RANKL) is used for unresectable or very large tumours.",
      "Chondroblastoma is an epiphyseal tumour of adolescents with chicken-wire calcification."
    ], "Epiphyseal lesion in an adult with a soap-bubble look: giant cell tumour until proven otherwise.",
    ["What is the treatment of giant cell tumour?", "How does denosumab work?"]),

    N("cartilage-tumours", "Tumour", "tumour", "Cartilage tumours and chondrosarcoma", "osteochondroma enchondroma chondrosarcoma", [
      "Osteochondroma: the commonest benign bone tumour, a cartilage-capped exostosis pointing away from the joint and continuous with the medullary canal. Hereditary multiple exostoses (EXT1, EXT2) carry a higher malignant risk.",
      "A cartilage cap above about 2 cm in an adult, new pain or growth after skeletal maturity suggests malignant change.",
      "Enchondroma: the commonest tumour of hand bones, with popcorn calcification. Ollier disease is multiple enchondromas. Maffucci adds haemangiomas and has higher malignancy risk.",
      "Chondrosarcoma: adults aged 40 to 60, pelvis and proximal femur, resistant to chemotherapy and radiotherapy, treated by wide excision. Dedifferentiated type is worst.",
      "Features favouring chondrosarcoma over enchondroma: pain, endosteal scalloping over two-thirds of the cortical thickness, soft tissue mass."
    ], "Pain in a cartilage lesion of a long bone or pelvis is a warning sign.",
    ["Which features suggest malignant change in an osteochondroma?", "How do you distinguish enchondroma from low-grade chondrosarcoma?"]),

    N("hallux-valgus", "Foot and ankle", "trauma", "Hallux valgus and forefoot deformities", "hallux valgus surgery osteotomy", [
      "Lateral deviation of the great toe with a medial prominence. Hallux valgus angle above 15 degrees and intermetatarsal angle above 9 degrees. Commoner in women with a family history.",
      "Conservative care: wide shoes and padding. Surgery is for pain and function, not for appearance.",
      "Procedure by severity: mild distal chevron (Austin), moderate scarf, severe proximal osteotomy or Lapidus (first TMT fusion) especially with hypermobility. Keller excision in older low-demand patients. MTP fusion for severe arthritis.",
      "Complications: recurrence, hallux varus, avascular necrosis of the metatarsal head after distal osteotomy with lateral release, non-union."
    ], "Match the operation to the angles and the joint congruity, and warn about recurrence.",
    ["How do you choose the procedure for hallux valgus?", "What are the complications?"]),

    N("amputations", "Rehabilitation", "general", "Amputations and stump care", "lower limb amputation levels stump", [
      "Preserve length and the knee where possible. Use tension-free flaps, myodesis or myoplasty and traction neurectomy to reduce neuroma pain.",
      "Below-knee amputation: tibia cut about 12 to 15 cm below the joint line, bevelled anteriorly, fibula slightly shorter, long posterior flap. Syme is an ankle disarticulation with heel pad.",
      "Healing level depends on perfusion. Transcutaneous oxygen tension above about 30 to 40 mmHg predicts healing.",
      "Energy cost of walking rises with higher level amputations.",
      "Phantom sensation is common. Phantom pain is treated with mirror therapy and neuropathic agents."
    ], "Pick the lowest level that will heal. Saving the knee greatly improves walking.",
    ["How do you choose the level of amputation?", "What are the stump problems?"]),

    N("orthoses-prosthetics", "Rehabilitation", "general", "Orthoses and prostheses", "orthoses prostheses Jaipur foot", [
      "Orthosis names list the joints crossed: AFO, KAFO, HKAFO. Spinal: TLSO (Boston), CTLSO (Milwaukee).",
      "KAFO is used for quadriceps paralysis (polio). Boston brace for curves with apex at T7 or below. Milwaukee for higher curves.",
      "Prosthetic feet: SACH (solid ankle cushion heel), dynamic response, and the Jaipur foot, a low-cost rubber foot designed in India that allows squatting and barefoot walking.",
      "Sockets: patellar-tendon-bearing (PTB) for below-knee, ischial containment for above-knee. Suspension: suction, pin lock or straps.",
      "Knee units: single axis, polycentric, hydraulic, microprocessor."
    ], "Know the Jaipur foot and the PTB socket. Both are common questions in India.",
    ["How do you name an orthosis?", "What are the features of the Jaipur foot?"]),

    N("biostatistics", "Research", "exam-prep", "Biostatistics and evidence-based orthopaedics", "biostatistics sensitivity specificity type I error", [
      "Sensitivity is TP over (TP + FN). Specificity is TN over (TN + FP). Positive predictive value depends on prevalence.",
      "Type I error (alpha) is a false positive, usually set at 0.05. Type II error (beta) is a false negative. Power is 1 minus beta, usually 80 percent.",
      "Tests: chi-square or Fisher for categorical data, t-test or ANOVA for normal continuous data, Mann-Whitney or Kruskal-Wallis when data are not normal.",
      "A 95 percent confidence interval that includes 1 (ratio) or 0 (difference) means no significant difference.",
      "Study designs: RCT, cohort, case-control, case series. Know bias (selection, recall, detection, publication), confounding and number needed to treat (1 over absolute risk reduction)."
    ], "A small trial with no difference may simply be underpowered. Do not equate non-significant with equal.",
    ["Define type I and type II error.", "How do you calculate sensitivity and specificity?"]),

    N("tribology-bearings", "Basic science", "basic-science", "Tribology and bearing surfaces", "tribology bearing surface wear arthroplasty", [
      "Wear types: adhesive, abrasive, third-body, fatigue and corrosive (fretting). Wear volume rises with head size and sliding distance. Charnley chose a small 22 mm head to reduce wear.",
      "Highly cross-linked polyethylene reduces wear but is weaker. Wear particles activate macrophages (TNF-alpha, IL-1, IL-6, RANKL) and cause osteolysis (particle disease).",
      "Metal-on-metal: low wear but cobalt and chromium ions, pseudotumours and metallosis.",
      "Ceramic-on-ceramic: lowest wear but squeaking, fracture risk and stripe wear.",
      "Fluid-film lubrication gives the least wear. Boundary lubrication gives the most."
    ], "Osteolysis is a macrophage-driven response to particles, not infection.",
    ["Why is a large femoral head more stable but wears more?", "What is particle disease?"]),

    N("bone-grafts", "Basic science", "basic-science", "Bone grafts, substitutes and bone bank", "bone graft osteoinductive osteoconductive bone bank", [
      "Osteogenic: contains living bone-forming cells (autograft). Osteoinductive: induces stem cells to become bone (BMP, demineralised bone matrix). Osteoconductive: scaffold for ingrowth (allograft, hydroxyapatite, tricalcium phosphate).",
      "Autograft is the gold standard. Cancellous graft incorporates fast and cortical graft gives strength. Iliac crest harvest can injure the lateral femoral cutaneous nerve.",
      "Vascularised fibular graft keeps living cells and suits large defects.",
      "Allograft is stored fresh-frozen or freeze-dried at very low temperatures. Donors are screened for HIV, hepatitis B and C and syphilis. Healing is by creeping substitution.",
      "BMP-2 is licensed for specific uses such as spinal fusion and open tibial fractures."
    ], "Know the three properties and which graft has which. This is asked every year.",
    ["Define osteogenic, osteoinductive and osteoconductive.", "What are the principles of a bone bank?"]),

    N("synovial-fluid", "Basic science", "basic-science", "Synovial fluid analysis and joint aspiration", "synovial fluid analysis white cell count crystals", [
      "Normal: clear, viscous, WBC under 200 per microlitre. Non-inflammatory (osteoarthritis): 200 to 2,000. Inflammatory (RA, gout): about 2,000 to 50,000. Septic: usually above 50,000 with mostly neutrophils.",
      "Crystals: monosodium urate (needle, negative birefringence) and calcium pyrophosphate (rhomboid, weak positive).",
      "Blood-stained fluid suggests fracture, ACL injury or haemophilia. Fat globules mean intra-articular fracture (lipohaemarthrosis).",
      "Aspirate before antibiotics, through healthy skin, with a culture and Gram stain. Prosthetic joint infection uses lower cell count thresholds, so check current criteria."
    ], "A high cell count with crystals can still be infection. Culture every hot joint.",
    ["How do you interpret synovial cell counts?", "How do you identify crystals?"]),

    N("anaesthesia-tourniquet", "Basic science", "basic-science", "Anaesthesia, tourniquet and perioperative care", "tourniquet pressure time DVT prophylaxis", [
      "Tourniquet pressure is about 50 to 100 mmHg above systolic for the arm and higher for the thigh. Keep it under about 2 hours and allow reperfusion if longer.",
      "Avoid in peripheral vascular disease, sickle cell disease, severe crush injury and infection (when exsanguinating). Complications: nerve palsy, skin burns, compartment syndrome, DVT and post-deflation acidosis.",
      "Thromboprophylaxis after hip and knee replacement: low molecular weight heparin, aspirin, or a direct oral anticoagulant plus mechanical methods. Duration is longer for hip than knee.",
      "Bone cement implantation syndrome: hypoxia and hypotension at cementing, in elderly patients with hemiarthroplasty. Tell the anaesthetist before cementing.",
      "Antibiotic prophylaxis: cefazolin within 60 minutes before incision and repeat for long cases or blood loss. Tranexamic acid reduces transfusion."
    ], "Time the tourniquet, record it and tell the team. Never forget to release it.",
    ["List the complications of a tourniquet.", "How do you prevent venous thromboembolism after arthroplasty?"]),

    N("wound-healing-flaps", "Basic science", "basic-science", "Wound healing, skin cover and flaps", "wound healing skin graft flaps tibia", [
      "Phases: inflammatory (days 0 to 3), proliferative (days 3 to 21, fibroblasts, type III collagen, granulation) and remodelling (up to 1 to 2 years, type III replaced by type I).",
      "Delayed healing: infection, ischaemia, diabetes, smoking, malnutrition, steroids, radiotherapy and vitamin C deficiency.",
      "Split-thickness grafts take readily and contract more. Full-thickness grafts are more durable. Grafts fail from haematoma, infection, shear and poor beds (bare bone or tendon).",
      "Tibial cover by site: proximal third gastrocnemius flap, middle third soleus flap, distal third free flap or a reverse sural flap.",
      "Cover Gustilo IIIB wounds early (ideally within 72 hours to 7 days). Negative pressure therapy can bridge."
    ], "Bare bone needs a flap, not a graft.",
    ["Describe the phases of wound healing.", "Which flap covers the middle third of the tibia?"]),

    N("fluid-shock", "Basic science", "basic-science", "Shock, fluids and nutrition in the injured", "haemorrhagic shock classes ATLS massive transfusion", [
      "ATLS classes of haemorrhage: I under 15 percent, II 15 to 30, III 30 to 40, IV over 40 percent blood loss. Hypotension usually appears at class III.",
      "Give warmed crystalloid as an initial bolus and move early to blood products. Massive transfusion uses balanced ratios of red cells, plasma and platelets.",
      "Tranexamic acid within 3 hours of injury reduces death from bleeding. Correct hypothermia and calcium.",
      "Permissive hypotension may be used in penetrating torso trauma until bleeding is controlled. Avoid it in head injury.",
      "Nutrition: early enteral feeding, protein and vitamin D in healing fractures."
    ], "Young patients compensate until they crash. A rising heart rate and a narrowed pulse pressure come first.",
    ["Describe the classes of haemorrhagic shock.", "What are the principles of massive transfusion?"]),

    N("ot-asepsis", "Basic science", "basic-science", "Theatre discipline, asepsis and sterilisation", "sterilisation autoclave laminar flow surgical site infection", [
      "Steam autoclave is the standard for instruments (for example 121 degrees C for 15 to 20 minutes or 134 degrees C for 3 to 4 minutes, according to the machine). Ethylene oxide, gamma radiation and plasma are used for heat-sensitive items and implants.",
      "Chlorhexidine-alcohol skin preparation is more effective than povidone iodine. Clip hair, do not shave.",
      "Give antibiotic prophylaxis within 60 minutes before incision. Limit door opening and staff numbers in theatre.",
      "Laminar flow lowers airborne bacteria, but its benefit for joint infection is debated.",
      "Surgical site infection risks: diabetes, smoking, obesity, malnutrition and long operations."
    ], "Most infection prevention is basic discipline rather than technology.",
    ["How do you sterilise instruments and implants?", "How do you reduce surgical site infection?"]),

    N("soft-tissue-biology", "Basic science", "basic-science", "Tendon, ligament, muscle and meniscus biology", "tendon ligament meniscus healing zones", [
      "Tendon is mainly type I collagen with tenocytes. Healing goes through inflammatory, proliferative and remodelling phases. Intrasynovial tendons are nourished by diffusion and by vincula.",
      "Ligaments heal with scar of weaker quality. Extra-articular ligaments such as the MCL heal better than the intra-articular ACL.",
      "Meniscus: only the peripheral third (red-red zone) is vascular and heals. Zones: red-red, red-white, white-white. The medial meniscus is attached to the MCL.",
      "Muscle regenerates from satellite cells. Severe injury leaves fibrosis. Myositis ossificans can follow a deep contusion."
    ], "Repair meniscal tears in the vascular periphery. Central tears are usually trimmed.",
    ["Describe the zones of the meniscus.", "How do tendons heal?"]),
    N("approach-principles", "Surgical approaches", "general", "Surgical anatomy: internervous planes and safe zones", "internervous plane surgical approach principles", [
      "An internervous plane lies between two muscles supplied by different nerves, so dissection does not denervate muscle. An intermuscular plane may share a nerve and is less safe.",
      "Know the danger structure of each approach: the nerve, vessel or tendon that is nearest the dissection.",
      "Position the patient so that the limb can be moved to relax tissues, use a tourniquet where suitable and plan the incision along the line of the planned implant.",
      "Preserve periosteum and blood supply, raise full-thickness skin flaps and protect cutaneous nerves to avoid painful neuromas.",
      "Extensile approaches should be learnt as a family (for example, the anterior, lateral and posterior approaches to the hip)."
    ], "In a viva always give: incision, plane, nerve at risk, structures protected, and how to extend.",
    ["What is the difference between an internervous and an intermuscular plane?", "How do you plan a surgical approach?"]),

    N("basic-procedures", "Surgical approaches", "general", "Basic procedures: K-wires, biopsy, aspiration and traction pins", "skeletal traction pin insertion Kirschner wire fasciotomy", [
      "K-wires: use a power drill at low speed and irrigate to avoid thermal injury. Bend and cut the end or bury it to prevent migration. Cerclage wires and tension bands follow the same safety rules.",
      "Traction pins: proximal tibial pin from lateral to medial (protects the common peroneal nerve). Distal femoral pin from medial to lateral (protects the femoral and popliteal vessels at the adductor hiatus). Calcaneal pin from medial to lateral (protects the posterior tibial neurovascular bundle).",
      "Joint aspiration and biopsy: use strict asepsis and send fluid for cell count, crystals, Gram stain and culture.",
      "Leg fasciotomy: two incisions release the four compartments. Open skin and fascia fully and leave wounds open.",
      "Incision and drainage: drain pus, obtain a culture and leave the cavity open to drain."
    ], "Traction pin direction is a standard viva question: always insert so you exit on the side of the neurovascular structure.",
    ["From which side do you insert a proximal tibial traction pin and why?", "How do you perform a four-compartment fasciotomy of the leg?"]),

    N("implants-devices", "Trauma", "trauma", "Implants: nails, plates, screws and external fixators", "orthopaedic implants biomechanics intramedullary nail stiffness", [
      "Nail bending stiffness rises with the fourth power of the radius, so a slightly larger nail is much stiffer. Working length is the unsupported segment between the two main fixation points and a longer length is more flexible.",
      "Plate stiffness depends on thickness and material. A longer working length with fewer screws near the fracture gives more flexibility (bridge plating).",
      "Locking plates are fixed-angle devices and are not compressed to bone. They suit osteoporotic and metaphyseal bone.",
      "Screws: cortical screws have fine threads and cancellous screws have deeper, wider threads. Cannulated screws allow accurate placement over a guide wire.",
      "External fixators become stiffer with larger pins, more pins, pins spread widely, bars close to the bone and a second plane. Titanium is more flexible and biocompatible than stainless steel but more notch sensitive."
    ], "Fourth power of the radius for nail stiffness is a common viva fact.",
    ["How can you increase the stiffness of an external fixator?", "How does a locking plate differ from a conventional plate?"]),

    N("osteoporotic-fractures", "Trauma", "trauma", "Osteoporotic and fragility fractures", "osteoporotic fracture secondary prevention hip fracture orthogeriatric", [
      "Hip fracture care: surgery within 24 to 48 hours, shared orthogeriatric care, early mobilisation, pain control, nutrition and delirium prevention.",
      "After any fragility fracture start secondary prevention: calcium and vitamin D, treat the bone disease and prevent falls. The risk of another fracture is highest in the first two years.",
      "Drugs: bisphosphonates (including zoledronic acid after hip fracture), denosumab, and anabolic agents such as teriparatide for severe osteoporosis. Rare complications are atypical femoral fractures and jaw osteonecrosis.",
      "Vertebral fragility fractures: most settle with analgesia and early mobilisation. Cement augmentation is considered for selected painful fractures.",
      "Implants in osteoporotic bone benefit from locking constructs, cement augmentation or replacement."
    ], "Fixing the fracture without treating the osteoporosis is half a treatment.",
    ["What is the role of the orthogeriatric team?", "Which drugs prevent further fragility fractures?"]),

    N("gunshot-blast", "Trauma", "trauma", "Gunshot, blast and mass casualty injuries", "gunshot fractures ballistics mass casualty triage", [
      "Kinetic energy is half the mass times velocity squared. Velocity matters most. High-velocity missiles create a temporary cavity and wider tissue damage.",
      "Most low-velocity civilian gunshot fractures behave like closed fractures. Give wound care, tetanus cover and short antibiotics, and stabilise the fracture.",
      "Operate early for vascular injury, compartment syndrome, intra-articular involvement, bowel contamination or high-energy and close-range shotgun wounds.",
      "War and blast wounds: wide debridement, leave wounds open and consider delayed primary closure after several days.",
      "Mass casualty triage uses colour categories: red (immediate), yellow (delayed), green (minor) and black (expectant)."
    ], "Treat the soft tissue energy, not the size of the entry wound.",
    ["How do high- and low-velocity wounds differ in management?", "What are the triage categories?"]),

    N("chronic-dislocations", "Trauma", "trauma", "Chronic and neglected dislocations", "neglected dislocation shoulder hip elbow open reduction", [
      "Do not attempt forceful closed reduction of dislocations that are weeks old. Fracture and neurovascular injury are likely.",
      "Neglected posterior elbow dislocation: open reduction with triceps lengthening, then a hinged fixator or cast. Stiffness and heterotopic ossification are common.",
      "Neglected hip dislocation: assess head viability, then open reduction in younger patients. Arthroplasty may be needed.",
      "Neglected shoulder dislocation: the decision depends on age and function. Options are observation, open reduction, or arthroplasty if the head is damaged.",
      "Get CT or MRI to see bony defects and soft tissue before planning."
    ], "In older patients with low demand, leaving a neglected shoulder dislocation alone can be a good option.",
    ["Why is closed reduction avoided in chronic dislocations?", "How do you manage a neglected elbow dislocation?"]),

    N("obstetric-palsy", "Paediatrics", "paediatrics", "Obstetric brachial plexus palsy", "obstetric brachial plexus birth palsy Erb Klumpke", [
      "Risks: macrosomia, shoulder dystocia and breech delivery. Erb palsy involves C5 and C6 (waiter's tip posture). Klumpke involves C8 and T1. Total palsy involves the whole plexus.",
      "Horner syndrome suggests a proximal root avulsion and carries a poor prognosis.",
      "Most babies recover. Biceps recovery by about 3 months is a good sign. Lack of antigravity biceps function by 3 to 6 months suggests exploration and nerve reconstruction.",
      "Passive range-of-motion exercises protect the joints and prevent contractures.",
      "Later shoulder problems (internal rotation contracture, glenohumeral dysplasia) are treated with tendon transfers, release or humeral derotation osteotomy."
    ], "Early physiotherapy and timely referral for nerve surgery matter more than the late operation.",
    ["What is the significance of Horner syndrome in obstetric palsy?", "When do you explore the plexus?"]),

    N("connective-tissue", "Paediatrics", "paediatrics", "Marfan, Ehlers-Danlos and connective tissue disorders", "Marfan Ehlers-Danlos osteogenesis imperfecta orthopaedic", [
      "Marfan syndrome: FBN1 mutation, tall stature, arachnodactyly, upward lens dislocation, aortic root dilatation, dural ectasia, scoliosis and protrusio acetabuli.",
      "Ehlers-Danlos: collagen defects with joint hypermobility, skin laxity and easy bruising. Beighton score of 5 or more out of 9 suggests hypermobility (check the age-specific cut-off). The vascular type is dangerous.",
      "Osteogenesis imperfecta: type I collagen defect with brittle bones, blue sclerae, dentinogenesis imperfecta and wormian bones. Treat with bisphosphonates and telescoping intramedullary rods.",
      "Homocystinuria mimics Marfan but has downward lens dislocation, learning difficulty and thrombosis risk.",
      "Always look for cardiac and ophthalmic involvement before surgery."
    ], "Check the aortic root and lens in suspected Marfan syndrome before planning any orthopaedic surgery.",
    ["How do you differentiate Marfan syndrome from homocystinuria?", "How do you treat osteogenesis imperfecta?"]),

    N("congenital-hand", "Hand", "hand", "Congenital hand anomalies", "congenital hand anomalies polydactyly syndactyly radial club hand", [
      "Swanson classification: failure of formation, failure of differentiation, duplication, overgrowth, undergrowth and constriction ring syndrome.",
      "Polydactyly: radial (pre-axial) duplication of the thumb is classified by Wassel. Ulnar (post-axial) duplication is common and often autosomal dominant.",
      "Syndactyly: release usually at about 12 to 18 months, earlier for border digits that tether growth. Skin grafts are often needed.",
      "Radial club hand: look for associated conditions (thrombocytopenia absent radius, Fanconi anaemia, Holt-Oram, VACTERL) before surgery. Treatment is stretching and splinting then centralisation or radialisation.",
      "Take blood tests and a cardiac and renal screen in radial dysplasia."
    ], "Radial club hand is a syndrome marker. Do not operate before the systemic screen is done.",
    ["What is the Swanson classification?", "When do you release syndactyly?"]),

    N("cartilage-ocd", "Sports and shoulder", "trauma", "Cartilage injury and osteochondral lesions", "cartilage repair microfracture osteochondritis dissecans", [
      "Outerbridge grades: I softening, II fissuring less than 1.5 cm, III fissuring more than 1.5 cm, IV exposed bone.",
      "Microfracture suits small lesions (up to about 2 to 4 cm squared) and gives fibrocartilage. Osteochondral autograft (OATS) suits 1 to 4 cm squared. Autologous chondrocyte implantation suits larger lesions.",
      "Osteochondritis dissecans of the knee: classically the lateral aspect of the medial femoral condyle. Juvenile lesions with open physes heal better.",
      "Stable lesions: activity restriction and observation. Unstable or detached lesions: fixation or fragment replacement.",
      "Always correct malalignment and ligament instability that overload the repair."
    ], "The best cartilage repair fails if the knee is malaligned or unstable.",
    ["Describe the Outerbridge classification.", "Where is OCD of the knee commonly found?"]),

    N("sports-rehab", "Sports and shoulder", "trauma", "Rehabilitation after ligament and tendon surgery", "ACL reconstruction rehabilitation return to sport criteria", [
      "Rehabilitation follows phases: protect the repair and regain motion, then strength, then neuromuscular and sport-specific training, then return to sport.",
      "After ACL reconstruction: early full extension and weight bearing, early closed-chain strengthening and careful progression of open-chain work.",
      "Return to sport typically takes 9 months or more. Criteria include quadriceps and hamstring strength and hop test limb symmetry of about 90 percent and psychological readiness. Earlier return raises re-injury risk.",
      "The graft is weakest in the first months while it remodels (ligamentisation), so do not overload it early.",
      "Rotator cuff repairs need a sling and protection for several weeks before active motion."
    ], "Time since surgery alone is not a return-to-sport criterion. Use tests.",
    ["What criteria permit return to sport after ACL reconstruction?", "Why is the graft vulnerable in the first months?"]),

    N("kyphosis-congenital", "Spine", "spine", "Kyphosis, Scheuermann and congenital spine deformity", "Scheuermann kyphosis congenital scoliosis hemivertebra", [
      "Scheuermann: wedging of 5 degrees or more in at least three consecutive vertebrae (Sorensen), thoracic kyphosis above about 45 degrees, Schmorl nodes and a rigid curve. Brace for growing patients with moderate curves. Surgery for severe curves, pain or neurological signs.",
      "Congenital scoliosis arises from failure of formation (hemivertebra) or segmentation (bar). A unilateral unsegmented bar with a contralateral hemivertebra progresses fastest.",
      "Congenital kyphosis from failure of formation (type I) carries a risk of paraplegia. Treat early.",
      "Always get an MRI of the whole spine, a renal ultrasound and a cardiac assessment because of associated anomalies (VACTERL)."
    ], "Congenital kyphosis is the deformity that can cause paraplegia. Do not watch it for long.",
    ["What are the radiological criteria for Scheuermann disease?", "Which congenital scoliosis pattern progresses fastest?"]),

    N("paraplegia-care", "Spine", "spine", "Paraplegia care and bladder rehabilitation", "spinal cord injury care pressure sores bladder autonomic dysreflexia", [
      "Pressure sores: turn every 2 hours, use pressure-relieving mattresses, inspect skin daily and keep skin dry. Grades 1 to 4 describe depth.",
      "Bladder: an indwelling catheter early, then clean intermittent catheterisation as soon as practical. Monitor for urinary infection and stones.",
      "Autonomic dysreflexia: lesions above about T6. Severe hypertension, headache, sweating above the lesion and bradycardia triggered by bladder, bowel or skin irritation. Sit the patient up, find and remove the trigger and treat blood pressure.",
      "Prevent deep vein thrombosis, treat spasticity, manage the bowel with a regular routine and watch for heterotopic ossification.",
      "Set rehabilitation goals by neurological level with occupational therapy and wheelchair training."
    ], "Autonomic dysreflexia is a medical emergency in high spinal cord injury. Check the catheter first.",
    ["How do you manage autonomic dysreflexia?", "How do you prevent pressure sores?"]),

    N("craniovertebral", "Spine", "spine", "Craniovertebral junction and atlantoaxial instability", "atlantoaxial instability basilar invagination craniovertebral junction", [
      "Atlanto-dens interval above about 3 mm in adults (5 mm in children) indicates instability. Causes: congenital (os odontoideum, atlas assimilation), Down syndrome, rheumatoid arthritis, trauma and infection.",
      "Basilar invagination: the odontoid tip lies above Chamberlain line (hard palate to opisthion) or McGregor line. Look for Chiari malformation.",
      "Symptoms: neck pain, myelopathy, lower cranial nerve signs and vertebrobasilar symptoms.",
      "Treatment: reduce with traction if possible, then C1-C2 fixation or occipitocervical fusion with decompression where needed."
    ], "Atlantoaxial dislocation is common in India. Always assess reducibility on dynamic films and CT.",
    ["Which lines are used to diagnose basilar invagination?", "When do you need occipitocervical fusion?"]),

    N("microsurgery", "Hand", "hand", "Microsurgery, replantation and fingertip injuries", "replantation microsurgery fingertip injuries", [
      "Indications for replantation: thumb, multiple digits, hand or forearm, any part in a child and single digits beyond the FDS insertion. Contraindications: severe crush or avulsion, multilevel injury, very prolonged ischaemia and serious associated injury.",
      "Digits tolerate warm ischaemia for about 6 to 12 hours and cold ischaemia up to about 24 hours. Muscle-containing parts tolerate far less.",
      "Sequence: bone shortening and fixation, extensor tendon, flexor tendon, artery, nerve, vein and skin cover.",
      "Venous congestion can be managed with leeches. Keep the patient warm, well hydrated, pain-free and away from tobacco.",
      "Fingertip injuries: small defects heal by secondary intention. Larger defects use advancement flaps (V-Y, Moberg for the thumb), or cross-finger flaps."
    ], "Preserve length and sensation in fingertip injuries. Avoid shortening unless necessary.",
    ["What is the sequence of repair in replantation?", "How do you manage a fingertip amputation?"]),

    N("volkmann", "Hand", "hand", "Volkmann ischaemic contracture", "Volkmann ischaemic contracture forearm", [
      "Ischaemic necrosis of forearm muscles after unrelieved compartment syndrome or arterial injury, classically after supracondylar humerus fractures.",
      "The deep flexors (FDP and FPL) are affected first. The result is fixed flexion of the fingers, thumb and wrist with median and ulnar nerve loss in severe cases.",
      "Tsuge: mild (localised to a few fingers), moderate (all fingers and thumb, some nerve loss), severe (all flexors and extensors, severe nerve loss).",
      "Prevention: early fasciotomy for compartment syndrome. Treatment by grade: stretching and splinting, flexor-pronator slide or tendon lengthening, then excision of dead muscle with neurolysis and free functioning muscle transfer for severe cases."
    ], "Pain on passive finger extension after a forearm or elbow injury needs immediate action.",
    ["Which muscles are affected first in Volkmann contracture?", "How do you grade and treat the contracture?"]),

    N("rheumatoid-hand-thumb", "Hand", "hand", "Rheumatoid hand and thumb arthritis", "rheumatoid hand swan neck boutonniere thumb basal joint arthritis", [
      "Swan-neck deformity: PIP hyperextension with DIP flexion. Boutonniere deformity: PIP flexion with DIP hyperextension after central slip failure.",
      "Thumb deformities follow Nalebuff types. Caput ulnae and extensor tendon rupture at the ulnar head are common.",
      "Surgery includes synovectomy, tendon transfers or grafts, MCP arthroplasty and wrist arthrodesis.",
      "Thumb carpometacarpal osteoarthritis: Eaton stages I to IV, positive grind test. Splints and injections first, then trapeziectomy with or without ligament reconstruction, or fusion in younger heavy workers."
    ], "Treat the whole hand and the underlying disease with the rheumatologist.",
    ["Describe swan-neck and boutonniere deformities.", "What are the options for thumb basal joint arthritis?"]),

    N("foot-minor", "Foot and ankle", "trauma", "Ingrown toenail, corns and minor foot procedures", "ingrown toenail wedge resection digital block", [
      "Ingrown toenail: conservative care in early stages. Partial nail avulsion with phenol matricectomy (wedge resection) is the standard operation. Zadek procedure removes the whole nail and matrix.",
      "Digital block: use plain local anaesthetic without adrenaline to avoid digital ischaemia.",
      "Corns and calluses: hard corns on pressure areas and soft corns between toes. Treat with footwear change, padding and addressing deformity.",
      "Diabetic and neuropathic feet need inspection and early referral for even minor wounds."
    ], "Never use adrenaline with a digital block.",
    ["How do you manage a recurrent ingrown toenail?", "What is the rule for local anaesthetic in digital blocks?"]),

    N("uncommon-infections", "Infection", "general", "Brucella, salmonella, fungal and syphilitic bone disease", "brucellosis salmonella osteomyelitis mycetoma bone infection", [
      "Brucellosis: often the lumbar spine, with anterior vertebral corner involvement and a slow course. Treat with prolonged combination antibiotics (such as doxycycline with rifampicin) for weeks to months.",
      "Salmonella osteomyelitis classically occurs in sickle cell disease, often multifocal and diaphyseal. Staphylococcus aureus is still common in sickle cell patients.",
      "Mycetoma (Madura foot): the triad of swelling, discharging sinuses and grains. Actinomycetoma responds to antibiotics. Eumycetoma needs antifungals and surgery.",
      "Syphilis: congenital osteochondritis, Wegner sign, tertiary gummas and Charcot joints.",
      "Hydatid bone disease and fungal infections (candida in drug users) are rare but exam favourites."
    ], "Think of these when the usual antibiotics and cultures fail.",
    ["What is the triad of mycetoma?", "Which organism is classic for osteomyelitis in sickle cell disease?"]),

    N("tumour-radiology", "Tumour", "tumour", "Tumour radiology and differential by age and site", "bone tumour radiology periosteal reaction Lodwick", [
      "Lodwick patterns: geographic (slow, benign), moth-eaten and permeative (aggressive). A wide zone of transition suggests aggression.",
      "Periosteal reactions: solid and lamellated (onion skin in Ewing sarcoma or osteomyelitis), spiculated or sunburst and Codman triangle (osteosarcoma).",
      "Site helps: epiphysis (giant cell tumour, chondroblastoma), metaphysis (osteosarcoma, osteochondroma), diaphysis (Ewing sarcoma, eosinophilic granuloma, adamantinoma of the tibia, osteoid osteoma).",
      "Age helps: under 5 (neuroblastoma metastasis, leukaemia), 5 to 20 (osteosarcoma, Ewing sarcoma, cysts), 20 to 40 (giant cell tumour), over 40 (metastasis, myeloma, chondrosarcoma, lymphoma).",
      "Lytic lesion mnemonic (FEGNOMASHIC): fibrous dysplasia, enchondroma, giant cell tumour, non-ossifying fibroma, osteoblastoma, metastasis or myeloma, aneurysmal bone cyst, simple cyst, hyperparathyroidism, infection, chondroblastoma."
    ], "Age, site and pattern together narrow the diagnosis. Say all three in a viva.",
    ["How does age help in the differential of a bone lesion?", "Describe the periosteal reactions of aggressive tumours."]),

    N("limb-salvage", "Tumour", "tumour", "Limb salvage and tumour reconstruction", "limb salvage tumour endoprosthesis rotationplasty", [
      "Limb salvage is chosen when wide margins are possible, the main neurovascular bundle is preserved and function will be better than with a prosthesis. Survival is similar to amputation if margins are adequate.",
      "Reconstruction options: modular endoprosthesis, osteoarticular or intercalary allograft, allograft-prosthesis composite, vascularised fibula and expandable prostheses in children.",
      "Rotationplasty (Van Nes) turns the ankle into a functioning knee joint and suits young children with distal femoral tumours.",
      "Complications: infection, aseptic loosening, local recurrence and mechanical failure.",
      "Chemotherapy response and fracture contamination influence the decision."
    ], "Plan the biopsy tract with the final resection in mind.",
    ["When is limb salvage appropriate?", "What is a Van Nes rotationplasty?"]),

    N("disability-evaluation", "Rehabilitation", "general", "Disability evaluation and certification", "disability certification India locomotor disability RPwD", [
      "In India disability is certified under the Rights of Persons with Disabilities Act 2016, which lists 21 conditions including locomotor disability, cerebral palsy, dwarfism, muscular dystrophy, leprosy-cured persons and acid attack victims.",
      "Benchmark disability means at least 40 percent. Percentages come from the government assessment guidelines for each condition. Check the current gazette notification.",
      "Certificates are issued by a medical board or authority and linked to the Unique Disability ID (UDID).",
      "Evaluate by examining range of motion, strength, deformity, amputation level, limb length and functional ability, and record it clearly."
    ], "Know the 40 percent benchmark and where to find the current assessment guidelines.",
    ["What is benchmark disability?", "How do you assess locomotor disability?"]),

    N("ethics-medicolegal", "Research", "exam-prep", "Ethics, consent and medico-legal aspects", "informed consent negligence orthopaedics India medicolegal", [
      "Valid consent needs capacity, adequate information about the procedure, risks and alternatives, and voluntary agreement. Consent for one procedure does not cover another (Samira Kohli v Prabha Manchanda, 2008).",
      "Negligence needs a duty of care, a breach of that duty, damage and a causal link. Medical services come under the Consumer Protection Act. Criminal negligence needs gross negligence (Jacob Mathew, 2005). Verify the current law.",
      "Keep clear, dated and signed records. Never alter a record after an adverse event.",
      "Register a medico-legal case for injuries from road accidents, assault and firearms. Maintain confidentiality except where the law requires disclosure.",
      "Research needs ethics committee approval and patient consent."
    ], "Good notes and honest communication are the best medico-legal protection.",
    ["What are the elements of negligence?", "When do you register a medico-legal case?"]),

    N("outcome-scores", "Research", "exam-prep", "Outcome measures and scoring systems", "orthopaedic outcome scores Harris hip Constant DASH Kellgren Lawrence", [
      "Harris Hip Score: 100 points (pain 44, function 47, range of motion 9, deformity 4). Below 70 is poor. Oxford hip and knee scores are patient-reported, 12 questions, 0 to 48 with 48 best in the current version.",
      "Constant-Murley score for the shoulder: 100 points (pain 15, daily activities 20, range of motion 40, power 25). DASH measures upper limb disability and a higher score means more disability.",
      "Kellgren-Lawrence grades osteoarthritis from 0 to 4. AOFAS scores foot and ankle function out of 100.",
      "Trauma scores: ISS (sum of squares of the three worst body regions, above 15 is major trauma), GCS (3 to 15), ASIA impairment scale for spinal cord injury and MESS for limb salvage.",
      "Choose validated, patient-reported measures for research and report the minimal clinically important difference."
    ], "Know the maximum and the components of the common scores.",
    ["What are the components of the Harris Hip Score?", "How is the ISS calculated?"]),

    N("spotters", "Exam practice", "exam-prep", "Instruments, implants and spotters", "orthopaedic instruments implants spotters viva", [
      "For each instrument or implant give: name, use, one key step and one complication. Examples: Hohmann retractor, Langenbeck retractor, Lowman bone clamp, Gigli saw, Hudson brace, bone curette.",
      "Implants: dynamic hip screw, dynamic condylar screw, proximal femoral nail, Kuntscher nail, Ender nail, Rush pin, Austin Moore prosthesis (uncemented hemiarthroplasty), Thompson prosthesis (cemented).",
      "Radiographic signs worth knowing: Codman triangle, Looser zones, Wimberger ring, fallen leaf sign, Hawkins sign, double density sign.",
      "Splints and braces: Thomas splint, Bohler-Braun frame, Aeroplane splint, Milwaukee brace, Boston brace.",
      "Practise identifying and describing in under a minute, as the examiner will."
    ], "A structured one-minute description beats a long unstructured one.",
    ["How do you describe a spotter in an exam?", "What is the use of a Thomas splint?"]),

    N("exam-strategy", "Exam practice", "exam-prep", "Exam strategy: thesis, logbook and theory papers", "DNB orthopaedics exam strategy theory papers", [
      "The NBEMS curriculum describes theory papers made of short notes of 10 marks each. Check the current paper pattern and marking on the NBEMS website for your year.",
      "Answer in a fixed structure: definition, classification, clinical features, investigations, treatment and complications. Draw a quick labelled diagram where it helps.",
      "Complete the thesis early and keep the logbook up to date, because both are required before the final exam.",
      "Plan by year: basics and approaches in year 1, trauma and paediatrics in year 2, reconstruction and the rest in year 3, with revision cycles before the exam.",
      "Practise past papers, OSCE stations and viva questions weekly, and review wrong MCQs on the day they are due."
    ], "Consistency beats cramming. A small daily habit beats a large weekend session.",
    ["How do you structure a short note answer?", "How do you plan the three years of preparation?"])
  ]

  // [id, topic, text, options, answer, why]
  const Q = (topic, text, options, answer, why) => ({ topic, text, options, answer, why })
  const rows = [
    Q('polytrauma', 'Which combination makes up the lethal triad in trauma?', ['Hypertension, hypoxia, hypoglycaemia', 'Hypothermia, acidosis, coagulopathy', 'Hypotension, tachycardia, fever', 'Sepsis, anaemia, hypocalcaemia'], 1, 'Hypothermia, acidosis and coagulopathy feed each other, so damage control surgery is used.'),
    Q('polytrauma', 'Which sign cluster suggests fat embolism syndrome after a femoral fracture?', ['Hypoxia, petechiae and confusion', 'Bradycardia and hypertension', 'Jaundice and ascites', 'Polyuria and thirst'], 0, 'Respiratory distress, petechiae and neurological changes typically appear 24 to 72 hours after injury.'),
    Q('fixation-principles', 'In a lag screw construct, which holes are drilled?', ['Threaded in the near cortex, gliding in the far cortex', 'Gliding in the near cortex, threaded in the far cortex', 'Both cortices threaded', 'Both cortices gliding'], 1, 'The screw must grip only the far fragment so that tightening compresses the fracture.'),
    Q('fixation-principles', 'Which fixation method gives absolute stability?', ['Intramedullary nail', 'Bridge plate', 'Lag screw with neutralisation plate', 'Cast'], 2, 'Compression constructs give absolute stability and primary healing. Nails, bridge plates and casts give relative stability.'),
    Q('nonunion-malunion', 'A radiograph shows a non-union with abundant callus, an "elephant foot" pattern. What does it need?', ['More stability', 'Bone graft only', 'Amputation', 'Biological stimulation only'], 0, 'Hypertrophic non-union has good biology and too much motion, so increase stability.'),
    Q('nonunion-malunion', 'What forms around the cement spacer in the first stage of the Masquelet technique?', ['A fibrous capsule that blocks healing', 'An induced membrane', 'A haematoma only', 'Cartilage'], 1, 'The induced membrane is vascular and secretes growth factors that support the graft placed in the second stage.'),
    Q('pelvis-acetabulum', 'First-line mechanical measure for an unstable pelvic fracture with shock is:', ['Pelvic binder over the greater trochanters', 'Cast spica', 'Bladder catheter', 'Hip skin traction'], 0, 'A binder at the trochanters reduces pelvic volume and bleeding while definitive care is arranged.'),
    Q('pelvis-acetabulum', 'A pelvic fracture with blood at the urethral meatus needs:', ['Immediate catheterisation', 'Retrograde urethrogram before catheterisation', 'Suprapubic aspiration only', 'No investigation'], 1, 'Blood at the meatus suggests urethral injury. A blind catheter may worsen it.'),
    Q('proximal-humerus', 'In the Neer classification a fragment is counted as a part when it is displaced more than:', ['0.5 cm or 20 degrees', '1 cm or 45 degrees', '2 cm or 60 degrees', '3 cm or 90 degrees'], 1, 'A part is displaced more than 1 cm or angulated more than 45 degrees.'),
    Q('proximal-humerus', 'Which nerve is most at risk in proximal humerus fractures?', ['Axillary nerve', 'Radial nerve', 'Ulnar nerve', 'Musculocutaneous nerve'], 0, 'The axillary nerve passes close to the surgical neck. Test sensation over the lateral deltoid.'),
    Q('humeral-shaft', 'A Holstein-Lewis fracture is a:', ['Proximal third transverse fracture with axillary injury', 'Distal third spiral fracture with radial nerve palsy risk', 'Segmental fracture with vascular injury', 'Supracondylar fracture with ulnar palsy'], 1, 'The distal third spiral fracture can trap the radial nerve at the lateral intermuscular septum.'),
    Q('humeral-shaft', 'A closed humeral shaft fracture with a radial nerve palsy at presentation is usually managed by:', ['Immediate nerve exploration', 'Functional brace and observation', 'Amputation', 'Skeletal traction'], 1, 'Most are neurapraxias that recover, so brace and observe.'),
    Q('elbow-forearm', 'Monteggia fracture-dislocation consists of:', ['Radius shaft fracture and DRUJ dislocation', 'Ulna fracture and radial head dislocation', 'Humerus fracture and elbow dislocation', 'Scaphoid fracture and lunate dislocation'], 1, 'Monteggia is an ulna fracture with radial head dislocation. Galeazzi is the radius and DRUJ pattern.'),
    Q('elbow-forearm', 'The terrible triad of the elbow includes:', ['Dislocation, radial head fracture and coronoid fracture', 'Olecranon fracture, medial epicondyle fracture and radial nerve palsy', 'Supracondylar fracture, brachial artery injury and median palsy', 'Capitellum fracture, olecranon fracture and ulnar palsy'], 0, 'It is a dislocation with radial head and coronoid fractures. It is unstable.'),
    Q('distal-radius', 'A dinner-fork deformity after a fall on the outstretched hand indicates:', ['Smith fracture', 'Colles fracture', 'Barton fracture', 'Galeazzi fracture'], 1, 'Colles fractures are dorsally displaced and give the dinner-fork deformity.'),
    Q('distal-radius', 'Which tendon may rupture late after a distal radius fracture?', ['Flexor carpi radialis', 'Extensor pollicis longus', 'Abductor pollicis longus', 'Biceps'], 1, 'EPL rupture occurs late, even after an undisplaced fracture, because of ischaemia near Lister tubercle.'),
    Q('hand-injuries', 'Which is true about a Bennett fracture?', ['It involves the base of the thumb metacarpal and is intra-articular', 'It is a fracture of the fifth metacarpal neck', 'It is a distal phalanx fracture', 'It is an avulsion of FDP'], 0, 'The abductor pollicis longus displaces the shaft while the volar fragment stays in place.'),
    Q('hand-injuries', 'Best initial treatment of a mallet finger is:', ['Continuous splinting of the DIP in extension for 6 to 8 weeks', 'Early active flexion', 'PIP splinting only', 'Immediate tendon grafting'], 0, 'Continuous extension splinting allows the terminal extensor tendon to heal.'),
    Q('trochanteric-femur', 'A reverse oblique intertrochanteric fracture is best fixed with:', ['Sliding hip screw', 'Cephalomedullary nail', 'Cast', 'Skin traction'], 1, 'The sliding hip screw allows shaft medialisation in this pattern, so use a nail.'),
    Q('trochanteric-femur', 'A tip-apex distance under which value lowers cut-out risk?', ['10 mm', '25 mm', '40 mm', '55 mm'], 1, 'A tip-apex distance under 25 mm is protective.'),
    Q('femoral-shaft', 'The standard treatment of an adult femoral shaft fracture is:', ['Skeletal traction for 12 weeks', 'Locked reamed intramedullary nailing', 'Hip spica', 'Cast brace'], 1, 'Reamed locked nailing gives early mobilisation and high union rates.'),
    Q('femoral-shaft', 'Which injury is often missed with a femoral shaft fracture?', ['Ipsilateral femoral neck fracture', 'Contralateral clavicle fracture', 'Scaphoid fracture', 'Calcaneal fracture'], 0, 'Image the femoral neck, both before and after nailing.'),
    Q('tibial-plateau', 'Schatzker type II is:', ['Lateral pure depression', 'Lateral split-depression', 'Medial plateau fracture', 'Bicondylar fracture'], 1, 'Type II (split-depression of the lateral plateau) is the commonest.'),
    Q('tibial-plateau', 'A Schatzker IV medial plateau fracture should make you check for:', ['Knee dislocation and popliteal artery injury', 'Scaphoid fracture', 'Humeral fracture', 'Hip dislocation only'], 0, 'Medial plateau fractures are high energy and may be a spontaneously reduced knee dislocation.'),
    Q('talus-calcaneus', 'In the Hawkins classification a talar neck fracture with subtalar subluxation or dislocation is:', ['Type I', 'Type II', 'Type III', 'Type IV'], 1, 'Type II has subtalar subluxation or dislocation.'),
    Q('talus-calcaneus', 'A patient falls from a height onto the heels. Which additional injury should you look for?', ['Lumbar spine fracture', 'Clavicle fracture', 'Radial head fracture', 'Skull fracture'], 0, 'About 10 percent of calcaneal fractures have an associated spinal fracture.'),
    Q('hip-dislocation', 'A posterior hip dislocation presents with the limb:', ['Shortened, flexed, adducted and internally rotated', 'Lengthened, abducted and externally rotated', 'Shortened, abducted and externally rotated', 'Normal length and rotation'], 0, 'This is the classic posture. Anterior dislocations are abducted and externally rotated.'),
    Q('hip-dislocation', 'Which nerve is most commonly injured in posterior hip dislocation?', ['Femoral nerve', 'Sciatic nerve', 'Obturator nerve', 'Superior gluteal nerve'], 1, 'The sciatic nerve is at risk, usually the peroneal division.'),
    Q('paediatric-fractures', 'The most common Salter-Harris type is:', ['I', 'II', 'III', 'V'], 1, 'Type II, with a metaphyseal fragment (Thurston Holland), is about three-quarters of physeal injuries.'),
    Q('paediatric-fractures', 'A bucket-handle metaphyseal fracture in an infant suggests:', ['Rickets', 'Non-accidental injury', 'Scurvy only', 'Normal variant'], 1, 'Metaphyseal corner fractures are highly specific for abuse.'),
    Q('ddh', 'Which first-line treatment fits a 3-month-old with a dislocated but reducible hip?', ['Pavlik harness', 'Open reduction', 'Femoral osteotomy', 'Observation only'], 0, 'Pavlik harness is first-line under 6 months.'),
    Q('ddh', 'Barlow test is used to:', ['Reduce a dislocated hip', 'Dislocate a reduced but unstable hip', 'Measure leg length', 'Test knee stability'], 1, 'Ortolani reduces a dislocated hip. Barlow provokes dislocation.'),
    Q('perthes-scfe', 'In SCFE the femoral epiphysis typically slips:', ['Anterosuperiorly', 'Posteroinferiorly', 'Laterally', 'Not at all'], 1, 'The epiphysis slips posteroinferiorly relative to the metaphysis.'),
    Q('perthes-scfe', 'Which treatment suits a stable SCFE?', ['In situ pinning with a single screw', 'Forced manipulation to reduce', 'Observation', 'Hip arthroplasty'], 0, 'In situ pinning is standard. Forced manipulation increases the risk of avascular necrosis.'),
    Q('clubfoot', 'In the Ponseti method the first deformity corrected is:', ['Equinus', 'Cavus', 'Varus', 'Heel valgus'], 1, 'Correct cavus first by supinating the forefoot. Equinus is last.'),
    Q('clubfoot', 'The most common reason for clubfoot relapse after Ponseti treatment is:', ['Poor brace compliance', 'A new fracture', 'Infection', 'Overcorrection with casts'], 0, 'Bracing is the key to maintaining correction.'),
    Q('cerebral-palsy', 'A migration percentage above which value in cerebral palsy signals hip risk?', ['About 5 percent', 'About 10 percent', 'About 30 percent', 'About 60 percent'], 2, 'A migration percentage above about 30 percent is a warning sign.'),
    Q('cerebral-palsy', 'GMFCS is used to describe:', ['Gross motor function level', 'Spine curve severity', 'Fracture type', 'Bone age'], 0, 'GMFCS I to V grade mobility and gross motor function.'),
    Q('spinal-deformity', 'Scoliosis is defined as a Cobb angle greater than:', ['5 degrees', '10 degrees', '25 degrees', '45 degrees'], 1, 'A Cobb angle above 10 degrees defines scoliosis.'),
    Q('spinal-deformity', 'Risser grade is used to assess:', ['Skeletal maturity', 'Curve rotation', 'Spinal cord function', 'Disc height'], 0, 'Risser grading of iliac apophysis ossification estimates remaining growth.'),
    Q('knee-arthroplasty', 'In total knee arthroplasty, femoral component rotation is set parallel to the:', ['Posterior condylar axis only', 'Transepicondylar axis', 'Anterior tibial crest', 'Mechanical axis'], 1, 'The surgical transepicondylar axis is the key landmark for femoral rotation.'),
    Q('knee-arthroplasty', 'An absolute contraindication to total knee arthroplasty is:', ['Active joint infection', 'Age above 70', 'Obesity', 'Rheumatoid arthritis'], 0, 'Active infection must be cleared before arthroplasty.'),
    Q('periprosthetic', 'The treatment of choice for chronic periprosthetic hip infection is:', ['DAIR', 'Two-stage revision', 'Oral antibiotics alone', 'Girdlestone only in all cases'], 1, 'Chronic infection with a biofilm usually needs implant removal and two-stage revision.'),
    Q('periprosthetic', 'Which organisms most often cause periprosthetic infection?', ['Staphylococci', 'Pseudomonas', 'Salmonella', 'Anaerobes'], 0, 'Staphylococcus aureus and coagulase-negative staphylococci predominate.'),
    Q('avascular-necrosis', 'The crescent sign of femoral head AVN shows:', ['Subchondral collapse', 'Normal bone', 'Osteoarthritis only', 'A tumour'], 0, 'The crescent sign is subchondral fracture, indicating collapse (Ficat stage III).'),
    Q('avascular-necrosis', 'The most sensitive early investigation for femoral head AVN is:', ['Plain X-ray', 'MRI', 'Ultrasound', 'Bone density scan'], 1, 'MRI detects marrow changes before X-ray changes appear.'),
    Q('shoulder-instability', 'A Hill-Sachs lesion is:', ['A defect in the posterolateral humeral head', 'An anteroinferior labral tear', 'A rotator cuff tear', 'A clavicle fracture'], 0, 'It is an impaction defect from the glenoid rim. The labral lesion is the Bankart.'),
    Q('shoulder-instability', 'Which procedure suits an inverted-pear glenoid with large bone loss?', ['Latarjet coracoid transfer', 'Arthroscopic soft tissue repair alone', 'Sling only', 'Sub acromial decompression'], 0, 'Significant glenoid bone loss favours a bony procedure such as Latarjet.'),
    Q('rotator-cuff', 'Which test examines the subscapularis?', ['Empty-can test', 'Lift-off test', 'Hornblower sign', 'Speed test'], 1, 'Lift-off and belly-press assess subscapularis. Empty can is for supraspinatus.'),
    Q('rotator-cuff', 'In frozen shoulder, which movement is usually lost first?', ['External rotation', 'Flexion', 'Internal rotation only', 'Adduction'], 0, 'External rotation is typically lost first and most.'),
    Q('cruciate-ligaments', 'A Segond fracture is highly associated with:', ['ACL tear', 'PCL tear', 'Patellar dislocation', 'Meniscal cyst'], 0, 'It is an avulsion of the lateral tibial plateau and almost pathognomonic of ACL injury.'),
    Q('cruciate-ligaments', 'Which test is the most sensitive for acute ACL injury?', ['Pivot shift', 'Lachman', 'Posterior drawer', 'McMurray'], 1, 'Lachman is the most sensitive. The pivot shift is more specific.'),
    Q('cervical-spine', 'Which odontoid fracture type has the highest non-union risk?', ['Type I', 'Type II', 'Type III', 'All equal'], 1, 'Type II at the base of the dens has poor blood supply.'),
    Q('cervical-spine', 'A Jefferson fracture is a:', ['C1 burst fracture', 'Bilateral C2 pars fracture', 'C7 spinous process fracture', 'Dens fracture'], 0, 'Jefferson is a C1 burst fracture from axial loading. The hangman fracture is C2.'),
    Q('thoracolumbar-fractures', 'A Chance fracture is caused by:', ['Flexion-distraction', 'Axial compression only', 'Extension', 'Rotation only'], 0, 'A seat-belt flexion-distraction injury, often with abdominal injury.'),
    Q('thoracolumbar-fractures', 'In the Denis classification a burst fracture involves:', ['Anterior and middle columns', 'Posterior column only', 'Middle column only', 'No columns'], 0, 'Burst fractures involve the anterior and middle columns.'),
    Q('spine-tb', 'The mainstay of treatment for spinal tuberculosis is:', ['Anti-tubercular drug therapy', 'Immediate surgery for all', 'Steroids alone', 'Bed rest only'], 0, 'Drugs are the mainstay. Surgery is for instability, neurology or failure.'),
    Q('spine-tb', 'The commonest region for spinal TB is:', ['Cervical', 'Thoracolumbar', 'Sacral', 'Coccygeal'], 1, 'The thoracolumbar region is most commonly affected.'),
    Q('spinal-cord-injury', 'In central cord syndrome:', ['Upper limbs are weaker than lower limbs', 'Lower limbs are weaker than upper limbs', 'Only sensation is lost', 'Only bladder is affected'], 0, 'Central cord syndrome typically follows a hyperextension injury in older patients.'),
    Q('spinal-cord-injury', 'Neurogenic shock is characterised by:', ['Hypotension and bradycardia', 'Hypotension and tachycardia', 'Hypertension and bradycardia', 'Fever and rash'], 0, 'Loss of sympathetic tone gives hypotension, bradycardia and warm peripheries.'),
    Q('nerve-injury', 'Complete disruption of a nerve is called:', ['Neurapraxia', 'Axonotmesis', 'Neurotmesis', 'Tinel'], 2, 'Neurotmesis is Sunderland grade V.'),
    Q('nerve-injury', 'Axons regenerate at approximately:', ['1 mm per day', '1 cm per day', '1 mm per week', '1 cm per month only in children'], 0, 'About 1 mm per day (roughly an inch a month).'),
    Q('nerve-compression', 'Why is thenar eminence sensation spared in carpal tunnel syndrome?', ['The palmar cutaneous branch arises proximal to the tunnel', 'The ulnar nerve supplies it', 'The radial nerve supplies it', 'The tunnel does not compress sensory fibres'], 0, 'The palmar cutaneous branch leaves the median nerve before the carpal tunnel.'),
    Q('nerve-compression', 'Froment sign tests the:', ['Ulnar nerve (adductor pollicis)', 'Median nerve', 'Radial nerve', 'Axillary nerve'], 0, 'Weak thumb adduction (adductor pollicis) is compensated by flexor pollicis longus.'),
    Q('osteomyelitis', 'Osteomyelitis in sickle cell disease is classically associated with:', ['Salmonella', 'Staphylococcus only', 'Pseudomonas', 'Candida'], 0, 'Salmonella is classically associated with sickle cell osteomyelitis, though Staphylococcus aureus is still common.'),
    Q('osteomyelitis', 'A sequestrum is:', ['Dead bone', 'New bone sheath', 'A drainage sinus', 'A cartilage cap'], 0, 'Sequestrum is dead bone. Involucrum is the new bone sheath around it.'),
    Q('tumour-like-lesions', 'Ground-glass appearance and a shepherd\'s crook deformity suggest:', ['Fibrous dysplasia', 'Osteosarcoma', 'Ewing sarcoma', 'Paget disease'], 0, 'These are classic features of fibrous dysplasia.'),
    Q('tumour-like-lesions', 'Night pain relieved by aspirin and a nidus under 1.5 cm suggest:', ['Osteoid osteoma', 'Osteosarcoma', 'Unicameral bone cyst', 'Giant cell tumour'], 0, 'Classic osteoid osteoma. Treat with ablation or excision.'),
    Q('metabolic-bone', 'The WHO definition of osteoporosis on DEXA is a T-score of:', ['-1.0 or lower', '-2.0 or lower', '-2.5 or lower', '-4.0 or lower'], 2, 'T-score of -2.5 or lower defines osteoporosis.'),
    Q('metabolic-bone', 'Paget disease of bone typically shows:', ['Raised ALP with normal calcium and phosphate', 'Low ALP with low calcium', 'Raised calcium and low ALP', 'Low phosphate and raised PTH only'], 0, 'Raised alkaline phosphatase with normal calcium and phosphate is characteristic.'),
    Q("approach-hip-pelvis", "Splitting gluteus medius more than about 5 cm above the greater trochanter in a direct lateral approach risks injury to the:", ["Superior gluteal nerve", "Inferior gluteal nerve", "Femoral nerve", "Obturator nerve"], 0, "The superior gluteal nerve supplies gluteus medius and minimus. Injury gives a Trendelenburg gait."),
    Q("approach-hip-pelvis", "The Smith-Petersen approach uses the plane between:", ["Sartorius and tensor fasciae latae", "Gluteus maximus and medius", "Rectus femoris and vastus lateralis", "Piriformis and obturator internus"], 0, "Sartorius (femoral nerve) and tensor fasciae latae (superior gluteal nerve) make an internervous plane."),
    Q("approach-shoulder-humerus", "The deltopectoral approach passes between:", ["Deltoid and pectoralis major", "Deltoid and trapezius", "Infraspinatus and teres minor", "Biceps and triceps"], 0, "The cephalic vein runs in this groove."),
    Q("approach-shoulder-humerus", "The posterior (Judet) approach to the scapula uses the plane between:", ["Infraspinatus and teres minor", "Supraspinatus and infraspinatus", "Deltoid and triceps", "Teres major and latissimus"], 0, "Infraspinatus (suprascapular nerve) and teres minor (axillary nerve) make an internervous plane."),
    Q("approach-elbow-forearm", "In the Thompson approach to the proximal radius the posterior interosseous nerve is protected by:", ["Pronating the forearm", "Supinating the forearm", "Flexing the wrist", "Extending the elbow fully"], 0, "Pronation moves the PIN away from the dissection. Supination does the same in the Henry approach."),
    Q("approach-elbow-forearm", "The Kocher approach to the elbow uses the interval between:", ["Anconeus and extensor carpi ulnaris", "Brachioradialis and pronator teres", "Triceps and brachialis", "Flexor carpi ulnaris and extensor carpi ulnaris"], 0, "Anconeus (radial nerve) and ECU (PIN) make an internervous plane."),
    Q("fat-embolism-crush", "The petechial rash in fat embolism syndrome typically appears over the:", ["Axillae, conjunctivae and upper chest", "Palms and soles", "Lower legs", "Lower back"], 0, "It is mainly on the upper body and may be fleeting."),
    Q("fat-embolism-crush", "The most dangerous early metabolic complication of crush syndrome is:", ["Hyperkalaemia", "Hypernatraemia", "Hypercalcaemia", "Hypoglycaemia"], 0, "Muscle breakdown releases potassium, risking fatal arrhythmias."),
    Q("vascular-injuries", "An ankle-brachial index below which value should prompt imaging for arterial injury?", ["0.9", "0.5", "1.2", "1.5"], 0, "An ABI below 0.9 suggests arterial injury. A normal index lowers but does not remove the risk."),
    Q("vascular-injuries", "Which is a hard sign of arterial injury?", ["Expanding haematoma", "Adjacent nerve deficit", "History of bleeding", "Diminished pulse only"], 0, "Hard signs mean immediate exploration. The others are soft signs."),
    Q("pathological-fractures", "A Mirels score of which value suggests prophylactic fixation?", ["9 or more", "5", "3", "Below 7"], 0, "A score of 9 or more has a high fracture risk. 7 or less can be observed."),
    Q("pathological-fractures", "Which is not a common source of bone metastases?", ["Liver", "Breast", "Prostate", "Kidney"], 0, "Breast, prostate, lung, kidney and thyroid are the usual primaries."),
    Q("shoulder-girdle-dislocations", "Rockwood type IV AC joint injury is:", ["Posterior displacement of the clavicle", "Inferior displacement under the coracoid", "Simple sprain", "Gross superior displacement through deltotrapezial fascia"], 0, "In type IV the clavicle is displaced posteriorly into or through the trapezius."),
    Q("shoulder-girdle-dislocations", "What is the main danger of a posterior sternoclavicular dislocation?", ["Compression of mediastinal structures", "Brachial plexus palsy only", "Frozen shoulder", "Rib fracture only"], 0, "The trachea, oesophagus and great vessels lie behind the joint."),
    Q("perilunate", "The spilled teacup sign on a lateral wrist film indicates:", ["Volar dislocation of the lunate", "Scaphoid fracture", "Distal radius malunion", "Normal variant"], 0, "The lunate tilts volarly out of the radius fossa."),
    Q("perilunate", "Mayfield stage IV is:", ["Lunate dislocation", "Scapholunate dissociation", "Capitolunate disruption", "Lunotriquetral disruption"], 0, "The stages progress from scapholunate to lunate dislocation."),
    Q("subtrochanteric", "In a subtrochanteric fracture the proximal fragment is typically:", ["Flexed, abducted and externally rotated", "Extended and adducted", "Flexed and adducted", "Neutral"], 0, "Iliopsoas flexes, gluteals abduct and short rotators externally rotate it."),
    Q("subtrochanteric", "Treatment of choice for a subtrochanteric fracture is:", ["Long cephalomedullary nail", "Cast", "Skin traction", "Sliding hip screw"], 0, "A nail resists the high medial stresses better than a plate."),
    Q("knee-dislocation", "The most limb-threatening injury in knee dislocation is to the:", ["Popliteal artery", "Medial meniscus", "Patellar tendon", "Iliotibial band"], 0, "The popliteal artery is tethered above and below the knee."),
    Q("knee-dislocation", "Schenck KD III involves:", ["Both cruciates and one collateral", "One cruciate only", "All four ligaments", "Fracture-dislocation"], 0, "KD IV is all four ligaments and KD V is a fracture-dislocation."),
    Q("lisfranc-midfoot", "The fleck sign indicates:", ["Avulsion of the Lisfranc ligament at the base of the second metatarsal", "Calcaneal fracture", "Talar neck fracture", "Jones fracture"], 0, "It is a small avulsion fragment in the first intermetatarsal space."),
    Q("lisfranc-midfoot", "Which bone is the keystone of the tarsometatarsal joint?", ["Second metatarsal base", "First metatarsal base", "Cuboid", "Navicular"], 0, "The recessed second metatarsal base locks the arch."),
    Q("patella-extensor", "A high-riding patella after injury indicates:", ["Patellar tendon rupture", "Quadriceps tendon rupture", "Normal variant", "Patellar fracture"], 0, "Quadriceps tendon rupture gives a low patella."),
    Q("patella-extensor", "Tension band wiring of a patellar fracture works by:", ["Converting anterior distraction forces into compression at the joint", "Providing absolute rigid fixation in all planes", "Replacing the patella", "Bridging a bone defect"], 0, "Knee flexion compresses the articular surface when the wire is on the tension side."),
    Q("condyle-pulled-elbow", "In the elbow ossification sequence (CRITOE), the first centre to appear is the:", ["Capitellum", "Radial head", "Medial epicondyle", "Olecranon"], 0, "Capitellum at about 1 year, radial head 3, internal epicondyle 5, trochlea 7, olecranon 9, external epicondyle 11."),
    Q("condyle-pulled-elbow", "Neglected lateral condyle fractures lead to:", ["Non-union, cubitus valgus and tardy ulnar nerve palsy", "Cubitus varus only", "Radial nerve palsy", "Volkmann contracture"], 0, "These are the classic late complications."),
    Q("limping-child", "Which is not one of the Kocher criteria?", ["Positive Trendelenburg sign", "ESR above 40", "Fever above 38.5 degrees", "Non-weight bearing"], 0, "The four are non-weight bearing, ESR above 40, WBC above 12,000 and fever."),
    Q("limping-child", "A child with a high Kocher score and a hip effusion needs:", ["Urgent aspiration or washout", "Observation at home", "Hip spica", "MRI next week"], 0, "Septic arthritis of the hip is an emergency."),
    Q("blount-genu", "Langenskiold stages describe:", ["Radiological progression of infantile tibia vara", "Scoliosis curves", "DDH severity", "Perthes disease"], 0, "Stages I to VI describe changes of the medial proximal tibial physis."),
    Q("blount-genu", "Physiological genu varum normally corrects by about:", ["2 to 3 years", "6 months", "10 years", "It never corrects"], 0, "It peaks near 1 to 2 years and passes into valgus by 3 to 4."),
    Q("lld", "Approximately how much does the distal femoral physis grow per year?", ["9 mm", "3 mm", "15 mm", "25 mm"], 0, "The proximal tibia adds about 6 mm per year."),
    Q("lld", "A limb length discrepancy of about 3 cm in a growing child is best managed by:", ["Epiphysiodesis timed by remaining growth", "Observation only", "Amputation", "Ilizarov lengthening of 10 cm"], 0, "Moderate discrepancies suit epiphysiodesis or shortening."),
    Q("rheumatoid", "Before intubating a patient with long-standing rheumatoid arthritis you should obtain:", ["Flexion-extension lateral cervical spine films", "Hip X-ray", "Knee MRI", "DEXA scan"], 0, "Atlantoaxial instability can cause cord injury during intubation."),
    Q("rheumatoid", "Rupture of the little and ring finger extensors at the ulnar head is called:", ["Vaughan-Jackson syndrome", "Mannerfelt syndrome", "Kienbock disease", "Froment sign"], 0, "Mannerfelt syndrome is flexor pollicis longus rupture."),
    Q("spondyloarthropathy", "A patient with a long-standing ankylosing spondylitis spine and a minor fall has new neck pain. The correct approach is:", ["Treat as a fracture and image the spine with CT and MRI", "Reassure", "Give NSAIDs and review", "Cervical collar for a week without imaging"], 0, "The rigid spine breaks like a long bone and is unstable."),
    Q("spondyloarthropathy", "Which antigen is classically associated with ankylosing spondylitis?", ["HLA-B27", "HLA-DR4", "HLA-DR3", "HLA-B8"], 0, "HLA-B27 is positive in most patients."),
    Q("crystal-neuropathic", "Calcium pyrophosphate crystals are:", ["Rhomboid and weakly positively birefringent", "Needle-shaped and negatively birefringent", "Spherical", "Not birefringent"], 0, "Urate crystals are needle-shaped and negatively birefringent."),
    Q("crystal-neuropathic", "Which condition is classically linked to a neuropathic shoulder?", ["Syringomyelia", "Tabes dorsalis", "Diabetes", "Leprosy of the foot"], 0, "Tabes affects the knee and diabetes the foot and ankle."),
    Q("osteotomy-arthrodesis", "The Salter innominate osteotomy hinges at the:", ["Pubic symphysis", "Sacroiliac joint", "Ischial tuberosity", "Greater sciatic notch"], 0, "It redirects the acetabulum and needs a congruent hip."),
    Q("osteotomy-arthrodesis", "The generally accepted position for knee arthrodesis is:", ["About 0 to 7 degrees flexion with 5 to 7 degrees valgus", "45 degrees flexion", "Full hyperextension", "20 degrees varus"], 0, "This allows sitting while keeping a good gait."),
    Q("patellar-instability", "The main soft tissue restraint to lateral patellar translation in early flexion is the:", ["Medial patellofemoral ligament", "Lateral retinaculum", "Patellar tendon", "ACL"], 0, "The MPFL provides most of the restraint."),
    Q("patellar-instability", "A TT-TG distance above about which value suggests adding a tibial tubercle osteotomy?", ["20 mm", "5 mm", "10 mm", "35 mm"], 0, "A high TT-TG indicates lateralised tubercle."),
    Q("low-back-pain", "A posterolateral L4-5 disc herniation typically compresses the:", ["L5 root", "L4 root", "S1 root", "S2 root"], 0, "The traversing root (L5) is affected, not the exiting L4 root."),
    Q("low-back-pain", "Which is a red flag in low back pain?", ["Bladder or bowel dysfunction", "Pain relieved by rest", "Onset at age 35 after lifting", "Pain only on bending"], 0, "It suggests cauda equina syndrome."),
    Q("spondylolisthesis", "The commonest site of isthmic spondylolisthesis is:", ["L5-S1", "L3-4", "L4-5", "T12-L1"], 0, "Degenerative slips are commonest at L4-5."),
    Q("spondylolisthesis", "A Meyerding grade III slip is:", ["50 to 75 percent", "25 to 50 percent", "0 to 25 percent", "Over 100 percent"], 0, "Grade V is spondyloptosis (over 100 percent)."),
    Q("cervical-myelopathy", "Which sign suggests an upper motor neuron lesion of the cervical cord?", ["Hoffmann sign", "Positive Lasegue", "Tinel sign", "Phalen test"], 0, "The Hoffmann sign shows hyperreflexia with finger flexion on flicking the middle finger."),
    Q("cervical-myelopathy", "A lateral cervical canal diameter below about which value indicates stenosis?", ["13 mm", "20 mm", "25 mm", "30 mm"], 0, "Normal is about 17 mm or more."),
    Q("dequervain-trigger", "Finkelstein test is used to diagnose:", ["De Quervain tenosynovitis", "Carpal tunnel syndrome", "Trigger finger", "Cubital tunnel syndrome"], 0, "It stresses APL and EPB in the first dorsal compartment."),
    Q("dequervain-trigger", "Trigger finger is due to stenosis of the:", ["A1 pulley", "Carpal ligament", "Extensor retinaculum", "Guyon canal"], 0, "The A1 pulley at the metacarpal head is the site."),
    Q("dupuytren", "The spiral cord in Dupuytren disease displaces the neurovascular bundle:", ["Towards the midline and superficially", "Laterally and deeply", "Dorsally", "Not at all"], 0, "This puts the digital nerve at risk during fasciectomy."),
    Q("dupuytren", "Tubiana stage II corresponds to total passive extension deficit of:", ["45 to 90 degrees", "0 to 45 degrees", "90 to 135 degrees", "Over 135 degrees"], 0, "Stage I is up to 45 degrees."),
    Q("tendon-transfers", "In radial nerve palsy, wrist extension is restored by transferring:", ["Pronator teres to ECRB", "FCU to EPL", "Palmaris longus to ECRB", "EIP to FPL"], 0, "The standard set is PT to ECRB, FCU or FCR to EDC and PL to EPL."),
    Q("tendon-transfers", "Which is not a principle of tendon transfer?", ["Use a tendon with weak power", "Supple joints", "Straight line of pull", "Adequate soft tissue cover"], 0, "The donor must have adequate power."),
    Q("hand-infections", "Which is not a Kanavel sign?", ["Ulnar deviation of the finger", "Finger held in flexion", "Fusiform swelling", "Pain on passive extension"], 0, "The four signs are flexed posture, fusiform swelling, tenderness along the sheath and pain on passive extension."),
    Q("hand-infections", "A clenched-fist human bite most commonly carries:", ["Eikenella corrodens", "Pasteurella multocida", "Clostridium tetani", "Vibrio vulnificus"], 0, "Cat bites carry Pasteurella."),
    Q("necrotising-infections", "The LRINEC score is used to help diagnose:", ["Necrotising soft tissue infection", "Septic arthritis", "Osteomyelitis", "Compartment syndrome"], 0, "A score of 6 or more raises suspicion."),
    Q("necrotising-infections", "Gas gangrene is caused by:", ["Clostridium perfringens", "Staphylococcus aureus", "Group A streptococcus", "Pseudomonas"], 0, "Alpha toxin causes myonecrosis."),
    Q("polio", "Poliovirus affects the:", ["Anterior horn cells", "Dorsal root ganglia", "Posterior columns", "Myelin"], 0, "The result is a lower motor neuron paralysis with normal sensation."),
    Q("polio", "In post-polio deformities the correct order of treatment is:", ["Correct contractures, then transfer tendons, then brace", "Tendon transfer first", "Brace first", "Arthrodesis first"], 0, "A tight joint defeats a tendon transfer."),
    Q("leprosy", "Which nerve is most commonly involved in leprosy?", ["Ulnar nerve", "Radial nerve", "Axillary nerve", "Femoral nerve"], 0, "The ulnar nerve is most common, followed by median and common peroneal."),
    Q("leprosy", "Type 2 lepra reaction is:", ["Erythema nodosum leprosum", "Reversal reaction", "Lucio phenomenon only", "Relapse"], 0, "Type 1 is the reversal reaction."),
    Q("rickets-endemic", "Hypophosphataemic rickets typically shows:", ["Low phosphate with normal calcium and PTH", "Low calcium and high PTH", "High calcium and low ALP", "Low vitamin D with high phosphate"], 0, "Nutritional rickets shows raised PTH and low or normal calcium."),
    Q("rickets-endemic", "Skeletal fluorosis causes:", ["Osteosclerosis and ligament ossification", "Osteopenia only", "Fractures with low ALP", "Brown tumours"], 0, "It is endemic where water fluoride is high."),
    Q("tumour-staging-biopsy", "A biopsy incision for a suspected extremity sarcoma should be:", ["Longitudinal, in line with the planned definitive incision", "Transverse", "Through several compartments", "Done before imaging"], 0, "The tract must be excisable with the tumour."),
    Q("tumour-staging-biopsy", "In Enneking staging, IIB is:", ["High-grade, extracompartmental tumour", "Low-grade intracompartmental tumour", "Metastatic tumour", "Benign aggressive tumour"], 0, "Stage III is metastatic disease."),
    Q("osteosarcoma-ewing", "The translocation in Ewing sarcoma is:", ["t(11;22)", "t(9;22)", "t(X;18)", "t(15;17)"], 0, "It produces the EWS-FLI1 fusion."),
    Q("osteosarcoma-ewing", "A Codman triangle and sunburst pattern near the knee of a teenager suggests:", ["Osteosarcoma", "Osteochondroma", "Unicameral cyst", "Enchondroma"], 0, "These are periosteal reactions of aggressive tumours."),
    Q("giant-cell-tumour", "Denosumab acts by inhibiting:", ["RANKL", "TNF-alpha", "VEGF", "Interleukin 6"], 0, "RANKL drives the osteoclast-like giant cells."),
    Q("giant-cell-tumour", "Giant cell tumour typically arises in the:", ["Epiphysis of a skeletally mature bone", "Diaphysis of a child", "Metaphysis of an infant", "Vertebral body of an infant"], 0, "It is eccentric and lytic."),
    Q("cartilage-tumours", "Which feature in an adult osteochondroma suggests malignant change?", ["Cartilage cap over about 2 cm", "Pedunculated shape", "Pointing away from the joint", "Bone continuity"], 0, "Pain or growth after maturity also raises concern."),
    Q("cartilage-tumours", "Ollier disease is:", ["Multiple enchondromatosis", "Multiple exostoses", "Polyostotic fibrous dysplasia", "Paget disease"], 0, "Maffucci adds haemangiomas."),
    Q("hallux-valgus", "A normal hallux valgus angle is below about:", ["15 degrees", "30 degrees", "45 degrees", "5 degrees"], 0, "Above 15 degrees indicates hallux valgus."),
    Q("hallux-valgus", "A Lapidus procedure involves:", ["Fusion of the first tarsometatarsal joint", "Fusion of the first MTP joint", "Distal chevron osteotomy", "Excision arthroplasty"], 0, "It is useful for hypermobile first rays."),
    Q("amputations", "The recommended length of a below-knee stump is about:", ["12 to 15 cm below the joint line", "2 cm", "25 cm", "At the tibial tubercle"], 0, "Longer stumps have poorer soft tissue cover."),
    Q("amputations", "Phantom limb pain is treated with:", ["Mirror therapy and neuropathic agents", "Immediate re-amputation", "Opioids only for years", "No treatment is possible"], 0, "Desensitisation and neuropathic drugs help."),
    Q("orthoses-prosthetics", "The socket usually used for below-knee prostheses is:", ["Patellar-tendon-bearing", "Quadrilateral", "Ischial containment", "Bucket"], 0, "PTB sockets load the patellar tendon and condyles."),
    Q("orthoses-prosthetics", "A KAFO is mainly used for:", ["Quadriceps paralysis", "Foot drop only", "Scoliosis", "Cervical instability"], 0, "It locks the knee and supports the ankle."),
    Q("biostatistics", "A type II error is:", ["Failing to detect a real difference", "Finding a false difference", "A sampling error only", "A measurement bias"], 0, "Power is the probability of avoiding it."),
    Q("biostatistics", "Sensitivity is calculated as:", ["TP / (TP + FN)", "TN / (TN + FP)", "TP / (TP + FP)", "TN / (TN + FN)"], 0, "Specificity is TN / (TN + FP)."),
    Q("tribology-bearings", "Particle-induced osteolysis is mediated mainly by:", ["Macrophages", "Neutrophils", "Lymphocytes only", "Platelets"], 0, "Macrophages release TNF-alpha, IL-1 and IL-6 and drive osteoclasts."),
    Q("tribology-bearings", "A large femoral head compared with a small one has:", ["Greater stability but higher volumetric wear", "Lower stability", "Less wear", "No difference"], 0, "Charnley's 22 mm head minimised wear."),
    Q("bone-grafts", "Which is osteoinductive?", ["Bone morphogenetic protein", "Hydroxyapatite", "Allograft cortical strut", "Bone cement"], 0, "BMP induces stem cells to form bone."),
    Q("bone-grafts", "The gold standard bone graft is:", ["Autograft", "Allograft", "Xenograft", "Synthetic ceramic"], 0, "It is osteogenic, osteoinductive and osteoconductive."),
    Q("synovial-fluid", "A synovial WBC count above 50,000 per microlitre with mostly neutrophils suggests:", ["Septic arthritis", "Osteoarthritis", "Normal joint", "Haemarthrosis"], 0, "Always culture such a fluid."),
    Q("synovial-fluid", "Fat globules in a bloody knee aspirate suggest:", ["Intra-articular fracture", "Gout", "Rheumatoid arthritis", "Septic arthritis"], 0, "This is lipohaemarthrosis."),
    Q("anaesthesia-tourniquet", "A tourniquet should usually not stay inflated for more than about:", ["2 hours", "30 minutes", "4 hours", "6 hours"], 0, "Longer times risk nerve and muscle injury."),
    Q("anaesthesia-tourniquet", "Bone cement implantation syndrome is most associated with:", ["Cemented hemiarthroplasty in elderly patients", "Cast application", "Plating of the clavicle", "Arthroscopy"], 0, "It gives hypoxia and hypotension during cementing."),
    Q("wound-healing-flaps", "Which flap is used for cover of the proximal third of the tibia?", ["Gastrocnemius flap", "Soleus flap", "Free flap only", "Sural flap"], 0, "The soleus covers the middle third."),
    Q("wound-healing-flaps", "Collagen in the proliferative phase of healing is mainly:", ["Type III", "Type I", "Type II", "Type IV"], 0, "Type III is replaced by type I during remodelling."),
    Q("fluid-shock", "In ATLS, hypotension is usually first seen in which class of haemorrhage?", ["Class III", "Class I", "Class II", "Not seen"], 0, "Class III is 30 to 40 percent loss."),
    Q("fluid-shock", "Tranexamic acid in trauma should be given within:", ["3 hours of injury", "24 hours", "12 hours", "1 week"], 0, "Benefit falls with delay."),
    Q("ot-asepsis", "Which skin preparation is generally more effective?", ["Chlorhexidine in alcohol", "Povidone iodine aqueous", "Plain soap", "Saline"], 0, "Chlorhexidine-alcohol lowers surgical site infection rates."),
    Q("ot-asepsis", "The recommended way to remove hair before surgery is:", ["Clipping", "Shaving", "Plucking", "Not removing hair is wrong"], 0, "Shaving causes microabrasions that raise infection risk."),
    Q("soft-tissue-biology", "The vascular peripheral zone of the meniscus is called:", ["Red-red zone", "White-white zone", "Red-white zone", "Grey zone"], 0, "Only the peripheral third heals reliably."),
    Q("soft-tissue-biology", "Which ligament heals better?", ["MCL (extra-articular)", "ACL (intra-articular)", "PCL", "Both equally"], 0, "The synovial environment hampers ACL healing."),
    Q("approach-principles", "A true internervous plane lies between muscles that are supplied by:", ["Different nerves", "The same nerve", "The same artery", "The same fascial sheath"], 0, "Using it avoids denervating muscle."),
    Q("approach-principles", "Which is a good surgical-approach principle?", ["Preserve periosteum and the blood supply of bone", "Strip periosteum widely for exposure", "Raise split-thickness skin flaps", "Ignore cutaneous nerves"], 0, "Full-thickness flaps and preserved blood supply reduce wound and union problems."),
    Q("basic-procedures", "A proximal tibial traction pin is inserted from:", ["Lateral to medial", "Medial to lateral", "Anterior to posterior", "Posterior to anterior"], 0, "This keeps the pin away from the common peroneal nerve on exit."),
    Q("basic-procedures", "A distal femoral traction pin is inserted from:", ["Medial to lateral", "Lateral to medial", "Anterior to posterior", "Posterior to anterior"], 0, "This protects the femoral vessels at the adductor hiatus."),
    Q("implants-devices", "Bending stiffness of a solid nail increases with the radius to the power of:", ["Four", "One", "Two", "Three"], 0, "A small increase in diameter gives a large rise in stiffness."),
    Q("implants-devices", "Which change makes an external fixator stiffer?", ["Wider pin spacing and bars closer to the bone", "Thinner pins", "Bars far from the bone", "Fewer pins"], 0, "Larger pins, more pins and a closer bar all increase stiffness."),
    Q("osteoporotic-fractures", "The risk of a second fragility fracture is highest:", ["In the first two years after the first fracture", "After 10 years", "Only in men", "Only after hip fractures"], 0, "Early treatment of the osteoporosis matters."),
    Q("osteoporotic-fractures", "Which is an anabolic agent for severe osteoporosis?", ["Teriparatide", "Alendronate", "Denosumab", "Calcitonin"], 0, "Teriparatide stimulates bone formation."),
    Q("gunshot-blast", "Kinetic energy of a missile is proportional to:", ["Mass times velocity squared", "Mass only", "Velocity only", "Calibre only"], 0, "Energy equals half mass times velocity squared."),
    Q("gunshot-blast", "In mass casualty triage, a patient who needs immediate life-saving treatment is:", ["Red", "Yellow", "Green", "Black"], 0, "Yellow is delayed, green minor and black expectant."),
    Q("chronic-dislocations", "Why is forceful closed reduction avoided in a neglected shoulder dislocation?", ["Risk of fracture and neurovascular injury", "It is always successful", "It causes infection", "It needs no anaesthesia"], 0, "Soft tissues and bone are adherent and fragile after weeks."),
    Q("chronic-dislocations", "A neglected posterior elbow dislocation is treated by:", ["Open reduction with triceps lengthening", "Plaster alone", "Forceful manipulation", "Amputation"], 0, "Stiffness and ossification are common afterwards."),
    Q("obstetric-palsy", "Erb palsy involves the roots:", ["C5 and C6", "C7 and C8", "C8 and T1", "T1 and T2"], 0, "Klumpke palsy involves C8 and T1."),
    Q("obstetric-palsy", "Which finding suggests a root avulsion and poor prognosis?", ["Horner syndrome", "Good biceps recovery", "Waiter's tip posture", "Moro reflex"], 0, "Sympathetic fibres leave at T1, so Horner syndrome signals proximal injury."),
    Q("connective-tissue", "In Marfan syndrome the lens dislocates:", ["Upwards", "Downwards", "Forwards", "Never"], 0, "Homocystinuria gives downward dislocation."),
    Q("connective-tissue", "Osteogenesis imperfecta is a defect of:", ["Type I collagen", "Type II collagen", "Fibrillin", "Elastin"], 0, "Marfan syndrome is a fibrillin defect."),
    Q("congenital-hand", "Radial club hand should prompt screening for:", ["Fanconi anaemia and cardiac and renal anomalies", "Diabetes", "Hypothyroidism", "Vitamin C deficiency"], 0, "Associated syndromes include TAR, Holt-Oram and VACTERL."),
    Q("congenital-hand", "Syndactyly release is usually done at about:", ["12 to 18 months", "Birth", "5 years", "12 years"], 0, "Border digits may be released earlier."),
    Q("cartilage-ocd", "Outerbridge grade IV is:", ["Exposed subchondral bone", "Softening", "Superficial fissuring", "Deep fissuring without exposed bone"], 0, "Grade I is softening and swelling."),
    Q("cartilage-ocd", "Osteochondritis dissecans of the knee is most often found at the:", ["Lateral aspect of the medial femoral condyle", "Lateral femoral condyle", "Patella", "Tibial plateau"], 0, "This is the classic site."),
    Q("sports-rehab", "A common limb symmetry target before return to sport after ACL reconstruction is about:", ["90 percent", "50 percent", "70 percent", "110 percent"], 0, "It applies to strength and hop tests."),
    Q("sports-rehab", "When is the ACL graft most vulnerable?", ["In the first months during remodelling", "After 2 years", "Immediately after anaesthesia", "Never"], 0, "Ligamentisation weakens the graft early."),
    Q("kyphosis-congenital", "Scheuermann kyphosis requires wedging of at least how many consecutive vertebrae?", ["Three", "One", "Two", "Five"], 0, "Each should be wedged 5 degrees or more (Sorensen)."),
    Q("kyphosis-congenital", "Which congenital scoliosis pattern progresses fastest?", ["Unilateral unsegmented bar with contralateral hemivertebra", "Block vertebra", "Wedge vertebra", "Butterfly vertebra"], 0, "It has growth on one side only."),
    Q("paraplegia-care", "Autonomic dysreflexia occurs in spinal cord injury above about:", ["T6", "L1", "S2", "C1 only"], 0, "Look for severe hypertension and a trigger below the lesion."),
    Q("paraplegia-care", "First step in managing autonomic dysreflexia is to:", ["Sit the patient up and look for the trigger", "Give a sedative", "Lie flat", "Start dialysis"], 0, "Check the catheter, bowel and skin first."),
    Q("craniovertebral", "The Chamberlain line runs from the:", ["Hard palate to the opisthion", "Hard palate to the occiput base", "Nasion to the basion", "Odontoid to the clivus"], 0, "The odontoid tip normally lies below it."),
    Q("craniovertebral", "An atlanto-dens interval above which value suggests instability in adults?", ["3 mm", "1 mm", "8 mm", "12 mm"], 0, "In children the limit is about 5 mm."),
    Q("microsurgery", "In replantation the first step after debridement is:", ["Bone shortening and fixation", "Vein repair", "Skin closure", "Nerve repair"], 0, "Then tendons, artery, nerve, vein and skin."),
    Q("microsurgery", "Venous congestion of a replanted digit can be managed with:", ["Leech therapy", "Tight dressing", "Cold packs", "Cigarette smoking"], 0, "Leeches provide venous drainage."),
    Q("volkmann", "Which muscles are affected first in Volkmann contracture?", ["Deep flexors (FDP and FPL)", "Extensor carpi radialis", "Brachioradialis", "Pronator teres only"], 0, "They lie deepest and are most ischaemic."),
    Q("volkmann", "The best way to prevent Volkmann contracture is:", ["Early fasciotomy for compartment syndrome", "Tight cast", "Late splinting", "Observation"], 0, "Do not wait for established contracture."),
    Q("rheumatoid-hand-thumb", "A swan-neck deformity has:", ["PIP hyperextension and DIP flexion", "PIP flexion and DIP hyperextension", "MCP hyperextension only", "DIP flexion only"], 0, "Boutonniere is the reverse pattern."),
    Q("rheumatoid-hand-thumb", "Eaton stages classify:", ["Thumb carpometacarpal osteoarthritis", "Scaphoid fractures", "Dupuytren disease", "Flexor tendon injury"], 0, "The grind test is positive at the CMC joint."),
    Q("foot-minor", "Which local anaesthetic is used for a digital block?", ["Plain, without adrenaline", "Adrenaline-containing", "Topical only", "No anaesthetic"], 0, "Adrenaline risks digital ischaemia."),
    Q("foot-minor", "Zadek procedure is:", ["Total nail and matrix excision", "Wedge resection only", "Nail avulsion without matricectomy", "Toe amputation"], 0, "Wedge resection is partial."),
    Q("uncommon-infections", "The triad of mycetoma is:", ["Swelling, sinuses and grains", "Fever, rash and arthritis", "Pain, pallor and pulselessness", "Cough, weight loss and night sweats"], 0, "It is the Madura foot."),
    Q("uncommon-infections", "Salmonella osteomyelitis is classically associated with:", ["Sickle cell disease", "Diabetes", "Rheumatoid arthritis", "HIV only"], 0, "Staphylococcus aureus is still the commonest organism overall."),
    Q("tumour-radiology", "Onion-skin periosteal reaction is typical of:", ["Ewing sarcoma", "Osteoid osteoma", "Enchondroma", "Giant cell tumour"], 0, "It also occurs in osteomyelitis."),
    Q("tumour-radiology", "An epiphyseal lytic lesion in a skeletally mature adult is most likely:", ["Giant cell tumour", "Ewing sarcoma", "Osteosarcoma", "Adamantinoma"], 0, "Ewing sarcoma is diaphyseal."),
    Q("limb-salvage", "In the Van Nes rotationplasty the:", ["Ankle functions as the knee joint", "Knee is fused", "Hip is replaced", "Foot is removed"], 0, "The foot is turned 180 degrees and fitted in a prosthesis."),
    Q("limb-salvage", "A key condition for limb salvage is:", ["Wide margins with a preserved neurovascular bundle", "Large tumour size", "Poor chemotherapy response", "Skin involvement"], 0, "Otherwise amputation is considered."),
    Q("disability-evaluation", "Benchmark disability under the RPwD Act 2016 means at least:", ["40 percent", "10 percent", "25 percent", "75 percent"], 0, "Check the current rules for details."),
    Q("disability-evaluation", "The unique identification card for persons with disability in India is the:", ["UDID", "PAN", "Voter ID", "Ration card"], 0, "UDID links the disability certificate."),
    Q("ethics-medicolegal", "The elements of negligence are:", ["Duty, breach, damage and causation", "Consent, fee and record", "Intention, motive and plan", "Injury only"], 0, "All must be shown."),
    Q("ethics-medicolegal", "Consent for one procedure:", ["Does not automatically cover a different procedure", "Covers any procedure", "Is not needed in surgery", "Can be given by the surgeon"], 0, "Consent must be specific and informed."),
    Q("outcome-scores", "The maximum Constant-Murley shoulder score is:", ["100", "48", "60", "150"], 0, "Pain 15, activities 20, motion 40 and power 25."),
    Q("outcome-scores", "An ISS above which value defines major trauma?", ["15", "5", "40", "75"], 0, "ISS is the sum of squares of the three worst body regions."),
    Q("spotters", "A Gigli saw is used for:", ["Cutting bone with a wire", "Holding a fracture", "Suturing tendon", "Measuring leg length"], 0, "It is a flexible wire saw."),
    Q("spotters", "An Austin Moore prosthesis is:", ["An uncemented hemiarthroplasty stem", "A cemented total hip", "A knee prosthesis", "An intramedullary nail"], 0, "The Thompson prosthesis is cemented."),
    Q("exam-strategy", "In the NBEMS curriculum text, each theory short note carries:", ["10 marks", "2 marks", "50 marks", "1 mark"], 0, "Always check the current paper pattern."),
    Q("exam-strategy", "A sensible structure for a short note answer is:", ["Definition, classification, features, investigation, treatment, complications", "Treatment only", "A single paragraph with no headings", "Only a diagram"], 0, "Structure helps examiners award marks.")
  ]
  // Rows added after the first 70 are written with the right answer first. Rotate the options so the answer position varies.
  const FIRST_ROTATED = 70
  const questions = rows.map((x, i) => {
    if (i < FIRST_ROTATED) return { id: `n${i + 1}`, ...x }
    const n = x.options.length, k = i % n
    return { id: `n${i + 1}`, ...x, options: x.options.map((_, j) => x.options[(j + k) % n]), answer: (x.answer - k + n) % n }
  })

  const api = { topics, questions }
  if (typeof module !== 'undefined') module.exports = api
  else window.Notes = api
})()
