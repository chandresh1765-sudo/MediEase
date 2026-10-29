import { SymptomAssessmentInput, AssessmentResult, Doctor } from '../types';

export const COMMON_SYMPTOMS_CATALOG = [
  { id: 'fever', label: 'Fever / High Body Temperature', category: 'General' },
  { id: 'cough', label: 'Cough (Dry or Productive)', category: 'Respiratory' },
  { id: 'fatigue', label: 'Fatigue / Extreme Weakness', category: 'General' },
  { id: 'shortness_of_breath', label: 'Difficulty Breathing / Shortness of Breath', category: 'Respiratory' },
  { id: 'headache', label: 'Headache', category: 'Neurological' },
  { id: 'sore_throat', label: 'Sore Throat / Difficulty Swallowing', category: 'ENT' },
  { id: 'chest_pain', label: 'Chest Discomfort or Pressure', category: 'Cardiovascular' },
  { id: 'abdominal_pain', label: 'Abdominal / Stomach Pain', category: 'Digestive' },
  { id: 'nausea_vomiting', label: 'Nausea or Vomiting', category: 'Digestive' },
  { id: 'diarrhea', label: 'Loose Stools / Diarrhea', category: 'Digestive' },
  { id: 'body_ache', label: 'Body Ache / Joint Pain', category: 'Musculoskeletal' },
  { id: 'chills', label: 'Chills and Rigors', category: 'General' },
  { id: 'dizziness', label: 'Dizziness or Lightheadedness', category: 'Neurological' },
  { id: 'rash', label: 'Skin Rash or Itching', category: 'Dermatology' },
  { id: 'loss_of_appetite', label: 'Loss of Appetite', category: 'General' },
  { id: 'wheezing', label: 'Wheezing / Chest Tightness', category: 'Respiratory' },
  { id: 'pregnancy_cramps', label: 'Abdominal Cramping during Pregnancy', category: 'Maternal' },
  { id: 'infant_feeding_refusal', label: 'Infant Poor Feeding / Lethargy', category: 'Pediatric' }
];

export const RED_FLAG_WARNING_SIGNS = [
  { id: 'severe_chest_pain', text: 'Severe radiating chest pain or crushing sensation in chest' },
  { id: 'severe_breathlessness', text: 'Struggling to breathe or bluish lips / fingernails (Low SpO2)' },
  { id: 'altered_consciousness', text: 'Confusion, fainting, sudden loss of consciousness or speech difficulty' },
  { id: 'high_fever_stiff_neck', text: 'High fever (>103°F) accompanied by stiff neck or seizures' },
  { id: 'uncontrolled_bleeding', text: 'Severe bleeding or pregnancy-related vaginal bleeding' },
  { id: 'severe_dehydration', text: 'Inability to keep liquids down, sunken eyes, absence of urination > 8 hours' }
];

export const PRE_EXISTING_CONDITIONS = [
  'Hypertension (High BP)',
  'Type 2 Diabetes Mellitus',
  'Asthma / Chronic Bronchitis',
  'Ischemic Heart Disease',
  'Pregnancy (Antenatal)',
  'Chronic Kidney Disease',
  'None / No Known Conditions'
];

export function runAIAssessment(input: SymptomAssessmentInput, availableDoctors: Doctor[]): AssessmentResult {
  const { age, duration, severity, selectedSymptoms, warningSigns, additionalNotes, preExistingConditions } = input;

  // 1. Emergency Detection: If critical warning signs are selected or severity is critical
  const hasCriticalWarning = warningSigns.length > 0;
  const isCriticalSeverity = severity === 'critical';

  const symptomsLower = selectedSymptoms.map(s => s.toLowerCase()).join(' ') + ' ' + additionalNotes.toLowerCase();

  if (hasCriticalWarning || isCriticalSeverity) {
    // Immediate Emergency Triage
    return {
      riskLevel: 'Emergency',
      riskScore: 92,
      summary: `Immediate emergency medical attention required. You or the patient have reported concerning red-flag symptoms: ${warningSigns.join(', ') || 'Critical severity reported'}.`,
      possibleConditions: [
        {
          condition: 'Acute Cardiopulmonary or Neurological Emergency',
          likelihood: 'High',
          description: 'Symptoms indicate potential acute distress requiring rapid clinical evaluation and monitoring in an equipped emergency triage centre.'
        },
        {
          condition: 'Severe Sepsis or Complicated Infection',
          likelihood: 'Medium',
          description: 'High-grade systemic reaction requiring urgent blood work, vital stabilization, and intravenous access.'
        }
      ],
      recommendedSpecialist: 'Emergency Medicine / Critical Care Specialist or Nearest Hospital Emergency Room',
      suggestedAction: 'Do not wait for an outpatient appointment. Call 108 immediately or proceed directly to the nearest 24x7 trauma hospital.',
      immediateGuidance: [
        'Call 108 (State Ambulance Helpline) immediately.',
        'Keep patient calm, seated or in recovery position; do not leave unattended.',
        'Do NOT administer solid foods or oral medications without medical dispatch advice.',
        'Carry all current prescription papers and medical records with you to the emergency department.'
      ],
      urgentWarning: 'EMERGENCY RED FLAG DETECTED: Raahsaathi has prioritized emergency triage protocols. Please reach an emergency facility immediately.',
      questionsForDoctor: [
        'What immediate stabilization tests (ECG, Arterial Blood Gas, Troponin, CBC) are indicated?',
        'Does the patient require emergency intravenous fluid resuscitation or oxygen therapy?'
      ],
      matchedDoctors: availableDoctors.filter(d => d.specialty.includes('Cardiology') || d.specialty.includes('Internal Medicine')),
      isSimulatedAI: true
    };
  }

  // 2. Urgent / High Risk Evaluation (e.g. maternal concerns, high fever with breathlessness, infant fever)
  const isMaternal = preExistingConditions.includes('Pregnancy (Antenatal)') || symptomsLower.includes('pregnancy') || symptomsLower.includes('cramp');
  const isPediatric = age <= 12 || symptomsLower.includes('infant') || symptomsLower.includes('child');
  const hasChestSymptoms = symptomsLower.includes('chest') || symptomsLower.includes('shortness_of_breath') || symptomsLower.includes('wheez');
  const hasHighFeverProlonged = (duration === '4_to_7_days' || duration === '1_to_2_weeks' || duration === 'more_than_2_weeks') && symptomsLower.includes('fever');

  if (isMaternal) {
    const obgynDocs = availableDoctors.filter(d => d.specialty.includes('Gynecology') || d.specialty.includes('Maternal'));
    return {
      riskLevel: 'Urgent',
      riskScore: 74,
      summary: `Antenatal health concern reported for a ${age}-year-old expectant mother. Symptoms include: ${selectedSymptoms.join(', ')}. Maternal symptoms warrant prioritized in-person obstetric assessment.`,
      possibleConditions: [
        {
          condition: 'Pregnancy-Related Symptom / Gestational Evaluation',
          likelihood: 'High',
          description: 'Requires clinical fetal Doppler monitoring, maternal blood pressure check, and urine protein assessment to rule out complications like preeclampsia or gestational tract infection.'
        },
        {
          condition: 'Viral Syndrome in Pregnancy',
          likelihood: 'Medium',
          description: 'Infections during pregnancy need monitored medical management to prevent dehydration or maternal fever spikes.'
        }
      ],
      recommendedSpecialist: 'Obstetrician & Gynecologist (Maternal Specialist)',
      suggestedAction: 'Schedule an expedited in-person consultation with an Obstetrician today or visit your designated CHC/Maternity hospital.',
      immediateGuidance: [
        'Rest in left-lateral position to optimize uteroplacental blood flow.',
        'Hydrate with clean boiled water or coconut water.',
        'Check blood pressure and monitor fetal movements if beyond 24 weeks.',
        'Contact your local ASHA worker Kamla Bai (+91 97531 99801) for transport assistance via 102 Janani Express if needed.'
      ],
      questionsForDoctor: [
        'Is an immediate ultrasound or Non-Stress Test (NST) recommended?',
        'Are there any pregnancy-safe medications for symptomatic relief?'
      ],
      matchedDoctors: obgynDocs.length > 0 ? obgynDocs : availableDoctors,
      isSimulatedAI: true
    };
  }

  if (isPediatric) {
    const pediaDocs = availableDoctors.filter(d => d.specialty.includes('Pediatrics'));
    return {
      riskLevel: severity === 'severe' ? 'Urgent' : 'Moderate',
      riskScore: severity === 'severe' ? 70 : 52,
      summary: `Pediatric symptom profile for child (${age} years old) presenting with ${selectedSymptoms.join(', ')} for ${duration.replace(/_/g, ' ')}.`,
      possibleConditions: [
        {
          condition: 'Acute Pediatric Viral Upper Respiratory Tract Infection (URTI)',
          likelihood: 'High',
          description: 'Common seasonal infection affecting children. Needs pediatric clinical assessment to monitor chest clear sounds and hydration status.'
        },
        {
          condition: 'Seasonal Viral Pyrexia / Gastroenteritis',
          likelihood: 'Medium',
          description: 'Watch for fluid loss, dry lips, crying without tears, and decreased wet diaper counts.'
        }
      ],
      recommendedSpecialist: 'Pediatrician & Child Health Specialist',
      suggestedAction: 'Consult a qualified pediatrician for weight-adjusted clinical assessment. Do not give adult medicines or aspirin to children.',
      immediateGuidance: [
        'Offer small frequent sips of Oral Rehydration Solution (ORS) or breastmilk/formula.',
        'Apply lukewarm water sponge on forehead/limbs if temperature is elevated (never use ice water).',
        'Monitor respiratory rate while child is calm and asleep.',
        'Ensure the child is voiding urine at least once every 4 to 6 hours.'
      ],
      questionsForDoctor: [
        'What is the safe weight-adjusted antipyretic dosage if fever spikes?',
        'Are there specific danger signs that should prompt midnight hospital emergency visit?'
      ],
      matchedDoctors: pediaDocs.length > 0 ? pediaDocs : availableDoctors,
      isSimulatedAI: true
    };
  }

  if (hasChestSymptoms || hasHighFeverProlonged) {
    const pulmoDocs = availableDoctors.filter(d => d.specialty.includes('Pulmonology') || d.specialty.includes('Internal Medicine'));
    return {
      riskLevel: 'Urgent',
      riskScore: 68,
      summary: `Respiratory or prolonged febrile symptoms (${selectedSymptoms.join(', ')}) lasting ${duration.replace(/_/g, ' ')}. Severity rated as ${severity}.`,
      possibleConditions: [
        {
          condition: 'Lower Respiratory Tract Infection (Bronchitis / Early Pneumonia)',
          likelihood: 'High',
          description: 'Persistent cough and respiratory discomfort require chest auscultation (stethoscope examination) and oxygen saturation (SpO2) evaluation.'
        },
        {
          condition: 'Prolonged Febrile Illness (Dengue, Typhoid or Malaria)',
          likelihood: 'Medium',
          description: 'Given local seasonal endemicity in Madhya Pradesh, a complete blood count (CBC) and platelet count are clinically recommended.'
        }
      ],
      recommendedSpecialist: 'Pulmonologist or Senior Physician (Internal Medicine)',
      suggestedAction: 'Book an in-person clinical consultation within 24 hours. A physical chest examination and laboratory investigation are indicated.',
      immediateGuidance: [
        'Monitor body temperature and SpO2 levels using a pulse oximeter if available.',
        'Perform steam inhalation twice daily for airway moisture.',
        'Stay well hydrated with warm water, broths, and ORS.',
        'Avoid self-medicating with unprescribed broad-spectrum antibiotics without diagnostic blood work.'
      ],
      questionsForDoctor: [
        'Is a chest X-ray or CBC/platelet count recommended?',
        'Does the cough warrant targeted bronchodilator or antihistaminic therapy?'
      ],
      matchedDoctors: pulmoDocs.length > 0 ? pulmoDocs : availableDoctors,
      isSimulatedAI: true
    };
  }

  // 3. Moderate / Mild General Symptoms
  const generalDocs = availableDoctors.filter(d => d.specialty.includes('Internal Medicine') || d.specialty.includes('Family Practice') || d.specialty.includes('General'));
  const isModerate = severity === 'moderate' || duration === '4_to_7_days';

  return {
    riskLevel: isModerate ? 'Moderate' : 'Mild',
    riskScore: isModerate ? 45 : 24,
    summary: `Primary symptoms: ${selectedSymptoms.join(', ') || 'Mild discomfort'}. Duration: ${duration.replace(/_/g, ' ')}. Self-reported severity: ${severity}.`,
    possibleConditions: [
      {
        condition: 'Acute Viral Pharyngitis / Upper Respiratory Syndrome',
        likelihood: 'High',
        description: 'Self-limiting viral presentation with feverish feeling, mild throat soreness, and bodily fatigue. Typically resolves with rest and symptomatic care.'
      },
      {
        condition: 'Seasonal Allergic Rhinitis or Acute Fatigue',
        likelihood: 'Medium',
        description: 'Environmental allergen exposure or seasonal climatic change triggering mild histamine response.'
      }
    ],
    recommendedSpecialist: 'Internal Medicine / General Physician',
    suggestedAction: isModerate
      ? 'Book a consultation with a local verified physician within 1 to 2 days for physical evaluation.'
      : 'Maintain hydration and rest. If symptoms worsen or persist beyond 3 days, consult a verified doctor.',
    immediateGuidance: [
      'Maintain adequate fluid intake (2.5 to 3 Litres of clean drinking water daily).',
      'Rest adequately and avoid strenuous physical exertion.',
      'Gargle with warm saline water twice daily if throat discomfort exists.',
      'Log daily temperature readings morning and evening.'
    ],
    questionsForDoctor: [
      'Are there any diagnostic tests needed if symptoms do not resolve in 48 hours?',
      'What over-the-counter or prescribed supportive regimen is best suited for my age and health history?'
    ],
    matchedDoctors: generalDocs.length > 0 ? generalDocs : availableDoctors,
    isSimulatedAI: true
  };
}
