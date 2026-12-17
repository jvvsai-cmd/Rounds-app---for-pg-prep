// Paper III notes: paediatric conditions. Original summaries of standard textbook facts, written for short
// essays. Not yet checked by a specialist. Rows: [topic id, points, high yield, viva, ...MCQs].
;(function () {
  const rows = [
    ['flatfoot-coalition', [
      'Flexible flatfoot: the arch returns on toe standing (Jack test). It needs no treatment if painless; insoles or calf stretching for symptoms; lateral column lengthening if it fails.',
      'Tarsal coalition: calcaneonavicular (8 to 12 years) or talocalcaneal (12 to 16). Painful rigid flatfoot with peroneal spasm. Oblique X-ray (anteater nose), C sign, CT. Treat with cast, then excision, or fusion if large or arthritic.',
      'Congenital vertical talus: rigid rocker-bottom foot with dorsal dislocation of the navicular; a forced plantar flexion lateral view shows the talus does not line up. Treat with serial casting (Dobbs method) and limited surgery.',
      'Metatarsus adductus: forefoot turned in with a normal hindfoot; most resolve, stretching or casting for rigid ones, osteotomy late.'
    ], 'Peroneal spastic flatfoot means look for a coalition.',
    ['How do you tell vertical talus from calcaneovalgus foot?', 'What is the C sign?']],

    ['congenital-limb', [
      'Frantz and O\'Rahilly and the ISPO systems describe deficiencies as transverse or longitudinal.',
      'Congenital radioulnar synostosis: failure of separation, proximal, often bilateral; the forearm is fixed in pronation. Surgery (derotation osteotomy) only for disabling position; excision of the synostosis usually recurs.',
      'Fibular hemimelia and proximal femoral deficiency cause shortening and deformity: compare lengthening with amputation and prosthesis.',
      'Always look for other anomalies (heart, kidney, spine, blood).'
    ], 'In radioulnar synostosis, function decides treatment, not the X-ray.',
    ['Why is excision of a radioulnar synostosis usually unsuccessful?', 'What associations do you screen for?']],

    ['rotational-profile', [
      'In-toeing has three levels: metatarsus adductus (infant), internal tibial torsion (toddler) and increased femoral anteversion (child of 3 to 8 years).',
      'Staheli profile: foot progression angle, hip internal and external rotation in prone, thigh-foot angle and the heel bisector.',
      'Excess femoral anteversion: the child W-sits, patellae point inward, internal rotation far exceeds external.',
      'Almost all correct by 8 to 10 years. Derotation osteotomy is for severe persistent deformity with functional problems in an older child. Braces and shoes do not change torsion.'
    ], 'State the age and level: foot, tibia, femur.',
    ['How do you measure the thigh-foot angle?', 'When would you operate for femoral anteversion?']],

    ['nf-cpt', [
      'NF1 skeletal features: scoliosis (often short sharp dystrophic curve), congenital pseudarthrosis of the tibia, rib pencilling, vertebral scalloping and limb overgrowth. Skin: cafe-au-lait spots, axillary freckling and neurofibromas.',
      'Congenital pseudarthrosis of tibia: anterolateral bowing in an infant. Classifications: Boyd and Crawford.',
      'Before fracture: protect with a brace; do not do a corrective osteotomy.',
      'After fracture: excise the hamartomatous periosteum and pseudarthrosis, intramedullary rod, bone graft, and add an Ilizarov frame or vascularised fibula; BMP in some. Union is difficult, refracture and shortening are common, and amputation is an option after repeated failure.'
    ], 'Anterolateral bowing is the dangerous one; posteromedial bowing is usually benign.',
    ['What are the diagnostic features of NF1?', 'Why is refracture common after union?']],

    ['coxa-vara-cfd', [
      'Coxa vara: neck-shaft angle below about 120 degrees. Causes: developmental (cervical), congenital with femoral deficiency, and acquired (SCFE, Perthes, fracture, rickets, fibrous dysplasia, infection). Adolescent coxa vara is the old name for slipped capital femoral epiphysis.',
      'Developmental coxa vara: painless waddling limp, high trochanter, limited abduction and internal rotation; X-ray shows a vertical physis and the Fairbank triangle.',
      'Hilgenreiner-epiphyseal angle: under 45 degrees corrects itself, 45 to 60 observe, over 60 needs valgus osteotomy.',
      'Congenital femoral deficiency (Aitken A to D) is managed by lengthening or prosthetic options according to length and hip stability.'
    ], 'Quote the three Hilgenreiner-epiphyseal angle groups.',
    ['What is Fairbank triangle?', 'Which osteotomy corrects coxa vara?']],

    ['torticollis-sprengel', [
      'Congenital muscular torticollis: sternocleidomastoid fibrosis; head tilts to the tight side and chin turns away. Stretching works in most infants; release after about 1 year if persistent. Look for hip dysplasia and cervical anomalies.',
      'Sprengel shoulder: failure of scapular descent, small high scapula, limited abduction; omovertebral bone in about a third. Cavendish grades.',
      'Surgery for Sprengel at about 3 to 8 years: Woodward (moves muscle origins on the spine) or Green (detaches from the scapula), often with clavicle osteotomy to protect the plexus.',
      'Klippel-Feil: fused cervical vertebrae, short neck, low hairline, limited movement; screen kidneys, heart and hearing.'
    ], 'Woodward versus Green: where the muscles are detached.',
    ['Why can the brachial plexus be injured in Sprengel surgery?', 'What is the triad of Klippel-Feil?']],

    ['skeletal-dysplasia', [
      'Achondroplasia: FGFR3 gain of function; rhizomelic short stature, frontal bossing, trident hand, narrowing interpedicular distance, champagne glass pelvis. Watch foramen magnum and lumbar stenosis, and genu varum.',
      'Osteogenesis imperfecta: type I collagen defect; fractures, blue sclera, dentinogenesis, deafness. Sillence types. Bisphosphonates, physiotherapy and telescoping rods (Sofield multiple osteotomy).',
      'Multiple epiphyseal dysplasia: small irregular epiphyses, early arthritis; double layer patella.',
      'Others to name: spondyloepiphyseal dysplasia, osteopetrosis and melorheostosis.'
    ], 'Classify by the part affected: epiphysis, physis, metaphysis or diaphysis.',
    ['Why is the trident hand seen?', 'What is the Sofield-Millar procedure?']],

    ['neuromuscular-sb', [
      'Spina bifida: function depends on the neurological level. L3 (quadriceps) is the key level for community walking with braces. Watch hydrocephalus, tethered cord, latex allergy and pressure sores.',
      'Arthrogryposis multiplex congenita: non-progressive contractures present at birth; featureless cylindrical limbs with normal sensation and intelligence. Stretch and splint early, then soft tissue releases and osteotomies; rigid clubfoot and hip dislocation are common.',
      'Duchenne muscular dystrophy: X-linked, Gower sign, calf pseudohypertrophy; steroids, keeping the child walking, scoliosis surgery.',
      'Aim of orthopaedic treatment: independence and sitting or standing, not normal X-rays.'
    ], 'In arthrogryposis, one elbow flexed for feeding and one extended for hygiene.',
    ['What determines walking ability in spina bifida?', 'What is the approach to bilateral dislocated hips in arthrogryposis?']],

    ['osteochondroses', [
      'Traction apophysitis: Osgood-Schlatter (tibial tubercle) and Sever (calcaneal apophysis). Self-limiting: activity change, stretching, heel raise. Excise a painful ossicle after maturity.',
      'Crushing osteochondroses: Kohler (navicular, 4 to 7 years, resolves), Freiberg (second metatarsal head, adolescent girls), Perthes (femoral head), Panner (capitellum).',
      'Splitting: osteochondritis dissecans, commonest on the lateral part of the medial femoral condyle.',
      'Spine: Scheuermann disease.'
    ], 'Group them: crushing, splitting and pulling.',
    ['Which osteochondrosis needs no treatment at all?', 'Where is osteochondritis dissecans commonest in the knee?']],

    ['contractures', [
      'Quadriceps contracture: after repeated intramuscular injections into the thigh in infancy, or congenital. Progressive loss of knee flexion, sometimes recurvatum or patellar dislocation. Treat with physiotherapy early, then proximal (Sasaki) release or quadricepsplasty (Thompson or Judet).',
      'Iliotibial band contracture, classically after polio: hip flexion, abduction and external rotation; knee flexion, genu valgum and external tibial torsion; pelvic obliquity, scoliosis, shortening and foot equinovarus.',
      'Treatment of the band: Ober-Yount release (hip and distal band), with osteotomy for fixed bony deformity.',
      'Gluteal contracture: abducted externally rotated hips on squatting (frog-leg), from injections; release.'
    ], 'List the deformities from hip down to foot for the iliotibial band.',
    ['What is Ober test?', 'What is the main complication of Thompson quadricepsplasty?'],
    ['Which deformity is typical of iliotibial band contracture at the hip?', 'Flexion, abduction and external rotation', 'Extension and adduction', 'Flexion, adduction and internal rotation', 'Pure extension', 'The band lies lateral and anterior to the hip.'],
    ['Acquired quadriceps contracture in children is classically due to:', 'Repeated intramuscular injections into the thigh', 'Vitamin D deficiency', 'Clubfoot casting', 'A greenstick fracture of the tibia', 'Injection fibrosis usually involves vastus intermedius.'],
    ['Lag of active extension is a known complication of:', 'Quadricepsplasty', 'Achilles lengthening', 'Carpal tunnel release', 'Adductor tenotomy', 'Lengthening the quadriceps can weaken terminal extension.'],
    ['The Ober test detects tightness of the:', 'Iliotibial band', 'Iliopsoas', 'Hamstrings', 'Achilles tendon', 'The abducted hip fails to drop when the band is tight.']]
  ]
  if (typeof module !== 'undefined') module.exports = rows
  else window.ColdNotes2 = rows
})()
