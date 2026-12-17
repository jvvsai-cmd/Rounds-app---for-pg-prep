// Psychiatry syllabus index. Source: NMC competency based guidelines for MD Psychiatry (2022 revision).
// Topics follow the NMC course contents, which keeps some older diagnostic names; check current DSM-5-TR and ICD-11 terms.
// The grouping, suggested years and paper placing are our own plan. A topic is "Title | point; point".
;(function () {
  const rows = [
    ['psy-basic', 'Basic sciences of the brain', 1, 'Neuroscience behind psychiatry.', [
      'Neurophysiology and neurochemistry | Neurotransmitters; Receptors; Signalling',
      'Functional and behavioural neuroanatomy | Frontal, temporal and limbic systems; Basal ganglia',
      'Psychiatric genetics | Heritability; Linkage and association; Genetic counselling',
      'Psychoneuroendocrinology and immunology | Stress axis; Thyroid and sex hormones; Immune links',
      'Electrophysiology, cognitive neuroscience and imaging | EEG and evoked potentials; Structural and functional imaging',
      'Memory, sleep and circadian rhythm | Memory systems; Sleep stages; Circadian regulation',
      'Neuropsychopharmacology principles | Pharmacokinetics; Receptor actions; Interactions'
    ]],
    ['psy-psychology', 'Psychology and behavioural sciences', 1, 'Theory of mind, behaviour and culture.', [
      'Learning theories | Classical and operant conditioning; Social learning; Cognitive models',
      'Theories of personality | Psychoanalytic; Trait; Humanistic and other models',
      'Psychodynamics | Defence mechanisms; Development; Transference',
      'Clinical psychology and psychometry | Intelligence and personality tests; Psychodiagnostics',
      'Transcultural psychiatry and culture bound syndromes | Culture and expression of illness; Culture bound syndromes',
      'Sociology and anthropology for psychiatry | Family; Stigma; Social determinants'
    ]],
    ['psy-assess', 'Assessment, classification and research', 1, 'How to examine, classify and study.', [
      'History, mental status examination and descriptive psychopathology | Interview; Mental status examination; Phenomenology',
      'Neurological examination and investigations | Neurological examination; Relevant tests',
      'Classification in psychiatry | ICD-11; DSM-5-TR; Controversies',
      'Rating scales | Common scales; Reliability and validity',
      'Research methodology, statistics and epidemiology | Study designs; Statistics; Psychiatric epidemiology',
      'History of psychiatry and concepts of mind | History; Mind and brain; Placebo effect; Sex and gender issues'
    ]],
    ['psy-organic', 'Organic psychiatry and neurology', 2, 'Psychiatric presentations of brain and body disease.', [
      'Delirium | Causes; Assessment; Management',
      'Head injury, epilepsy, stroke and headache | Psychiatric effects; Assessment',
      'HIV, infections and medical causes of psychiatric illness | HIV related disorders; Other infections; Endocrine and metabolic causes',
      'Movement disorders including drug induced | Parkinsonism; Dystonia; Akathisia; Tardive dyskinesia; Neuroleptic malignant syndrome',
      'Age related cognitive decline and dementia assessment | Types of dementia; Cognitive testing'
    ]],
    ['psy-disorders', 'Clinical psychiatry: disorders', 2, 'The main adult disorders.', [
      'Schizophrenia and other psychoses | Schizophrenia; Schizoaffective and delusional disorder; Brief and shared psychoses',
      'Depressive disorders | Diagnosis; Treatment resistance',
      'Bipolar and related disorders | Mania; Bipolar depression; Maintenance',
      'Anxiety disorders | Panic; Phobias; Generalised anxiety',
      'Obsessive compulsive and related disorders | OCD; Body dysmorphic disorder; Hair pulling',
      'Stress related disorders | Post traumatic stress; Acute stress; Adjustment; Bereavement',
      'Somatic symptom, factitious disorders and malingering | Somatoform presentations; Pain; Factitious disorder; Malingering',
      'Dissociative disorders | Amnesia; Identity disorder; Depersonalisation; Conversion',
      'Personality disorders | Clusters; Borderline and antisocial; Management',
      'Sexual disorders and gender identity | Sexual dysfunctions; Paraphilias; Gender dysphoria; Concerns of LGBTQIA+ people',
      'Eating disorders | Anorexia; Bulimia; Binge eating',
      'Sleep disorders | Insomnia; Hypersomnia; Parasomnias; Circadian disorders',
      'Impulse control disorders and gambling | Explosive disorder; Kleptomania; Pyromania; Gambling',
      'Catatonia | Signs; Causes; Lorazepam and ECT'
    ]],
    ['psy-substance', 'Substance use and addiction', 2, 'Alcohol, drugs and behavioural addiction.', [
      'Alcohol use disorders | Withdrawal; Complications; Relapse prevention',
      'Opioid use disorders | Withdrawal; Agonist and antagonist treatment',
      'Cannabis, stimulants and hallucinogens | Cannabis; Cocaine and amphetamines; Hallucinogens; Inhalants',
      'Tobacco, sedatives and other substances | Nicotine; Sedative hypnotics; Caffeine',
      'Behavioural addictions and gaming | Internet and gaming disorder; Assessment',
      'Dual diagnosis | Substance use with mental illness; Integrated care'
    ]],
    ['psy-treatment', 'Treatments and emergencies', 2, 'Drugs, therapies, brain stimulation and crisis care.', [
      'Antipsychotics | Classes; Side effects; Monitoring',
      'Antidepressants and mood stabilisers | Classes; Lithium; Antiepileptics',
      'Anxiolytics, hypnotics and other drugs | Benzodiazepines; Stimulants; Cognitive enhancers',
      'Psychotherapies | Cognitive behavioural; Psychodynamic; Family and group; Supportive',
      'ECT and other brain stimulation | ECT; rTMS; tDCS; DBS; Psychosurgery',
      'Psychiatric emergencies and suicide | Suicide risk; Agitation; Medicolegal aspects',
      'Prescribing in special groups | Pregnancy; Children; Elderly; Liver and kidney disease'
    ]],
    ['psy-child', 'Child and adolescent psychiatry', 3, 'Disorders that begin early in life.', [
      'Development and assessment of children | Milestones; Interviewing children and families',
      'Autism and communication, learning and motor disorders | Autism spectrum; Learning, speech and coordination disorders',
      'Attention deficit and disruptive behaviour | ADHD; Oppositional defiant disorder; Conduct disorder',
      'Emotional, tic and elimination disorders of childhood | Separation anxiety; Selective mutism; Tics; Enuresis and encopresis; Pica',
      'Intellectual disability | Causes; Assessment; Support',
      'Abuse and neglect | Child and adult abuse; Protection and reporting'
    ]],
    ['psy-special', 'Other psychiatric specialties', 3, 'Older people, liaison, women, community and rehabilitation.', [
      'Geriatric psychiatry | Dementia care; Late life depression; Long term care',
      'Consultation liaison and psychosomatic medicine | Psychiatry in medical and surgical wards',
      'Perinatal and women mental health | Perinatal disorders; Premenstrual dysphoric disorder; Drugs in pregnancy and lactation',
      'Community psychiatry and national programmes | Service models; National and district mental health programmes',
      'Psychiatric rehabilitation | Disability; Skills; Supported living and work',
      'Disaster and emergency mental health | Psychological first aid; Planning',
      'Suicide prevention as public health | Epidemiology; Means restriction; National strategy',
      'Recent advances in psychiatry | New treatments; Where to follow evidence'
    ]],
    ['psy-law', 'Forensic psychiatry and ethics', 3, 'Law, ethics and rights.', [
      'Mental Healthcare Act | Admission; Rights; Advance directives',
      'Other laws: disability, narcotics and courts | Rights of Persons with Disabilities Act; NDPS Act; Criminal responsibility and testimony',
      'Ethics in psychiatry | Consent; Confidentiality; Boundaries'
    ]],
    ['psy-practical', 'Clinical and practical examination', 3, 'Case presentation and viva for the practical examination.', [
      'Long case presentation and formulation | History; Formulation; Management plan',
      'Short case and focused interview | Targeted questions; Time management',
      'Cognitive and higher mental function examination | Frontal, parietal and memory tests',
      'Family interview and counselling stations | Psychoeducation; Breaking news',
      'Instruments, tests and viva spotters | Psychological tests; ECT and drug stations'
    ]]
  ]
  if (typeof module !== 'undefined') module.exports = rows
  else window.SyllabusPsychiatry = rows
})()
