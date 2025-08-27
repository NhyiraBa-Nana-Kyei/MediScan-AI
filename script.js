// Local drug database
const drugDatabase = [
  { "name": "Paracetamol", "use": "Pain relief and fever reduction", "image": "Paracetamol.webp", "maxDose": "4g per day", "sideEffects": ["Liver damage (with overdose)", "Nausea", "Rash"], "price": 5.50 },
  { "name": "Ibuprofen", "use": "Anti-inflammatory and pain relief", "image": "ibuprofen.webp", "maxDose": "1200mg per day", "sideEffects": ["Stomach ulcers", "Kidney problems", "Nausea", "Heartburn"], "price": 8.20 },
  { "name": "Amoxicillin", "use": "Antibiotic for bacterial infections", "image": "Amoxicillin.jpg", "maxDose": "3000mg per day", "sideEffects": ["Diarrhea", "Nausea", "Rash", "Allergic reaction"], "price": 25.00 },
  { "name": "Aspirin", "use": "Pain relief, fever reduction, and blood thinning", "image": "Aspirin.jpg", "maxDose": "4000mg per day", "sideEffects": ["Stomach bleeding", "Nausea", "Ringing in ears", "Allergic reaction"], "price": 4.80 },
  { "name": "Warfarin", "use": "Blood thinner to prevent blood clots", "image": "Warfarin.jpg", "maxDose": "As prescribed", "sideEffects": ["Bleeding", "Bruising", "Hair loss"], "price": 45.00 },
  { "name": "Metformin", "use": "Diabetes medication to control blood sugar", "image": "Metformin.jpg", "maxDose": "2000mg per day", "sideEffects": ["Nausea", "Diarrhea", "Stomach upset"], "price": 35.00 },
  { "name": "Omeprazole", "use": "Proton pump inhibitor for acid reflux and ulcers", "image": "Omeprazole.webp", "maxDose": "40mg per day", "sideEffects": ["Headache", "Stomach pain", "Diarrhea"], "price": 28.50 },
  { "name": "Simvastatin", "use": "Cholesterol-lowering medication", "image": "Simvastatin.jpg", "maxDose": "80mg per day", "sideEffects": ["Muscle pain", "Liver problems", "Digestive issues"], "price": 42.00 },
  { "name": "Lisinopril", "use": "ACE inhibitor for high blood pressure", "image": "Lisinopril.jpg", "maxDose": "40mg per day", "sideEffects": ["Cough", "Dizziness", "High potassium"], "price": 38.00 },
  { "name": "Amlodipine", "use": "Calcium channel blocker for high blood pressure", "image": "Amlodipine.jpg", "maxDose": "10mg per day", "sideEffects": ["Swelling", "Dizziness", "Flushing"], "price": 32.00 },
  { "name": "Atorvastatin", "use": "Cholesterol-lowering medication", "image": "Atorvastatin.jpg", "maxDose": "80mg per day", "sideEffects": ["Muscle pain", "Liver problems", "Digestive issues"], "price": 55.00 },
  { "name": "Losartan", "use": "Angiotensin receptor blocker for high blood pressure", "image": "losartan.webp", "maxDose": "100mg per day", "sideEffects": ["Dizziness", "Back pain", "High potassium"], "price": 48.00 },
  { "name": "Sertraline", "use": "Selective serotonin reuptake inhibitor for depression", "image": "Sertraline.jpg", "maxDose": "200mg per day", "sideEffects": ["Nausea", "Insomnia", "Sexual dysfunction"], "price": 65.00 },
  { "name": "Albuterol", "use": "Bronchodilator for asthma and breathing problems", "image": "Albuterol.jpg", "maxDose": "8 puffs per day", "sideEffects": ["Tremor", "Nervousness", "Rapid heartbeat"], "price": 75.00 },
  { "name": "Levothyroxine", "use": "Thyroid hormone replacement therapy", "image": "Levothyroxine.jpg", "maxDose": "As prescribed", "sideEffects": ["Heart palpitations (overdose)", "Weight loss", "Anxiety"], "price": 52.00 },
  { "name": "Folic Acid", "use": "Vitamin B9 supplement, used to treat or prevent low folate levels and anemia.", "image": "Folic Acid.webp", "maxDose": "1mg per day", "sideEffects": ["Bitter taste", "Nausea", "Allergic reaction"], "price": 12.00 },
  { "name": "Cafergot", "use": "Used to treat migraine headaches (contains ergotamine and caffeine).", "image": "Cafergot.jpg", "maxDose": "6mg per attack, 10mg per week", "sideEffects": ["Nausea", "Vomiting", "Numbness", "Muscle pain"], "price": 85.00 },
  { "name": "Cetirizine", "use": "Antihistamine for allergy relief.", "image": "Cetirizine.jpg", "maxDose": "10mg per day", "sideEffects": ["Drowsiness", "Dry mouth", "Headache"], "price": 18.00 },
  { "name": "Azithromycin", "use": "Antibiotic for bacterial infections.", "image": "Azithromycin.webp", "maxDose": "500mg per day", "sideEffects": ["Diarrhea", "Nausea", "Abdominal pain"], "price": 95.00 },
  { "name": "Ciprofloxacin", "use": "Antibiotic for bacterial infections.", "image": "Ciprofloxacin.webp", "maxDose": "1500mg per day", "sideEffects": ["Nausea", "Diarrhea", "Tendon pain"], "price": 68.00 },
  { "name": "Prednisone", "use": "Corticosteroid for inflammation and immune suppression.", "image": "Prednisone.webp", "maxDose": "As prescribed", "sideEffects": ["Weight gain", "Mood changes", "High blood sugar"], "price": 22.00 },
  { "name": "Tramadol", "use": "Pain relief (opioid analgesic).", "image": "Tramadol.jpg", "maxDose": "400mg per day", "sideEffects": ["Drowsiness", "Nausea", "Constipation"], "price": 78.00 },
  { "name": "Amiodarone", "use": "Antiarrhythmic for heart rhythm problems.", "image": "Amiodarone.webp", "maxDose": "As prescribed", "sideEffects": ["Thyroid problems", "Lung toxicity", "Liver issues"], "price": 120.00 },
  { "name": "Metoprolol", "use": "Beta-blocker for high blood pressure and heart issues.", "image": "Metoprolol.jpg", "maxDose": "400mg per day", "sideEffects": ["Bradycardia", "Dizziness", "Fatigue"], "price": 45.00 },
  { "name": "Hydrochlorothiazide", "use": "Diuretic for high blood pressure and fluid retention.", "image": "Hydrochlorothiazide.webp", "maxDose": "50mg per day", "sideEffects": ["Low potassium", "Dizziness", "Increased urination"], "price": 15.00 },
  { "name": "Clopidogrel", "use": "Antiplatelet to prevent blood clots.", "image": "Clopidogrel.jpg", "maxDose": "75mg per day", "sideEffects": ["Bleeding", "Bruising", "Rash"], "price": 88.00 },
  { "name": "Insulin", "use": "Hormone for blood sugar control in diabetes.", "image": "Insulin.png", "maxDose": "As prescribed", "sideEffects": ["Low blood sugar", "Weight gain", "Injection site reaction"], "price": 150.00 },
  { "name": "Salbutamol", "use": "Bronchodilator for asthma and COPD.", "image": "Salbutamol.png", "maxDose": "8 puffs per day", "sideEffects": ["Tremor", "Nervousness", "Rapid heartbeat"], "price": 65.00 },
  { "name": "Doxycycline", "use": "Antibiotic for bacterial infections.", "image": "Doxycycline.webp", "maxDose": "200mg per day", "sideEffects": ["Nausea", "Sun sensitivity", "Diarrhea"], "price": 58.00 },
  { "name": "Loratadine", "use": "Antihistamine for allergy relief.", "image": "Loratadine.jpg", "maxDose": "10mg per day", "sideEffects": ["Drowsiness (rare)", "Headache", "Dry mouth"], "price": 25.00 },
  { "name": "Ranitidine", "use": "Reduces stomach acid (H2 blocker).", "image": "Ranitidine.jpg", "maxDose": "300mg per day", "sideEffects": ["Headache", "Constipation", "Diarrhea"], "price": 35.00 },
  { "name": "Nifedipine", "use": "Calcium channel blocker for high blood pressure and angina.", "image": "Nifedipine.webp", "maxDose": "120mg per day", "sideEffects": ["Swelling", "Dizziness", "Flushing"], "price": 42.00 },
  { "name": "Enalapril", "use": "ACE inhibitor for high blood pressure and heart failure.", "image": "Enalapril.jpg", "maxDose": "40mg per day", "sideEffects": ["Cough", "Dizziness", "High potassium"], "price": 38.00 },
  { "name": "Atenolol", "use": "Beta-blocker for high blood pressure and heart issues.", "image": "Atenolol.jpg", "maxDose": "100mg per day", "sideEffects": ["Bradycardia", "Fatigue", "Cold extremities"], "price": 28.00 },
  { "name": "Gabapentin", "use": "Used for nerve pain and seizures.", "image": "Gabapentin.jpg_", "maxDose": "3600mg per day", "sideEffects": ["Drowsiness", "Dizziness", "Swelling"], "price": 95.00 }
];

// Utility function to get drug image
function getDrugImage(drugName) {
  if (!drugName) return null;
  const drug = drugDatabase.find(d => d.name.toLowerCase() === drugName.toLowerCase());
  return drug ? drug.image : null;
}

// Utility function to create drug image element
function createDrugImage(drugName, size = 'medium') {
  const imagePath = getDrugImage(drugName);
  if (!imagePath) return '';
  
  const sizeClass = size === 'small' ? 'drug-image-small' : 
                   size === 'large' ? 'drug-image-large' : 'drug-image-medium';
  
  return `<img src="${imagePath}" alt="${drugName}" class="drug-image ${sizeClass}" title="${drugName}" onerror="this.style.display='none'">`;
}

// Utility function to display drug image in a container
function displayDrugImage(containerId, drugName, size = 'medium') {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const imageHtml = createDrugImage(drugName, size);
  if (imageHtml) {
    container.innerHTML = imageHtml;
    container.style.display = 'block';
  } else {
    container.style.display = 'none';
  }
}

// Local interaction database
const interactionDatabase = [
  {
    pair: ["paracetamol", "ibuprofen"],
    message: "Mild interaction. Monitor stomach discomfort. Can be taken together but space doses apart."
  },
  {
    pair: ["amoxicillin", "ibuprofen"],
    message: "Safe combination, monitor for allergy. No significant interaction."
  },
  {
    pair: ["aspirin", "ibuprofen"],
    message: "Avoid taking together. Increased risk of bleeding and stomach irritation."
  },
  {
    pair: ["warfarin", "aspirin"],
    message: "Dangerous combination. High risk of bleeding. Consult doctor immediately."
  },
  {
    pair: ["metformin", "alcohol"],
    message: "Avoid alcohol. Can cause dangerous blood sugar drops and lactic acidosis."
  },
  {
    pair: ["simvastatin", "grapefruit"],
    message: "Avoid grapefruit juice. Can increase statin levels and side effects."
  },
  {
    pair: ["warfarin", "ibuprofen"],
    message: "High risk interaction. Increased bleeding risk. Avoid combination."
  },
  {
    pair: ["aspirin", "metformin"],
    message: "Monitor blood sugar. Aspirin may affect diabetes control."
  },
  {
    pair: ["omeprazole", "iron"],
    message: "Take iron 2 hours before or after omeprazole. PPIs reduce iron absorption."
  },
  {
    pair: ["levothyroxine", "calcium"],
    message: "Take calcium 4 hours apart from levothyroxine. Calcium blocks absorption."
  },
  {
    pair: ["sertraline", "aspirin"],
    message: "Monitor for bleeding. SSRIs can increase bleeding risk with blood thinners."
  },
  {
    pair: ["lisinopril", "ibuprofen"],
    message: "Monitor kidney function. NSAIDs can reduce ACE inhibitor effectiveness."
  },
  {
    pair: ["amlodipine", "grapefruit"],
    message: "Moderate interaction. Grapefruit may increase amlodipine levels."
  },
  {
    pair: ["atorvastatin", "grapefruit"],
    message: "Avoid grapefruit juice. Can significantly increase statin levels."
  },
  {
    pair: ["albuterol", "metformin"],
    message: "Monitor blood sugar. Albuterol may increase blood glucose levels."
  },
  {
    pair: ["losartan", "aspirin"],
    message: "Monitor kidney function. May reduce blood pressure medication effectiveness."
  },
  {
    pair: ["warfarin", "tramadol"],
    message: "High risk interaction. Increased bleeding risk. Avoid combination."
  },
  {
    pair: ["warfarin", "paracetamol"],
    message: "Moderate interaction. Monitor for bleeding. Limit paracetamol use."
  },
  {
    pair: ["clopidogrel", "ibuprofen"],
    message: "High risk interaction. Increased bleeding risk. Avoid combination."
  },
  {
    pair: ["clopidogrel", "aspirin"],
    message: "High risk interaction. Increased bleeding risk. Avoid combination."
  },
  {
    pair: ["prednisone", "ibuprofen"],
    message: "Moderate interaction. Increased risk of stomach ulcers and bleeding."
  },
  {
    pair: ["prednisone", "aspirin"],
    message: "Moderate interaction. Increased risk of stomach ulcers and bleeding."
  },
  {
    pair: ["sertraline", "ibuprofen"],
    message: "Moderate interaction. Increased risk of bleeding. Monitor closely."
  },
  {
    pair: ["sertraline", "tramadol"],
    message: "High risk interaction. Increased risk of serotonin syndrome. Avoid combination."
  },
  {
    pair: ["amiodarone", "warfarin"],
    message: "High risk interaction. Amiodarone increases warfarin effect. Monitor INR closely."
  },
  {
    pair: ["amiodarone", "digoxin"],
    message: "High risk interaction. Amiodarone increases digoxin levels. Monitor closely."
  },
  {
    pair: ["ciprofloxacin", "warfarin"],
    message: "Moderate interaction. Ciprofloxacin may increase warfarin effect."
  },
  {
    pair: ["ciprofloxacin", "theophylline"],
    message: "High risk interaction. Ciprofloxacin increases theophylline levels."
  },
  {
    pair: ["azithromycin", "warfarin"],
    message: "Moderate interaction. Monitor for increased bleeding risk."
  },
  {
    pair: ["doxycycline", "warfarin"],
    message: "Moderate interaction. Monitor for increased bleeding risk."
  },
  {
    pair: ["levothyroxine", "iron"],
    message: "Take iron 4 hours apart from levothyroxine. Iron blocks absorption."
  },
  {
    pair: ["levothyroxine", "calcium"],
    message: "Take calcium 4 hours apart from levothyroxine. Calcium blocks absorption."
  },
  {
    pair: ["metformin", "furosemide"],
    message: "Moderate interaction. May affect kidney function. Monitor closely."
  },
  {
    pair: ["insulin", "prednisone"],
    message: "Moderate interaction. Prednisone may increase blood sugar. Monitor glucose."
  },
  {
    pair: ["insulin", "albuterol"],
    message: "Moderate interaction. Albuterol may increase blood sugar. Monitor glucose."
  }
];

// Drug Side Effects Database
const drugSideEffects = {
  "paracetamol": ["Liver damage (with overdose)", "Nausea", "Rash", "Allergic reaction"],
  "ibuprofen": ["Stomach ulcers", "Kidney problems", "Nausea", "Heartburn", "Dizziness"],
  "amoxicillin": ["Diarrhea", "Nausea", "Rash", "Allergic reaction", "Yeast infection"],
  "aspirin": ["Stomach bleeding", "Nausea", "Ringing in ears", "Allergic reaction", "Bruising"],
  "warfarin": ["Bleeding", "Bruising", "Hair loss", "Nausea", "Stomach pain"],
  "metformin": ["Nausea", "Diarrhea", "Stomach upset", "Metallic taste", "Lactic acidosis"],
  "omeprazole": ["Headache", "Stomach pain", "Diarrhea", "Nausea", "Vitamin B12 deficiency"],
  "simvastatin": ["Muscle pain", "Liver problems", "Digestive issues", "Headache", "Insomnia"],
  "lisinopril": ["Cough", "Dizziness", "High potassium", "Headache", "Fatigue"],
  "amlodipine": ["Swelling", "Dizziness", "Flushing", "Headache", "Stomach pain"],
  "atorvastatin": ["Muscle pain", "Liver problems", "Digestive issues", "Headache", "Memory problems"],
  "losartan": ["Dizziness", "Back pain", "High potassium", "Cough", "Fatigue"],
  "sertraline": ["Nausea", "Insomnia", "Sexual dysfunction", "Headache", "Diarrhea"],
  "albuterol": ["Tremor", "Nervousness", "Rapid heartbeat", "Headache", "Dizziness"],
  "levothyroxine": ["Heart palpitations (overdose)", "Weight loss", "Anxiety", "Insomnia", "Sweating"],
  "folic acid": ["Bitter taste", "Nausea", "Allergic reaction", "Stomach upset"],
  "cafergot": ["Nausea", "Vomiting", "Numbness", "Muscle pain", "Headache"],
  "cetirizine": ["Drowsiness", "Dry mouth", "Headache", "Fatigue", "Stomach pain"],
  "azithromycin": ["Diarrhea", "Nausea", "Abdominal pain", "Headache", "Dizziness"],
  "ciprofloxacin": ["Nausea", "Diarrhea", "Tendon pain", "Headache", "Dizziness"],
  "prednisone": ["Weight gain", "Mood changes", "High blood sugar", "Insomnia", "Acne"],
  "tramadol": ["Drowsiness", "Nausea", "Constipation", "Dizziness", "Headache"],
  "amiodarone": ["Thyroid problems", "Lung toxicity", "Liver issues", "Nausea", "Fatigue"],
  "metoprolol": ["Bradycardia", "Dizziness", "Fatigue", "Cold extremities", "Depression"],
  "hydrochlorothiazide": ["Low potassium", "Dizziness", "Increased urination", "Muscle cramps", "Gout"],
  "clopidogrel": ["Bleeding", "Bruising", "Rash", "Headache", "Diarrhea"],
  "insulin": ["Low blood sugar", "Weight gain", "Injection site reaction", "Allergic reaction"],
  "salbutamol": ["Tremor", "Nervousness", "Rapid heartbeat", "Headache", "Dizziness"],
  "doxycycline": ["Nausea", "Sun sensitivity", "Diarrhea", "Stomach upset", "Yeast infection"],
  "loratadine": ["Drowsiness (rare)", "Headache", "Dry mouth", "Fatigue", "Stomach pain"],
  "ranitidine": ["Headache", "Constipation", "Diarrhea", "Dizziness", "Fatigue"],
  "nifedipine": ["Swelling", "Dizziness", "Flushing", "Headache", "Nausea"],
  "enalapril": ["Cough", "Dizziness", "High potassium", "Headache", "Fatigue"],
  "atenolol": ["Bradycardia", "Fatigue", "Cold extremities", "Depression", "Dizziness"],
  "gabapentin": ["Drowsiness", "Dizziness", "Swelling", "Fatigue", "Weight gain"]
};

// Pharmacy Database
const pharmacyDatabase = [
  {
    name: "CVS Pharmacy",
    address: "123 Main St, City, State 12345",
    phone: "555-123-4567",
    rating: 4.2,
    features: ["24h", "drive-thru", "campus"],
    services: ["Prescriptions", "Vaccinations", "Health Screenings"],
    hours: "24/7"
  },
  {
    name: "Walgreens",
    address: "456 Oak Ave, City, State 12345",
    phone: "555-987-6543",
    rating: 4.0,
    features: ["drive-thru"],
    services: ["Prescriptions", "Vaccinations"],
    hours: "7AM-10PM"
  },
  {
    name: "Rite Aid",
    address: "789 Pine St, City, State 12345",
    phone: "555-456-7890",
    rating: 3.8,
    features: ["campus"],
    services: ["Prescriptions"],
    hours: "8AM-9PM"
  },
  {
    name: "Hospital Pharmacy",
    address: "321 Medical Center Dr, City, State 12345",
    phone: "555-111-2222",
    rating: 4.5,
    features: ["hospital", "24h"],
    services: ["Prescriptions", "Compounding", "Clinical Services"],
    hours: "24/7"
  },
  {
    name: "Campus Health Pharmacy",
    address: "654 University Blvd, City, State 12345",
    phone: "555-333-4444",
    rating: 4.3,
    features: ["campus"],
    services: ["Prescriptions", "Student Health"],
    hours: "8AM-6PM"
  }
];

// Drug Alternatives Database
const drugAlternatives = {
  "paracetamol": [
    { "name": "Ibuprofen", "info": "Anti-inflammatory pain reliever, also reduces fever" },
    { "name": "Aspirin", "info": "Pain relief and blood thinning properties" },
    { "name": "Tramadol", "info": "Stronger pain relief for moderate to severe pain" }
  ],
  "ibuprofen": [
    { "name": "Paracetamol", "info": "Gentle pain reliever, good for fever" },
    { "name": "Aspirin", "info": "Pain relief with blood thinning benefits" },
    { "name": "Tramadol", "info": "Stronger pain relief for severe pain" }
  ],
  "aspirin": [
    { "name": "Paracetamol", "info": "Gentle pain reliever without blood thinning" },
    { "name": "Ibuprofen", "info": "Anti-inflammatory pain relief" },
    { "name": "Clopidogrel", "info": "Alternative blood thinner for heart conditions" }
  ],
  "amoxicillin": [
    { "name": "Azithromycin", "info": "Broad-spectrum antibiotic for respiratory infections" },
    { "name": "Ciprofloxacin", "info": "Antibiotic for urinary and respiratory infections" },
    { "name": "Doxycycline", "info": "Antibiotic for various bacterial infections" }
  ],
  "warfarin": [
    { "name": "Clopidogrel", "info": "Antiplatelet medication for blood clot prevention" },
    { "name": "Aspirin", "info": "Blood thinning for heart conditions" },
    { "name": "Heparin", "info": "Injectable blood thinner for acute conditions" }
  ],
  "metformin": [
    { "name": "Insulin", "info": "Injectable hormone for blood sugar control" },
    { "name": "Glimepiride", "info": "Oral diabetes medication" },
    { "name": "Pioglitazone", "info": "Diabetes medication that improves insulin sensitivity" }
  ],
  "omeprazole": [
    { "name": "Ranitidine", "info": "H2 blocker for acid reflux and ulcers" },
    { "name": "Pantoprazole", "info": "Alternative proton pump inhibitor" },
    { "name": "Lansoprazole", "info": "Another PPI option for acid control" }
  ],
  "simvastatin": [
    { "name": "Atorvastatin", "info": "Potent cholesterol-lowering medication" },
    { "name": "Pravastatin", "info": "Gentler statin option" },
    { "name": "Rosuvastatin", "info": "High-potency statin for severe cholesterol" }
  ],
  "lisinopril": [
    { "name": "Enalapril", "info": "ACE inhibitor for blood pressure control" },
    { "name": "Amlodipine", "info": "Calcium channel blocker for blood pressure" },
    { "name": "Losartan", "info": "ARB medication for blood pressure" }
  ],
  "amlodipine": [
    { "name": "Nifedipine", "info": "Calcium channel blocker for blood pressure" },
    { "name": "Lisinopril", "info": "ACE inhibitor for blood pressure" },
    { "name": "Atenolol", "info": "Beta-blocker for blood pressure and heart rate" }
  ],
  "atorvastatin": [
    { "name": "Simvastatin", "info": "Cholesterol-lowering medication" },
    { "name": "Rosuvastatin", "info": "High-potency statin" },
    { "name": "Pravastatin", "info": "Gentler statin option" }
  ],
  "losartan": [
    { "name": "Lisinopril", "info": "ACE inhibitor for blood pressure" },
    { "name": "Amlodipine", "info": "Calcium channel blocker" },
    { "name": "Valsartan", "info": "Alternative ARB medication" }
  ],
  "sertraline": [
    { "name": "Fluoxetine", "info": "SSRI antidepressant" },
    { "name": "Escitalopram", "info": "SSRI for depression and anxiety" },
    { "name": "Venlafaxine", "info": "SNRI antidepressant" }
  ],
  "albuterol": [
    { "name": "Salbutamol", "info": "Bronchodilator for asthma and breathing problems" },
    { "name": "Formoterol", "info": "Long-acting bronchodilator" },
    { "name": "Salmeterol", "info": "Long-acting beta agonist" }
  ],
  "levothyroxine": [
    { "name": "Liothyronine", "info": "T3 thyroid hormone" },
    { "name": "Armour Thyroid", "info": "Natural thyroid hormone" },
    { "name": "Synthroid", "info": "Brand name levothyroxine" }
  ],
  "folic acid": [
    { "name": "Iron Supplements", "info": "For iron deficiency anemia" },
    { "name": "B12 Supplements", "info": "For B12 deficiency" },
    { "name": "Multivitamins", "info": "General vitamin supplementation" }
  ],
  "cafergot": [
    { "name": "Sumatriptan", "info": "Triptan medication for migraine" },
    { "name": "Rizatriptan", "info": "Fast-acting migraine treatment" },
    { "name": "Propranolol", "info": "Beta-blocker for migraine prevention" }
  ],
  "cetirizine": [
    { "name": "Loratadine", "info": "Non-drowsy antihistamine" },
    { "name": "Fexofenadine", "info": "Long-acting antihistamine" },
    { "name": "Diphenhydramine", "info": "Sedating antihistamine for night use" }
  ],
  "azithromycin": [
    { "name": "Amoxicillin", "info": "Penicillin antibiotic" },
    { "name": "Ciprofloxacin", "info": "Fluoroquinolone antibiotic" },
    { "name": "Doxycycline", "info": "Tetracycline antibiotic" }
  ],
  "ciprofloxacin": [
    { "name": "Amoxicillin", "info": "Penicillin antibiotic" },
    { "name": "Azithromycin", "info": "Macrolide antibiotic" },
    { "name": "Doxycycline", "info": "Tetracycline antibiotic" }
  ],
  "prednisone": [
    { "name": "Methylprednisolone", "info": "Injectable corticosteroid" },
    { "name": "Hydrocortisone", "info": "Topical or oral corticosteroid" },
    { "name": "Dexamethasone", "info": "Potent corticosteroid" }
  ],
  "tramadol": [
    { "name": "Paracetamol", "info": "Gentle pain relief" },
    { "name": "Ibuprofen", "info": "Anti-inflammatory pain relief" },
    { "name": "Codeine", "info": "Opioid pain medication" }
  ],
  "amiodarone": [
    { "name": "Sotalol", "info": "Beta-blocker for heart rhythm" },
    { "name": "Propafenone", "info": "Antiarrhythmic medication" },
    { "name": "Flecainide", "info": "Antiarrhythmic for specific heart conditions" }
  ],
  "metoprolol": [
    { "name": "Atenolol", "info": "Beta-blocker for blood pressure" },
    { "name": "Propranolol", "info": "Non-selective beta-blocker" },
    { "name": "Carvedilol", "info": "Alpha and beta-blocker" }
  ],
  "hydrochlorothiazide": [
    { "name": "Furosemide", "info": "Loop diuretic for fluid retention" },
    { "name": "Chlorthalidone", "info": "Thiazide-like diuretic" },
    { "name": "Spironolactone", "info": "Potassium-sparing diuretic" }
  ],
  "clopidogrel": [
    { "name": "Aspirin", "info": "Blood thinning for heart conditions" },
    { "name": "Warfarin", "info": "Blood thinner for clot prevention" },
    { "name": "Ticagrelor", "info": "Antiplatelet medication" }
  ],
  "insulin": [
    { "name": "Metformin", "info": "Oral diabetes medication" },
    { "name": "Glimepiride", "info": "Sulfonylurea for diabetes" },
    { "name": "Pioglitazone", "info": "Thiazolidinedione for diabetes" }
  ],
  "salbutamol": [
    { "name": "Albuterol", "info": "Bronchodilator for asthma" },
    { "name": "Formoterol", "info": "Long-acting bronchodilator" },
    { "name": "Salmeterol", "info": "Long-acting beta agonist" }
  ],
  "doxycycline": [
    { "name": "Amoxicillin", "info": "Penicillin antibiotic" },
    { "name": "Azithromycin", "info": "Macrolide antibiotic" },
    { "name": "Ciprofloxacin", "info": "Fluoroquinolone antibiotic" }
  ],
  "loratadine": [
    { "name": "Cetirizine", "info": "Antihistamine for allergies" },
    { "name": "Fexofenadine", "info": "Non-drowsy antihistamine" },
    { "name": "Diphenhydramine", "info": "Sedating antihistamine" }
  ],
  "ranitidine": [
    { "name": "Omeprazole", "info": "Proton pump inhibitor" },
    { "name": "Pantoprazole", "info": "Alternative PPI" },
    { "name": "Famotidine", "info": "H2 blocker" }
  ],
  "nifedipine": [
    { "name": "Amlodipine", "info": "Calcium channel blocker" },
    { "name": "Lisinopril", "info": "ACE inhibitor" },
    { "name": "Atenolol", "info": "Beta-blocker" }
  ],
  "enalapril": [
    { "name": "Lisinopril", "info": "ACE inhibitor for blood pressure" },
    { "name": "Amlodipine", "info": "Calcium channel blocker" },
    { "name": "Losartan", "info": "ARB medication" }
  ],
  "atenolol": [
    { "name": "Metoprolol", "info": "Beta-blocker for blood pressure" },
    { "name": "Propranolol", "info": "Non-selective beta-blocker" },
    { "name": "Carvedilol", "info": "Alpha and beta-blocker" }
  ],
  "gabapentin": [
    { "name": "Pregabalin", "info": "Similar medication for nerve pain" },
    { "name": "Amitriptyline", "info": "Tricyclic antidepressant for pain" },
    { "name": "Duloxetine", "info": "SNRI for chronic pain" }
  ]
};





// AI advice function with detailed information
function getAIAdvice(drug) {
  const detailedAdvice = {
    "paracetamol": {
      dosage: "500mg-1000mg every 4-6 hours, max 4g per day",
      timing: "Take with or without food",
      precautions: "Avoid overdose. Don't take with other painkillers containing paracetamol. Check labels for hidden paracetamol in cold/flu medicines.",
      sideEffects: "Rare but serious: liver damage with overdose. Common: none when taken correctly.",
      interactions: "Avoid alcohol. May interact with warfarin.",
      specialNotes: "Safe for most people including pregnant women and children."
    },
    "ibuprofen": {
      dosage: "200-400mg every 4-6 hours, max 1200mg per day",
      timing: "Take with food or milk",
      precautions: "Avoid if you have stomach ulcers, kidney problems, or are pregnant. Don't take on empty stomach.",
      sideEffects: "Stomach upset, heartburn, dizziness. Serious: stomach bleeding, kidney problems.",
      interactions: "May interact with blood thinners, diuretics, and other NSAIDs.",
      specialNotes: "Not recommended for children under 6 months."
    },
    "amoxicillin": {
      dosage: "As prescribed by doctor (usually 250-500mg 3 times daily)",
      timing: "Take at regular intervals, with or without food",
      precautions: "Finish the full course even if you feel better. Don't skip doses.",
      sideEffects: "Diarrhea, nausea, rash. Eat yogurt to help with diarrhea.",
      interactions: "May reduce effectiveness of birth control pills. Avoid alcohol.",
      specialNotes: "Take for full prescribed duration. May cause yeast infection."
    },
    "aspirin": {
      dosage: "75-325mg daily for heart protection, 325-650mg for pain",
      timing: "Take with food",
      precautions: "Avoid if you have bleeding disorders, stomach ulcers, or are under 16. Don't give to children with viral infections.",
      sideEffects: "Stomach irritation, bleeding, ringing in ears with high doses.",
      interactions: "Interacts with many drugs including blood thinners, other NSAIDs.",
      specialNotes: "Low dose aspirin (75-100mg) used for heart protection."
    },
    "warfarin": {
      dosage: "As prescribed by doctor (usually 2-10mg daily)",
      timing: "Take at the same time daily",
      precautions: "Monitor for unusual bleeding or bruising. Regular blood tests required.",
      sideEffects: "Bleeding, bruising, hair loss. Serious: internal bleeding.",
      interactions: "Many interactions including aspirin, NSAIDs, vitamin K foods.",
      specialNotes: "Requires regular INR blood monitoring. Avoid sudden diet changes."
    },
    "metformin": {
      dosage: "As prescribed (usually 500-2000mg daily)",
      timing: "Take with meals",
      precautions: "Stay hydrated. Monitor blood sugar regularly.",
      sideEffects: "Nausea, diarrhea, stomach upset. Usually improves over time.",
      interactions: "May interact with alcohol, some heart medications.",
      specialNotes: "May cause vitamin B12 deficiency with long-term use."
    },
    "omeprazole": {
      dosage: "20-40mg daily",
      timing: "Take 30 minutes before meals",
      precautions: "Don't crush or chew capsules. May take several days to work.",
      sideEffects: "Headache, diarrhea, stomach pain. Long-term use may affect bone health.",
      interactions: "May affect absorption of iron, calcium, vitamin B12.",
      specialNotes: "Not for immediate relief. Takes time to work."
    },
    "simvastatin": {
      dosage: "10-80mg daily",
      timing: "Take in the evening for best effect",
      precautions: "Avoid grapefruit juice. Monitor for muscle pain.",
      sideEffects: "Muscle pain, weakness, liver problems. Report muscle pain immediately.",
      interactions: "Many interactions including grapefruit, other cholesterol drugs.",
      specialNotes: "May need liver function tests. Don't stop without doctor's advice."
    },
    "lisinopril": {
      dosage: "5-40mg daily",
      timing: "Take at the same time daily",
      precautions: "Monitor for dizziness when standing. May cause dry cough.",
      sideEffects: "Dry cough, dizziness, fatigue, high potassium levels.",
      interactions: "May interact with diuretics, NSAIDs, lithium.",
      specialNotes: "May cause birth defects. Avoid if pregnant or planning pregnancy."
    },
    "amlodipine": {
      dosage: "2.5-10mg daily",
      timing: "Take at the same time daily",
      precautions: "May cause ankle swelling. Monitor blood pressure regularly.",
      sideEffects: "Ankle swelling, dizziness, flushing, headache.",
      interactions: "May interact with other blood pressure medications.",
      specialNotes: "Swelling usually improves over time. Don't stop suddenly."
    },
    "atorvastatin": {
      dosage: "10-80mg daily",
      timing: "Take at any time of day",
      precautions: "Avoid grapefruit juice. Monitor for muscle pain.",
      sideEffects: "Muscle pain, weakness, liver problems, memory issues.",
      interactions: "Many interactions including grapefruit, other medications.",
      specialNotes: "May need liver function tests. Report muscle pain immediately."
    },
    "losartan": {
      dosage: "25-100mg daily",
      timing: "Take at the same time daily",
      precautions: "Monitor blood pressure. May cause dizziness.",
      sideEffects: "Dizziness, fatigue, back pain, high potassium levels.",
      interactions: "May interact with diuretics, NSAIDs, lithium.",
      specialNotes: "May cause birth defects. Avoid if pregnant."
    },
    "sertraline": {
      dosage: "50-200mg daily",
      timing: "Take in the morning to avoid sleep problems",
      precautions: "May take 2-4 weeks to work. Don't stop suddenly.",
      sideEffects: "Nausea, insomnia, sexual problems, weight changes.",
      interactions: "Many interactions including other antidepressants, blood thinners.",
      specialNotes: "May increase suicide risk in young people initially."
    },
    "albuterol": {
      dosage: "1-2 puffs as needed",
      timing: "Use when needed for breathing problems",
      precautions: "Shake well before use. Rinse mouth after inhalation.",
      sideEffects: "Tremors, nervousness, rapid heartbeat, headache.",
      interactions: "May interact with other asthma medications.",
      specialNotes: "Not for daily use unless prescribed. Use rescue inhaler as needed."
    },
    "levothyroxine": {
      dosage: "As prescribed (usually 25-200mcg daily)",
      timing: "Take on empty stomach, 30 minutes before breakfast",
      precautions: "Take at the same time daily. Don't change brands without doctor's advice.",
      sideEffects: "Rare when dose is correct. May cause heart palpitations if dose too high.",
      interactions: "Many interactions including iron, calcium, antacids.",
      specialNotes: "Take 4 hours apart from iron or calcium supplements."
    }
  };
  
  const drugLower = drug.toLowerCase();
  const advice = detailedAdvice[drugLower];
  
  if (advice) {
    return `
      <div style="text-align: left;">
        <div style="background: #e6f3ff; padding: 10px; border-radius: 8px; margin-bottom: 10px;">
          <strong>💊 Dosage:</strong> ${advice.dosage}
        </div>
        <div style="background: #fff2e6; padding: 10px; border-radius: 8px; margin-bottom: 10px;">
          <strong>⏰ Timing:</strong> ${advice.timing}
        </div>
        <div style="background: #fff0f0; padding: 10px; border-radius: 8px; margin-bottom: 10px;">
          <strong>⚠️ Precautions:</strong> ${advice.precautions}
        </div>
        <div style="background: #f0fff0; padding: 10px; border-radius: 8px; margin-bottom: 10px;">
          <strong>💡 Side Effects:</strong> ${advice.sideEffects}
        </div>
        <div style="background: #fff8e6; padding: 10px; border-radius: 8px; margin-bottom: 10px;">
          <strong>🔗 Interactions:</strong> ${advice.interactions}
        </div>
        <div style="background: #f0f8ff; padding: 10px; border-radius: 8px;">
          <strong>📝 Special Notes:</strong> ${advice.specialNotes}
        </div>
      </div>
    `;
  } else {
    return `
      <div style="text-align: left;">
        <div style="background: #fff5f5; padding: 15px; border-radius: 8px; border-left: 4px solid #f56565;">
          <strong>🤖 General Advice for ${drug}:</strong><br><br>
          <strong>💊 Dosage:</strong> Follow your doctor's prescription exactly<br>
          <strong>⏰ Timing:</strong> Take as directed by your healthcare provider<br>
          <strong>⚠️ Precautions:</strong> Don't skip doses or stop without consulting your doctor<br>
          <strong>💡 Side Effects:</strong> Contact your healthcare provider if you experience unusual side effects<br>
          <strong>🔗 Interactions:</strong> Inform your doctor about all medications you're taking<br>
          <strong>📝 Special Notes:</strong> Keep track of any side effects and report them to your doctor
        </div>
      </div>
    `;
  }
}

// Utility function to show loading state
function showLoading(elementId) {
  const element = document.getElementById(elementId);
  element.innerHTML = '<span class="loading"></span>Loading...';
  element.className = 'result-box';
}

// Utility function to show result with animation
function showResult(elementId, message, type = 'default') {
  const element = document.getElementById(elementId);
  element.innerHTML = message;
  element.className = `result-box ${type} fade-in`;
}

// Simulate loading delay for better UX
function simulateLoading(callback, delay = 800) {
  setTimeout(callback, delay);
}

function verifyDrug() {
  const drug = document.getElementById("verifyInput").value.trim();
  
  if (!drug) {
    showResult("verifyResult", "Please enter a drug name.", "error");
    return;
  }

  showLoading("verifyResult");
  
  simulateLoading(() => {
    const drugLower = drug.toLowerCase();
    const found = drugDatabase.find(d => d.name.toLowerCase() === drugLower);
    
    if (found) {
      addRecentDrug(found.name);
      // Display drug image
      displayDrugImage('verifyImageContainer', found.name, 'medium');
      
      const aiAdvice = getAIAdvice(found.name);
      const cardHtml = `<div class='drug-card'>
        <div class='card-title'>✅ ${found.name}</div>
        <div class='card-use'><em>Use:</em> ${found.use}</div>
        <button class='details-btn' onclick='showDrugModal(${JSON.stringify(found)})'>More Details</button>
        <div style='margin-top:10px;'><strong>🤖 AI Advice:</strong><br>${aiAdvice}</div>
        ${feedbackButtons(found.name)}
      </div>`;
      showResult("verifyResult", cardHtml, 'success');
    } else {
      // Hide image container if drug not found
      document.getElementById('verifyImageContainer').style.display = 'none';
      showResult("verifyResult", 
        `❌ Drug "${drug}" not found in our database.`, 
        'error'
      );
    }
  });
}

function checkInteraction() {
  const drugA = document.getElementById("drugA").value.trim();
  const drugB = document.getElementById("drugB").value.trim();
  
  if (!drugA || !drugB) {
    showResult("interactionResult", "Please enter both drug names.", "error");
    return;
  }

  showLoading("interactionResult");
  
  simulateLoading(() => {
    const a = drugA.toLowerCase(), b = drugB.toLowerCase();
    
    // Find drug details
    const drugADetails = drugDatabase.find(d => d.name.toLowerCase() === a);
    const drugBDetails = drugDatabase.find(d => d.name.toLowerCase() === b);
    
    // Display drug images
    const imageContainer = document.getElementById('interactionImageContainer');
    if (drugADetails && drugBDetails) {
      imageContainer.innerHTML = `
        <div style="display: flex; justify-content: center; gap: 20px; align-items: center;">
          ${createDrugImage(drugADetails.name, 'small')}
          <span style="font-size: 24px; color: #667eea;">⚡</span>
          ${createDrugImage(drugBDetails.name, 'small')}
        </div>
      `;
      imageContainer.style.display = 'block';
    } else {
      imageContainer.style.display = 'none';
    }
    
    // Find interaction
    const result = interactionDatabase.find(i => i.pair.includes(a) && i.pair.includes(b));
    
    let output = '<div style="margin-bottom: 20px;">';
    
    // Show drug details
    if (drugADetails) {
      output += `<div style="background: #f0f8ff; padding: 10px; border-radius: 8px; margin-bottom: 10px;">
        <strong>💊 ${drugADetails.name}</strong><br>
        <em>Use:</em> ${drugADetails.use}
      </div>`;
    } else {
      output += `<div style="background: #fff5f5; padding: 10px; border-radius: 8px; margin-bottom: 10px;">
        <strong>❓ ${drugA}</strong><br>
        <em>Status:</em> Not found in database
      </div>`;
    }
    
    if (drugBDetails) {
      output += `<div style="background: #f0f8ff; padding: 10px; border-radius: 8px; margin-bottom: 10px;">
        <strong>💊 ${drugBDetails.name}</strong><br>
        <em>Use:</em> ${drugBDetails.use}
      </div>`;
    } else {
      output += `<div style="background: #fff5f5; padding: 10px; border-radius: 8px; margin-bottom: 10px;">
        <strong>❓ ${drugB}</strong><br>
        <em>Status:</em> Not found in database
      </div>`;
    }
    
    output += '</div>';
    
    // Show interaction result
    if (result) {
      output += `<div style="background: #fff5f5; padding: 15px; border-radius: 8px; border-left: 4px solid #f56565;">
        <strong>⚠️ Interaction Found</strong><br>
        ${result.message}
      </div>`;
    } else {
      output += `<div style="background: #f0fff4; padding: 15px; border-radius: 8px; border-left: 4px solid #48bb78;">
        <strong>✅ No Known Interaction</strong><br>
        No known interactions found between ${drugA} and ${drugB}.
      </div>`;
    }
    
    showResult("interactionResult", output, result ? 'error' : 'success');
  });
}

function setReminder() {
  const drug = document.getElementById("reminderDrug").value.trim();
  const time = document.getElementById("reminderTime").value;
  
  if (!drug || !time) {
    showResult("reminderStatus", "Please enter both drug name and time.", "error");
    return;
  }

  // Display drug image
  displayDrugImage('reminderImageContainer', drug, 'small');

  const now = new Date();
  const [h, m] = time.split(":");
  const reminderTime = new Date();
  reminderTime.setHours(h, m, 0);

  const delay = reminderTime - now;

  if (delay > 0) {
    const timeString = reminderTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    showResult("reminderStatus", 
      `<strong>⏰ Reminder Set!</strong><br>You'll be reminded to take <strong>${drug}</strong> at ${timeString}.`, 
      'success'
    );
    
    setTimeout(() => {
      // Check if browser supports notifications
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('MediScan AI Reminder', {
          body: `Time to take: ${drug}`,
          icon: '/favicon.ico'
        });
      } else {
        alert(`⏰ Time to take: ${drug}`);
      }
    }, delay);
  } else {
    showResult("reminderStatus", "Please enter a future time.", "error");
  }
}



// --- Autocomplete Feature ---
function setupAutocomplete(inputId, drugList) {
  const input = document.getElementById(inputId);
  let dropdown;

  input.addEventListener('input', function() {
    const value = this.value.trim().toLowerCase();
    closeDropdown();
    if (!value) return;
    const matches = drugList.filter(d => d.name.toLowerCase().includes(value));
    if (matches.length === 0) return;
    dropdown = document.createElement('div');
    dropdown.className = 'autocomplete-dropdown';
    matches.forEach(drug => {
      const item = document.createElement('div');
      item.className = 'autocomplete-item';
      item.textContent = drug.name;
      item.onclick = () => {
        input.value = drug.name;
        closeDropdown();
        input.dispatchEvent(new Event('input'));
      };
      dropdown.appendChild(item);
    });
    input.parentNode.appendChild(dropdown);
  });

  input.addEventListener('blur', () => setTimeout(closeDropdown, 150));

  function closeDropdown() {
    if (dropdown) {
      dropdown.remove();
      dropdown = null;
    }
  }
}

document.addEventListener('DOMContentLoaded', function() {
  setupAutocomplete('verifyInput', drugDatabase);
  setupAutocomplete('drugA', drugDatabase);
  setupAutocomplete('drugB', drugDatabase);
  setupAutocomplete('reminderDrug', drugDatabase);
  setupAutocomplete('interactionDrugA', drugDatabase);
  setupAutocomplete('interactionDrugB', drugDatabase);
  setupAutocomplete('scheduleDrug', drugDatabase);
  setupAutocomplete('trackDrug', drugDatabase);
  setupAutocomplete('priceDrug', drugDatabase);
  setupAutocomplete('emergencyDrug', drugDatabase);
  setupAutocomplete('alternativeDrug', drugDatabase);
  
  // Setup real-time image display for drug inputs
  setupDrugImageDisplay('verifyInput', 'verifyImageContainer');
  setupDrugImageDisplay('drugA', 'interactionImageContainer');
  setupDrugImageDisplay('drugB', 'interactionImageContainer');
  setupDrugImageDisplay('reminderDrug', 'reminderImageContainer');
  setupDrugImageDisplay('interactionDrugA', 'visualizerImageContainer');
  setupDrugImageDisplay('interactionDrugB', 'visualizerImageContainer');
  setupDrugImageDisplay('scheduleDrug', 'scheduleImageContainer');
  setupDrugImageDisplay('trackDrug', 'sideEffectImageContainer');
  setupDrugImageDisplay('priceDrug', 'priceImageContainer');
  setupDrugImageDisplay('emergencyDrug', 'emergencyImageContainer');
  setupDrugImageDisplay('alternativeDrug', 'alternativesImageContainer');
  
  setupDarkMode();
  setupChatInput();
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
  
  // Add enter key support for inputs
  const inputs = document.querySelectorAll('input[type="text"]');
  inputs.forEach(input => {
    input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        const section = this.closest('section');
        const button = section.querySelector('button');
        if (button) button.click();
      }
    });
  });
});

// Function to setup real-time drug image display
function setupDrugImageDisplay(inputId, imageContainerId) {
  const input = document.getElementById(inputId);
  const imageContainer = document.getElementById(imageContainerId);
  
  if (!input || !imageContainer) return;
  
  input.addEventListener('input', function() {
    const drugName = this.value.trim();
    if (drugName) {
      displayDrugImage(imageContainerId, drugName, 'small');
    } else {
      imageContainer.style.display = 'none';
    }
  });
  
  // Also show image when input loses focus (in case user typed and clicked away)
  input.addEventListener('blur', function() {
    const drugName = this.value.trim();
    if (drugName) {
      displayDrugImage(imageContainerId, drugName, 'small');
    }
  });
}

// AI Chatbot System
let chatHistory = [];
let conversationContext = {};

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  
  if (!message) return;
  
  // Add user message to chat
  addMessageToChat('user', message);
  input.value = '';
  
  // Show typing indicator
  showTypingIndicator();
  
  // Process message and generate response
  setTimeout(() => {
    hideTypingIndicator();
    const response = processChatMessage(message);
    addMessageToChat('bot', response);
  }, 1000 + Math.random() * 2000); // Random delay for realistic feel
}

function addMessageToChat(sender, content) {
  const chatMessages = document.getElementById('chatMessages');
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${sender}-message`;
  
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  messageDiv.innerHTML = `
    <div class="message-content">${content}</div>
    <div class="message-time">${time}</div>
  `;
  
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  
  // Store in history
  chatHistory.push({ sender, content, timestamp: new Date() });
  
  // Add quick replies for bot messages (but not for the initial greeting)
  if (sender === 'bot' && chatHistory.length > 1) {
    addQuickReplies();
  }
}

function addQuickReplies() {
  const chatMessages = document.getElementById('chatMessages');
  const quickRepliesDiv = document.createElement('div');
  quickRepliesDiv.className = 'message bot-message';
  quickRepliesDiv.id = 'quickReplies';
  
  const quickReplies = [
    'Check drug interactions',
    'Side effects help',
    'Dosage questions',
    'Medication timing',
    'Safety concerns'
  ];
  
  quickRepliesDiv.innerHTML = `
    <div class="quick-replies">
      ${quickReplies.map(reply => `<span class="quick-reply" onclick="sendQuickReply('${reply}')">${reply}</span>`).join('')}
    </div>
  `;
  
  chatMessages.appendChild(quickRepliesDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendQuickReply(reply) {
  // Remove quick replies
  const quickReplies = document.getElementById('quickReplies');
  if (quickReplies) {
    quickReplies.remove();
  }
  
  // Send the quick reply
  const input = document.getElementById('chatInput');
  input.value = reply;
  sendChatMessage();
}

function showTypingIndicator() {
  const chatMessages = document.getElementById('chatMessages');
  const typingDiv = document.createElement('div');
  typingDiv.className = 'message bot-message';
  typingDiv.id = 'typingIndicator';
  
  typingDiv.innerHTML = `
    <div class="typing-indicator">
      <div class="typing-dots">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;
  
  chatMessages.appendChild(typingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
  const typingIndicator = document.getElementById('typingIndicator');
  if (typingIndicator) {
    typingIndicator.remove();
  }
}

function processChatMessage(message) {
  const lowerMessage = message.toLowerCase();
  
  // Extract medications mentioned
  const medications = extractMedicationsFromText(message);
  
  // Extract symptoms
  const symptoms = extractSymptomsFromText(message);
  
  // Determine intent
  const intent = determineIntent(lowerMessage);
  
  // Generate response based on intent and context
  return generateAIResponse(intent, medications, symptoms, message);
}

function extractMedicationsFromText(text) {
  const lowerText = text.toLowerCase();
  const foundMedications = [];
  
  drugDatabase.forEach(drug => {
    if (lowerText.includes(drug.name.toLowerCase())) {
      foundMedications.push(drug);
    }
  });
  
  return foundMedications;
}

function extractSymptomsFromText(text) {
  const lowerText = text.toLowerCase();
  const commonSymptoms = [
    'headache', 'nausea', 'dizziness', 'fatigue', 'pain', 'fever',
    'cough', 'rash', 'swelling', 'bleeding', 'stomach pain', 'diarrhea',
    'constipation', 'insomnia', 'anxiety', 'depression', 'palpitations',
    'shortness of breath', 'chest pain', 'back pain', 'joint pain'
  ];
  
  return commonSymptoms.filter(symptom => lowerText.includes(symptom));
}

function determineIntent(message) {
  if (message.includes('interaction') || message.includes('mix') || message.includes('together')) {
    return 'interaction';
  } else if (message.includes('side effect') || message.includes('symptom') || message.includes('feel')) {
    return 'side_effects';
  } else if (message.includes('dose') || message.includes('dosage') || message.includes('how much')) {
    return 'dosage';
  } else if (message.includes('time') || message.includes('when') || message.includes('schedule')) {
    return 'timing';
  } else if (message.includes('miss') || message.includes('forgot') || message.includes('skip')) {
    return 'missed_dose';
  } else if (message.includes('alcohol') || message.includes('drink') || message.includes('food')) {
    return 'lifestyle';
  } else if (message.includes('safe') || message.includes('dangerous') || message.includes('risk')) {
    return 'safety';
  } else if (message.includes('help') || message.includes('what can you do')) {
    return 'help';
  } else {
    return 'general';
  }
}

function generateAIResponse(intent, medications, symptoms, originalMessage) {
  let response = '';
  
  switch (intent) {
    case 'interaction':
      if (medications.length >= 2) {
        const drugA = medications[0].name;
        const drugB = medications[1].name;
        const interaction = interactionDatabase.find(i => 
          i.pair.includes(drugA.toLowerCase()) && i.pair.includes(drugB.toLowerCase())
        );
        
        if (interaction) {
          response = `⚠️ <strong>Drug Interaction Found:</strong><br>${interaction.message}<br><br>I recommend consulting your doctor before taking these medications together.`;
        } else {
          response = `✅ <strong>No Known Interaction:</strong><br>I don't find any known interactions between ${drugA} and ${drugB}. However, it's always best to consult your healthcare provider.`;
        }
      } else {
        response = `I can help you check for drug interactions. Please tell me which medications you're concerned about mixing.`;
      }
      break;
      
    case 'side_effects':
      if (medications.length > 0) {
        const drug = medications[0];
        response = `📋 <strong>Side Effects for ${drug.name}:</strong><br>${drug.sideEffects.join(', ')}<br><br>If you're experiencing any of these symptoms, contact your doctor.`;
      } else if (symptoms.length > 0) {
        response = `I see you mentioned: ${symptoms.join(', ')}. These could be side effects of medications. Could you tell me what medications you're currently taking?`;
      } else {
        response = `I can help you learn about medication side effects. Please tell me which medication you're asking about.`;
      }
      break;
      
    case 'dosage':
      if (medications.length > 0) {
        const drug = medications[0];
        response = `💊 <strong>Dosage Information for ${drug.name}:</strong><br>Maximum dose: ${drug.maxDose}<br><br>Always follow your doctor's prescription. Never exceed the recommended dose.`;
      } else {
        response = `I can provide dosage information. Please tell me which medication you're asking about.`;
      }
      break;
      
    case 'timing':
      response = `⏰ <strong>Medication Timing Tips:</strong><br>
      • Take medications at the same time each day<br>
      • Some medications work better with food, others on an empty stomach<br>
      • Set reminders on your phone or use a pill organizer<br>
      • Ask your pharmacist about specific timing for your medications`;
      break;
      
    case 'missed_dose':
      response = `🔄 <strong>Missed Dose Guidelines:</strong><br>
      • If you miss a dose, take it as soon as you remember<br>
      • If it's almost time for your next dose, skip the missed dose<br>
      • Never double up on doses unless specifically instructed<br>
      • Contact your doctor if you're unsure what to do`;
      break;
      
    case 'lifestyle':
      if (originalMessage.toLowerCase().includes('alcohol')) {
        response = `🍷 <strong>Alcohol and Medications:</strong><br>
        • Many medications interact with alcohol<br>
        • Alcohol can increase side effects of medications<br>
        • Some medications (like antibiotics) may not work properly with alcohol<br>
        • Always check with your doctor or pharmacist about alcohol use`;
      } else {
        response = `I can help with lifestyle questions about medications. What specific concern do you have?`;
      }
      break;
      
    case 'safety':
      response = `🛡️ <strong>Medication Safety:</strong><br>
      • Always read the medication label and instructions<br>
      • Keep medications in their original containers<br>
      • Store medications properly (cool, dry place)<br>
      • Never share medications with others<br>
      • Dispose of expired medications properly`;
      break;
      
    case 'help':
      response = `🤖 <strong>I can help you with:</strong><br>
      • Drug interactions and safety<br>
      • Side effects and symptoms<br>
      • Dosage and timing questions<br>
      • Medication reminders and scheduling<br>
      • General health advice<br><br>
      Just ask me anything about your medications!`;
      break;
      
    default:
      if (medications.length > 0) {
        const drug = medications[0];
        response = `💊 <strong>About ${drug.name}:</strong><br>
        Use: ${drug.use}<br>
        Max Dose: ${drug.maxDose}<br>
        Side Effects: ${drug.sideEffects.join(', ')}<br><br>
        Is there something specific you'd like to know about this medication?`;
      } else {
        response = `I'm here to help with your medication questions! You can ask me about:<br>
        • Drug interactions<br>
        • Side effects<br>
        • Dosage information<br>
        • Timing and scheduling<br>
        • Safety concerns<br><br>
        What would you like to know?`;
      }
  }
  
  // Add safety disclaimer
  response += `<br><br><small>⚠️ <strong>Disclaimer:</strong> This information is for educational purposes only. Always consult your healthcare provider for medical advice.</small>`;
  
  return response;
}

// Setup chat input event listeners
function setupChatInput() {
  const chatInput = document.getElementById('chatInput');
  const sendButton = document.getElementById('sendButton');
  
  if (chatInput && sendButton) {
    // Send on Enter key
    chatInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        sendChatMessage();
      }
    });
    
    // Enable/disable send button based on input
    chatInput.addEventListener('input', function() {
      sendButton.disabled = !this.value.trim();
    });
  }
}

// --- Dark Mode Toggle ---
function setupDarkMode() {
  const toggle = document.createElement('button');
  toggle.textContent = '🌙 Dark Mode';
  toggle.className = 'dark-mode-toggle';
  toggle.onclick = () => {
    document.body.classList.toggle('dark-mode');
    toggle.textContent = document.body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
  };
  document.body.appendChild(toggle);
}

// --- Recent Drugs ---
let recentDrugs = [];
function addRecentDrug(drugName) {
  if (!recentDrugs.includes(drugName)) {
    recentDrugs.unshift(drugName);
    if (recentDrugs.length > 8) recentDrugs.pop();
    renderRecentDrugs();
  }
}
function renderRecentDrugs() {
  const container = document.getElementById('recentDrugs');
  if (!container) return;
  if (recentDrugs.length === 0) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = `<div class='recent-drugs-title'>Recently Searched</div><div class='recent-drug-list'>${recentDrugs.map(name => `<span class='recent-drug-item' onclick='fillDrugInput("${name}")'>${name}</span>`).join('')}</div>`;
}
window.fillDrugInput = function(name) {
  const input = document.getElementById('verifyInput');
  input.value = name;
  input.focus();
  input.dispatchEvent(new Event('input'));
};

// --- Modal Logic ---
function showDrugModal(drug) {
  const modal = document.getElementById('drugDetailsModal');
  const content = document.getElementById('modalDrugContent');
  let sideEffectsHtml = '';
  if (drug.sideEffects && drug.sideEffects.length > 0) {
    sideEffectsHtml = `<ul style='margin:8px 0 0 0;padding-left:18px;'>${drug.sideEffects.map(e => `<li>${e}</li>`).join('')}</ul>`;
  }
  let doseInputHtml = '';
  if (drug.maxDose && drug.maxDose.match(/\d/)) {
    doseInputHtml = `<div style='margin-top:12px;'>
      <label for='doseInput' style='font-weight:500;'>How much did you take today? </label>
      <input id='doseInput' type='number' min='0' style='width:80px;padding:4px 6px;margin-left:6px;'>
      <span id='doseUnit' style='font-size:13px;color:#888;'>${drug.maxDose.replace(/[^a-zA-Z]+/g, ' ').replace(/per.*/, '').trim()}</span>
      <div id='doseWarning' style='color:#e53e3e;font-weight:600;margin-top:6px;display:none;'></div>
    </div>`;
  }
  content.innerHTML = `<div class='drug-card'>
    <img src='${drug.image || ''}' alt='${drug.name}'>
    <div class='card-title'>${drug.name}</div>
    <div class='card-use'>${drug.use}</div>
    <div style='margin-top:8px;'><strong>Maximum Safe Dose:</strong> ${drug.maxDose || 'As prescribed'}</div>
    <div style='margin-top:8px;'><strong>Possible Side Effects:</strong> ${sideEffectsHtml || 'See your doctor for details.'}</div>
    ${doseInputHtml}
  </div>`;
  modal.style.display = 'block';
  // Dose checker logic
  if (doseInputHtml) {
    const doseInput = document.getElementById('doseInput');
    const doseWarning = document.getElementById('doseWarning');
    doseInput.addEventListener('input', function() {
      const entered = parseFloat(this.value);
      const max = parseFloat((drug.maxDose||'').replace(/[^\d.]+/g, ''));
      if (!isNaN(entered) && !isNaN(max) && entered > max) {
        doseWarning.style.display = 'block';
        doseWarning.innerHTML = `⚠️ <strong>Warning:</strong> You have exceeded the maximum safe dose!<br><strong>Possible Side Effects:</strong> <ul style='margin:4px 0 0 16px;'>${(drug.sideEffects||[]).map(e => `<li>${e}</li>`).join('')}</ul>`;
      } else {
        doseWarning.style.display = 'none';
        doseWarning.innerHTML = '';
      }
    });
  }
}
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('closeModal').onclick = function() {
    document.getElementById('drugDetailsModal').style.display = 'none';
  };
  window.onclick = function(event) {
    if (event.target === document.getElementById('drugDetailsModal')) {
      document.getElementById('drugDetailsModal').style.display = 'none';
    }
  };
});

// --- Feedback/Rating ---
function feedbackButtons(drug) {
  return `<div style='margin-top:12px;text-align:center;'>
    <span style='font-size:18px;'>Was this advice helpful?</span><br>
    <button class='feedback-btn' onclick='rateAdvice("${drug}",true)'>👍</button>
    <button class='feedback-btn' onclick='rateAdvice("${drug}",false)'>👎</button>
    <span id='feedbackMsg'></span>
  </div>`;
}
window.rateAdvice = function(drug, isUp) {
  const msg = document.getElementById('feedbackMsg');
  msg.textContent = isUp ? 'Thank you for your feedback!' : 'We appreciate your feedback!';
  setTimeout(() => { msg.textContent = ''; }, 2000);
};

// --- New Feature Data Structures ---
let medicationSchedule = [];
let sideEffectHistory = [];
let healthProfile = {
  conditions: [],
  allergies: []
};



// --- 1. Drug Interaction Visualizer ---
function visualizeInteraction() {
  const drugA = document.getElementById("interactionDrugA").value.trim();
  const drugB = document.getElementById("interactionDrugB").value.trim();
  
  if (!drugA || !drugB) {
    showResult("interactionVisualizer", "Please enter both drug names.", "error");
    return;
  }

  showLoading("interactionVisualizer");
  
  simulateLoading(() => {
    const a = drugA.toLowerCase(), b = drugB.toLowerCase();
    const result = interactionDatabase.find(i => i.pair.includes(a) && i.pair.includes(b));
    
    // Display drug images
    const imageContainer = document.getElementById('visualizerImageContainer');
    const drugADetails = drugDatabase.find(d => d.name.toLowerCase() === a);
    const drugBDetails = drugDatabase.find(d => d.name.toLowerCase() === b);
    
    if (drugADetails && drugBDetails) {
      imageContainer.innerHTML = `
        <div style="display: flex; justify-content: center; gap: 20px; align-items: center;">
          ${createDrugImage(drugADetails.name, 'small')}
          <span style="font-size: 24px; color: #667eea;">⚡</span>
          ${createDrugImage(drugBDetails.name, 'small')}
        </div>
      `;
      imageContainer.style.display = 'block';
    } else {
      imageContainer.style.display = 'none';
    }
    
    let riskLevel = "low";
    let riskClass = "risk-low";
    let riskText = "Safe";
    let interactionMessage = "";
    
    if (result) {
      if (result.message.toLowerCase().includes("dangerous") || result.message.toLowerCase().includes("high risk")) {
        riskLevel = "high";
        riskClass = "risk-high";
        riskText = "Dangerous";
        interactionMessage = result.message;
      } else if (result.message.toLowerCase().includes("avoid") || result.message.toLowerCase().includes("risk")) {
        riskLevel = "medium";
        riskClass = "risk-medium";
        riskText = "Caution";
        interactionMessage = result.message;
      } else {
        riskLevel = "low";
        riskClass = "risk-low";
        riskText = "Safe";
        interactionMessage = result.message;
      }
    } else {
      // Generate specific interaction feedback based on drug categories
      const interactionInfo = generateSpecificInteraction(a, b);
      interactionMessage = interactionInfo.message;
      riskLevel = interactionInfo.riskLevel;
      riskClass = interactionInfo.riskClass;
      riskText = interactionInfo.riskText;
    }
    
    const visualHtml = `
      <div class="interaction-visual">
        <div class="drug-circle" style="background: #667eea;">${drugA.toUpperCase()}</div>
        <div class="interaction-arrow">↔</div>
        <div class="drug-circle" style="background: #667eea;">${drugB.toUpperCase()}</div>
      </div>
      <div class="${riskClass}">${riskText}</div>
      <div style="margin-top: 15px;">
        ${interactionMessage}
      </div>
    `;
    
    showResult("interactionVisualizer", visualHtml, riskLevel === 'high' || riskLevel === 'medium' ? 'error' : 'success');
  });
}

function generateSpecificInteraction(drugA, drugB) {
  const drugAName = drugA.charAt(0).toUpperCase() + drugA.slice(1);
  const drugBName = drugB.charAt(0).toUpperCase() + drugB.slice(1);
  
  // Define dangerous substances and poisons that should trigger immediate warnings
  const dangerousSubstances = [
    'poison', 'arsenic', 'cyanide', 'mercury', 'lead', 'cadmium', 'thallium', 'strychnine',
    'ricin', 'botulinum', 'tetrodotoxin', 'aconitine', 'digitalis', 'colchicine', 'warfarin',
    'rat poison', 'antifreeze', 'bleach', 'ammonia', 'chlorine', 'methanol', 'ethylene glycol',
    'carbon monoxide', 'hydrogen sulfide', 'phosphine', 'arsine', 'chlorine gas', 'mustard gas',
    'sarin', 'vx', 'tabun', 'soman', 'cyanogen chloride', 'hydrogen cyanide', 'phosgene',
    'dioxin', 'pcb', 'asbestos', 'benzene', 'formaldehyde', 'vinyl chloride', 'asbestos',
    'pesticide', 'herbicide', 'insecticide', 'rodenticide', 'fungicide', 'algaecide',
    'weed killer', 'roundup', 'glyphosate', 'paraquat', 'diquat', 'atrazine', 'malathion',
    'diazinon', 'chlorpyrifos', 'carbaryl', 'permethrin', 'pyrethrin', 'rotenone',
    'nicotine', 'cocaine', 'heroin', 'methamphetamine', 'fentanyl', 'morphine', 'codeine',
    'oxycodone', 'hydrocodone', 'methadone', 'buprenorphine', 'naloxone', 'naltrexone',
    'alcohol', 'ethanol', 'methanol', 'isopropanol', 'ethylene glycol', 'propylene glycol',
    'acetone', 'toluene', 'xylene', 'benzene', 'hexane', 'heptane', 'octane', 'gasoline',
    'kerosene', 'diesel', 'fuel oil', 'lubricating oil', 'motor oil', 'transmission fluid',
    'brake fluid', 'power steering fluid', 'antifreeze', 'coolant', 'radiator fluid',
    'battery acid', 'sulfuric acid', 'hydrochloric acid', 'nitric acid', 'phosphoric acid',
    'acetic acid', 'citric acid', 'oxalic acid', 'tartaric acid', 'malic acid',
    'sodium hydroxide', 'potassium hydroxide', 'calcium hydroxide', 'magnesium hydroxide',
    'ammonium hydroxide', 'sodium hypochlorite', 'calcium hypochlorite', 'chlorine dioxide',
    'hydrogen peroxide', 'peracetic acid', 'ozone', 'nitrogen dioxide', 'sulfur dioxide',
    'carbon dioxide', 'carbon monoxide', 'hydrogen sulfide', 'ammonia', 'chlorine',
    'fluorine', 'bromine', 'iodine', 'phosphorus', 'sulfur', 'selenium', 'tellurium'
  ];
  
  // Check for dangerous substances first - HIGHEST PRIORITY
  const isDangerousA = dangerousSubstances.some(substance => drugA.toLowerCase().includes(substance));
  const isDangerousB = dangerousSubstances.some(substance => drugB.toLowerCase().includes(substance));
  
  if (isDangerousA || isDangerousB) {
    return {
      message: `🚨 <strong>DANGEROUS COMBINATION!</strong> ${drugAName} and ${drugBName} should NEVER be taken together. One or both substances are potentially toxic or poisonous. <strong>SEEK IMMEDIATE MEDICAL ATTENTION</strong> if you have ingested either substance. Call emergency services immediately.`,
      riskLevel: 'high',
      riskClass: 'risk-high',
      riskText: 'DANGEROUS'
    };
  }
  
  // Define drug categories for better interaction analysis
  const drugCategories = {
    painkillers: ['aspirin', 'paracetamol', 'ibuprofen', 'tramadol'],
    bloodThinners: ['warfarin', 'aspirin', 'clopidogrel'],
    antibiotics: ['amoxicillin', 'azithromycin', 'ciprofloxacin', 'doxycycline'],
    heartMedications: ['lisinopril', 'amlodipine', 'metoprolol', 'atenolol', 'enalapril', 'nifedipine'],
    diabetesMedications: ['metformin', 'insulin'],
    cholesterolMedications: ['atorvastatin', 'simvastatin'],
    stomachMedications: ['omeprazole', 'ranitidine'],
    antidepressants: ['sertraline'],
    thyroidMedications: ['levothyroxine'],
    diuretics: ['hydrochlorothiazide'],
    asthmaMedications: ['albuterol', 'salbutamol'],
    steroids: ['prednisone'],
    antihistamines: ['cetirizine', 'loratadine'],
    supplements: ['folic acid'],
    migraineMedications: ['cafergot'],
    antiarrhythmics: ['amiodarone'],
    anticonvulsants: ['gabapentin']
  };
  
  // Check for specific positive interactions first
  const positiveInteractions = {
    'aspirin': {
      'metformin': '✅ <strong>Positive Interaction:</strong> Aspirin and Metformin can be taken together safely. Aspirin may help reduce cardiovascular risk in diabetic patients.',
      'atorvastatin': '✅ <strong>Positive Interaction:</strong> Aspirin and Atorvastatin work well together for cardiovascular protection. This combination is commonly prescribed.',
      'lisinopril': '✅ <strong>Positive Interaction:</strong> Aspirin and Lisinopril can be safely combined. This combination helps protect against heart disease.',
      'metoprolol': '✅ <strong>Positive Interaction:</strong> Aspirin and Metoprolol are often prescribed together for heart protection.',
      'amlodipine': '✅ <strong>Positive Interaction:</strong> Aspirin and Amlodipine can be taken together safely for cardiovascular health.',
      'omeprazole': '✅ <strong>Positive Interaction:</strong> Aspirin and Omeprazole can be safely combined. Omeprazole helps protect the stomach from aspirin irritation.',
      'paracetamol': '✅ <strong>Positive Interaction:</strong> Aspirin and Paracetamol can be taken together safely for pain relief.',
      'tramadol': '✅ <strong>Positive Interaction:</strong> Aspirin and Tramadol can be taken together safely for pain relief.'
    },
    'metformin': {
      'atorvastatin': '✅ <strong>Positive Interaction:</strong> Metformin and Atorvastatin work well together for managing diabetes and cholesterol.',
      'lisinopril': '✅ <strong>Positive Interaction:</strong> Metformin and Lisinopril can be safely combined for diabetes and blood pressure management.',
      'aspirin': '✅ <strong>Positive Interaction:</strong> Metformin and Aspirin can be taken together safely. Aspirin may help reduce cardiovascular risk in diabetic patients.',
      'omeprazole': '✅ <strong>Positive Interaction:</strong> Metformin and Omeprazole can be safely combined.',
      'paracetamol': '✅ <strong>Positive Interaction:</strong> Metformin and Paracetamol can be taken together safely for pain relief.',
      'metoprolol': '✅ <strong>Positive Interaction:</strong> Metformin and Metoprolol can be safely combined.',
      'amlodipine': '✅ <strong>Positive Interaction:</strong> Metformin and Amlodipine can be safely combined.'
    },
    'tramadol': {
      'omeprazole': '✅ <strong>Positive Interaction:</strong> Tramadol and Omeprazole can be safely combined.',
      'paracetamol': '✅ <strong>Positive Interaction:</strong> Tramadol and Paracetamol can be taken together safely for pain relief.',
      'aspirin': '✅ <strong>Positive Interaction:</strong> Tramadol and Aspirin can be taken together safely for pain relief.'
    }
  };
  
  // Check for specific positive interactions
  if (positiveInteractions[drugA] && positiveInteractions[drugA][drugB]) {
    return {
      message: positiveInteractions[drugA][drugB],
      riskLevel: 'low',
      riskClass: 'risk-low',
      riskText: 'Safe'
    };
  }
  if (positiveInteractions[drugB] && positiveInteractions[drugB][drugA]) {
    return {
      message: positiveInteractions[drugB][drugA],
      riskLevel: 'low',
      riskClass: 'risk-low',
      riskText: 'Safe'
    };
  }
  
  // Analyze drug categories for potential interactions
  const drugACategory = getDrugCategory(drugA, drugCategories);
  const drugBCategory = getDrugCategory(drugB, drugCategories);
  
  // Check for category-based interactions
  if (drugACategory === 'bloodThinners' && drugBCategory === 'painkillers') {
    return {
      message: `⚠️ <strong>Caution Required:</strong> ${drugAName} (blood thinner) and ${drugBName} (painkiller) may interact. Blood thinners can increase bleeding risk when combined with certain painkillers. Monitor for unusual bruising or bleeding.`,
      riskLevel: 'medium',
      riskClass: 'risk-medium',
      riskText: 'Caution'
    };
  }
  
  if (drugACategory === 'painkillers' && drugBCategory === 'bloodThinners') {
    return {
      message: `⚠️ <strong>Caution Required:</strong> ${drugAName} (painkiller) and ${drugBName} (blood thinner) may interact. Painkillers can increase bleeding risk when combined with blood thinners. Monitor for unusual bruising or bleeding.`,
      riskLevel: 'medium',
      riskClass: 'risk-medium',
      riskText: 'Caution'
    };
  }
  
  if (drugACategory === 'antibiotics' && drugBCategory === 'stomachMedications') {
    return {
      message: `💡 <strong>Timing Important:</strong> ${drugAName} (antibiotic) and ${drugBName} (stomach medication) can be taken together, but timing matters. Take antibiotics 2 hours before or after stomach medications for optimal absorption.`,
      riskLevel: 'low',
      riskClass: 'risk-low',
      riskText: 'Safe'
    };
  }
  
  if (drugACategory === 'stomachMedications' && drugBCategory === 'antibiotics') {
    return {
      message: `💡 <strong>Timing Important:</strong> ${drugAName} (stomach medication) and ${drugBName} (antibiotic) can be taken together, but timing matters. Take antibiotics 2 hours before or after stomach medications for optimal absorption.`,
      riskLevel: 'low',
      riskClass: 'risk-low',
      riskText: 'Safe'
    };
  }
  
  if (drugACategory === 'heartMedications' && drugBCategory === 'heartMedications') {
    return {
      message: `✅ <strong>Cardiovascular Combination:</strong> ${drugAName} and ${drugBName} are both heart medications that can often be safely combined under medical supervision. This combination is commonly prescribed for comprehensive cardiovascular protection.`,
      riskLevel: 'low',
      riskClass: 'risk-low',
      riskText: 'Safe'
    };
  }
  
  if (drugACategory === 'diabetesMedications' && drugBCategory === 'diabetesMedications') {
    return {
      message: `✅ <strong>Diabetes Management:</strong> ${drugAName} and ${drugBName} are both diabetes medications that can be safely combined. This combination helps provide comprehensive blood sugar control.`,
      riskLevel: 'low',
      riskClass: 'risk-low',
      riskText: 'Safe'
    };
  }
  
  if (drugACategory === 'painkillers' && drugBCategory === 'painkillers') {
    return {
      message: `⚠️ <strong>Pain Management:</strong> ${drugAName} and ${drugBName} are both painkillers. While some combinations are safe, others may increase side effects. Consult your healthcare provider for proper dosing and timing.`,
      riskLevel: 'medium',
      riskClass: 'risk-medium',
      riskText: 'Caution'
    };
  }
  
  // Default response based on drug types
  if (drugACategory === 'antibiotics' || drugBCategory === 'antibiotics') {
    return {
      message: `💊 <strong>Antibiotic Combination:</strong> ${drugAName} and ${drugBName} can generally be taken together. Antibiotics typically don't interact significantly with other medications, but always follow your doctor's instructions for timing and dosing.`,
      riskLevel: 'low',
      riskClass: 'risk-low',
      riskText: 'Safe'
    };
  }
  
  if (drugACategory === 'supplements' || drugBCategory === 'supplements') {
    return {
      message: `🌿 <strong>Supplement Combination:</strong> ${drugAName} and ${drugBName} can usually be taken together safely. Supplements generally have minimal interactions, but monitor for any unusual effects.`,
      riskLevel: 'low',
      riskClass: 'risk-low',
      riskText: 'Safe'
    };
  }
  
  // Generic but informative response
  return {
    message: `💡 <strong>Medication Combination:</strong> ${drugAName} and ${drugBName} can generally be taken together safely. However, individual factors like age, health conditions, and other medications may affect this. Always consult your healthcare provider for personalized advice and monitor for any unusual symptoms.`,
    riskLevel: 'low',
    riskClass: 'risk-low',
    riskText: 'Safe'
  };
}

function getDrugCategory(drugName, categories) {
  for (const [category, drugs] of Object.entries(categories)) {
    if (drugs.includes(drugName)) {
      return category;
    }
  }
  return 'other';
}



// --- 2. Medication Schedule Planner ---
function addToSchedule() {
  const drug = document.getElementById("scheduleDrug").value.trim();
  const time = document.getElementById("scheduleTime").value;
  const frequency = document.getElementById("scheduleFrequency").value;
  
  if (!drug || !time) {
    showResult("scheduleResult", "Please enter drug name and time.", "error");
    return;
  }

  // Display drug image
  displayDrugImage('scheduleImageContainer', drug, 'small');

  const scheduleItem = {
    drug: drug,
    time: time,
    frequency: frequency,
    id: Date.now()
  };
  
  medicationSchedule.push(scheduleItem);
  renderSchedule();
  
  showResult("scheduleResult", 
    `<strong>✅ Added to Schedule!</strong><br>${drug} - ${time} (${frequency})`, 
    'success'
  );
}

function renderSchedule() {
  const container = document.getElementById("scheduleCalendar");
  if (!container) return;
  
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  
  let calendarHtml = '<h3>This Month\'s Schedule</h3>';
  
  for (let day = 1; day <= daysInMonth; day++) {
    const hasMedication = medicationSchedule.some(item => 
      item.frequency === 'daily' || 
      (item.frequency === 'twice' && day % 2 === 1) ||
      (item.frequency === 'three' && day % 3 === 1) ||
      (item.frequency === 'weekly' && day % 7 === 1)
    );
    
    calendarHtml += `<span class="calendar-day ${hasMedication ? 'has-medication' : ''}" title="Day ${day}">${day}</span>`;
  }
  
  calendarHtml += '<div style="margin-top: 15px;"><strong>Current Schedule:</strong><ul>';
  medicationSchedule.forEach(item => {
    calendarHtml += `<li>${item.drug} - ${item.time} (${item.frequency})</li>`;
  });
  calendarHtml += '</ul></div>';
  
  container.innerHTML = calendarHtml;
}

// --- 3. Side Effect Tracker ---
function updateSideEffectOptions() {
  const drugInput = document.getElementById("trackDrug").value.trim();
  const sideEffectSelect = document.getElementById("sideEffectType");
  const customInput = document.getElementById("customSideEffect");
  
  // Clear current options
  sideEffectSelect.innerHTML = '<option value="">Select a drug first...</option>';
  
  if (!drugInput) {
    customInput.style.display = 'none';
    // Hide image container
    document.getElementById('sideEffectImageContainer').style.display = 'none';
    return;
  }
  
  // Find the drug in our database
  const drugLower = drugInput.toLowerCase();
  const foundDrug = drugDatabase.find(d => d.name.toLowerCase() === drugLower);
  
  if (foundDrug) {
    // Display drug image
    displayDrugImage('sideEffectImageContainer', foundDrug.name, 'small');
    
    // Get side effects for this specific drug from the database
    const sideEffects = foundDrug.sideEffects || [];
    
    // Add specific side effects for this drug
    sideEffects.forEach(effect => {
      const option = document.createElement('option');
      option.value = effect;
      option.textContent = effect;
      sideEffectSelect.appendChild(option);
    });
    
    // Add "Other" option
    const otherOption = document.createElement('option');
    otherOption.value = 'other';
    otherOption.textContent = 'Other (custom)';
    sideEffectSelect.appendChild(otherOption);
    
    // Show success message with side effects info
    showResult("sideEffectResult", 
      `<strong>✅ Drug Found!</strong><br>${foundDrug.name}: ${foundDrug.use}<br><strong>Known Side Effects:</strong> ${sideEffects.join(', ')}<br><small>Select a side effect from the dropdown above or choose "Other" for a custom entry.</small>`, 
      'success'
    );
  } else {
    // Hide image container if drug not found
    document.getElementById('sideEffectImageContainer').style.display = 'none';
    
    // Drug not found, show generic options
    const genericEffects = [
      "Nausea",
      "Headache", 
      "Dizziness",
      "Fatigue",
      "Rash",
      "Stomach pain",
      "Diarrhea",
      "Allergic reaction"
    ];
    
    genericEffects.forEach(effect => {
      const option = document.createElement('option');
      option.value = effect;
      option.textContent = effect;
      sideEffectSelect.appendChild(option);
    });
    
    const otherOption = document.createElement('option');
    otherOption.value = 'other';
    otherOption.textContent = 'Other (custom)';
    sideEffectSelect.appendChild(otherOption);
    
    showResult("sideEffectResult", 
      `<strong>⚠️ Drug Not Found</strong><br>Showing generic side effects. Please consult your doctor for specific information about ${drugInput}.`, 
      'error'
    );
  }
}

function toggleCustomSideEffect() {
  const sideEffectSelect = document.getElementById("sideEffectType");
  const customInput = document.getElementById("customSideEffect");
  
  if (sideEffectSelect.value === 'other') {
    customInput.style.display = 'block';
    customInput.focus();
  } else {
    customInput.style.display = 'none';
    customInput.value = '';
  }
}

function logSideEffect() {
  const drug = document.getElementById("trackDrug").value.trim();
  const effectType = document.getElementById("sideEffectType").value;
  const customEffect = document.getElementById("customSideEffect").value.trim();
  
  if (!drug) {
    showResult("sideEffectResult", "Please enter a drug name.", "error");
    return;
  }

  const effect = effectType === 'other' ? customEffect : effectType;
  if (!effect) {
    showResult("sideEffectResult", "Please select or enter a side effect.", "error");
    return;
  }

  const sideEffectEntry = {
    drug: drug,
    effect: effect,
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString()
  };
  
  sideEffectHistory.push(sideEffectEntry);
  renderSideEffectHistory();
  
  showResult("sideEffectResult", 
    `<strong>✅ Side Effect Logged!</strong><br>${drug}: ${effect}`, 
    'success'
  );
}

function renderSideEffectHistory() {
  const container = document.getElementById("sideEffectHistory");
  if (!container) return;
  
  if (sideEffectHistory.length === 0) {
    container.innerHTML = '<p>No side effects logged yet.</p>';
    return;
  }
  
  let historyHtml = '<h3>Side Effect History</h3>';
  sideEffectHistory.forEach(entry => {
    historyHtml += `
      <div class="history-item">
        <strong>${entry.drug}</strong> - ${entry.effect}<br>
        <small>${entry.date} at ${entry.time}</small>
      </div>
    `;
  });
  
  container.innerHTML = historyHtml;
}

// --- 4. Drug Price Comparison ---
function comparePrices() {
  const drug = document.getElementById("priceDrug").value.trim();
  
  if (!drug) {
    showResult("priceResult", "Please enter a drug name.", "error");
    return;
  }

  showLoading("priceResult");
  
  simulateLoading(() => {
    const drugLower = drug.toLowerCase();
    const foundDrug = drugDatabase.find(d => d.name.toLowerCase() === drugLower);
    
    if (foundDrug && foundDrug.price) {
      // Display drug image
      displayDrugImage('priceImageContainer', foundDrug.name, 'medium');
      
      const brandPrice = foundDrug.price;
      const genericPrice = Math.round(brandPrice * 0.7 * 100) / 100; // Generic is typically 30% cheaper
      const savings = Math.round((brandPrice - genericPrice) * 100) / 100;
      const savingsPercent = Math.round((savings / brandPrice) * 100);
      
      const priceHtml = `
        <div class="price-card">
          <div class="price-header">Brand Name</div>
          <div class="price-value">₵${brandPrice.toFixed(2)}</div>
        </div>
        <div class="price-card">
          <div class="price-header">Generic Version</div>
          <div class="price-value">₵${genericPrice.toFixed(2)}</div>
          <div class="price-savings">Save ₵${savings.toFixed(2)} (${savingsPercent}%) with generic!</div>
        </div>
        <div class="price-note">
          <small>* Prices are estimates. Actual prices may vary by pharmacy and location.</small>
        </div>
      `;
      showResult("priceResult", priceHtml, 'success');
    } else {
      // Hide image container if drug not found
      document.getElementById('priceImageContainer').style.display = 'none';
      showResult("priceResult", 
        `Price information not available for ${drug}. Please consult your pharmacy.`, 
        'error'
      );
    }
  });
}

// --- 5. Emergency Information ---
function showEmergencyInfo() {
  const drug = document.getElementById("emergencyDrug").value.trim();
  
  // Display drug image if provided
  if (drug) {
    displayDrugImage('emergencyImageContainer', drug, 'small');
  } else {
    document.getElementById('emergencyImageContainer').style.display = 'none';
  }
  
  const emergencyHtml = `
    <div class="emergency-card">
      <h3>🚨 Emergency Contacts</h3>
      <div class="emergency-number">911</div>
      <p><strong>Poison Control:</strong> 1-800-222-1222</p>
      <p><strong>Emergency Services:</strong> 911</p>
      ${drug ? `<p><strong>Drug:</strong> ${drug}</p>` : ''}
      <p><strong>If overdose suspected:</strong> Call 911 immediately and go to nearest emergency room.</p>
      <p><strong>Bring medication bottle</strong> with you to the hospital.</p>
    </div>
  `;
  
  showResult("emergencyResult", emergencyHtml, 'error');
}

// --- 6. Drug Alternatives Finder ---
function findAlternatives() {
  const drug = document.getElementById("alternativeDrug").value.trim();
  
  if (!drug) {
    showResult("alternativesResult", "Please enter a drug name.", "error");
    return;
  }

  showLoading("alternativesResult");
  
  simulateLoading(() => {
    const drugLower = drug.toLowerCase();
    const alternatives = drugAlternatives[drugLower];
    
    if (alternatives) {
      // Display original drug image
      displayDrugImage('alternativesImageContainer', drug, 'medium');
      
      let alternativesHtml = `<h3>Alternatives to ${drug}</h3>`;
      alternatives.forEach(alt => {
        alternativesHtml += `
          <div class="alternative-card">
            <div class="alternative-name">${alt.name}</div>
            <div class="alternative-info">${alt.info}</div>
          </div>
        `;
      });
      showResult("alternativesResult", alternativesHtml, 'success');
    } else {
      // Hide image container if no alternatives found
      document.getElementById('alternativesImageContainer').style.display = 'none';
      showResult("alternativesResult", 
        `No alternatives found for ${drug}. Please consult your doctor for recommendations.`, 
        'error'
      );
    }
  });
}

// --- 7. Health Profile System ---
function updateHealthProfile() {
  const condition = document.getElementById("medicalCondition").value.trim();
  const allergy = document.getElementById("allergy").value.trim();
  
  if (condition && !healthProfile.conditions.includes(condition)) {
    healthProfile.conditions.push(condition);
  }
  
  if (allergy && !healthProfile.allergies.includes(allergy)) {
    healthProfile.allergies.push(allergy);
  }
  
  renderHealthProfile();
  
  showResult("healthProfileResult", 
    `<strong>✅ Profile Updated!</strong><br>${condition ? `Added condition: ${condition}` : ''}${condition && allergy ? '<br>' : ''}${allergy ? `Added allergy: ${allergy}` : ''}`, 
    'success'
  );
  
  // Clear inputs
  document.getElementById("medicalCondition").value = '';
  document.getElementById("allergy").value = '';
}

function renderHealthProfile() {
  const container = document.getElementById("healthProfileDisplay");
  if (!container) return;
  
  let profileHtml = '<h3>Your Health Profile</h3>';
  
  if (healthProfile.conditions.length > 0) {
    profileHtml += '<div class="profile-item"><strong>Medical Conditions:</strong><ul>';
    healthProfile.conditions.forEach(condition => {
      profileHtml += `<li>${condition}</li>`;
    });
    profileHtml += '</ul></div>';
  }
  
  if (healthProfile.allergies.length > 0) {
    profileHtml += '<div class="profile-item"><strong>Allergies:</strong><ul>';
    healthProfile.allergies.forEach(allergy => {
      profileHtml += `<li>${allergy}</li>`;
    });
    profileHtml += '</ul></div>';
  }
  
  if (healthProfile.conditions.length === 0 && healthProfile.allergies.length === 0) {
    profileHtml += '<p>No health information added yet.</p>';
  }
  
  container.innerHTML = profileHtml;
}

// --- 8. Pharmacy Locator ---
function findPharmacies() {
  const location = document.getElementById("locationInput").value.trim();
  const filter = document.getElementById("pharmacyFilter").value;
  
  if (!location) {
    showResult("pharmacyResult", "Please enter your location.", "error");
    return;
  }

  showLoading("pharmacyResult");
  
  simulateLoading(() => {
    let filteredPharmacies = pharmacyDatabase;
    
    // Apply filters
    if (filter === "campus") {
      filteredPharmacies = pharmacyDatabase.filter(pharmacy => 
        pharmacy.features.includes("campus")
      );
    } else if (filter === "24h") {
      filteredPharmacies = pharmacyDatabase.filter(pharmacy => 
        pharmacy.features.includes("24h")
      );
    } else if (filter === "drive-thru") {
      filteredPharmacies = pharmacyDatabase.filter(pharmacy => 
        pharmacy.features.includes("drive-thru")
      );
    } else if (filter === "hospital") {
      filteredPharmacies = pharmacyDatabase.filter(pharmacy => 
        pharmacy.features.includes("hospital")
      );
    }
    
    if (filteredPharmacies.length === 0) {
      showResult("pharmacyResult", 
        `No pharmacies found matching your criteria in ${location}. Try a different filter or location.`, 
        'error'
      );
      return;
    }
    
    // Sort by distance (closest first)
    filteredPharmacies.sort((a, b) => {
      const distA = parseFloat(a.distance);
      const distB = parseFloat(b.distance);
      return distA - distB;
    });
    
    let resultHtml = `
      <div class="pharmacy-summary">
        <strong>✅ Found ${filteredPharmacies.length} pharmacies near ${location}</strong><br>
        <small>Showing ${filter === "all" ? "all" : filter} pharmacies, sorted by distance</small>
      </div>
    `;
    
    showResult("pharmacyResult", resultHtml, 'success');
    renderPharmacyList(filteredPharmacies);
  });
}

function renderPharmacyList(pharmacies) {
  const container = document.getElementById("pharmacyList");
  if (!container) return;
  
  let pharmacyHtml = '<div class="pharmacy-grid">';
  
  pharmacies.forEach(pharmacy => {
    const featuresHtml = pharmacy.features.map(feature => {
      const icons = {
        "campus": "🎓",
        "24h": "🕐",
        "drive-thru": "🚗",
        "hospital": "🏥"
      };
      return `<span class="feature-badge">${icons[feature] || "✓"} ${feature}</span>`;
    }).join('');
    
    const servicesHtml = pharmacy.services.map(service => 
      `<span class="service-badge">${service}</span>`
    ).join('');
    
    const stars = "⭐".repeat(Math.floor(pharmacy.rating)) + 
                  (pharmacy.rating % 1 >= 0.5 ? "⭐" : "");
    
    pharmacyHtml += `
      <div class="pharmacy-card">
        <div class="pharmacy-header">
          <h3>${pharmacy.name}</h3>
          <div class="pharmacy-rating">
            ${stars} <span class="rating-text">${pharmacy.rating}</span>
          </div>
        </div>
        <div class="pharmacy-address">
          📍 ${pharmacy.address}
        </div>
        <div class="pharmacy-contact">
          📞 <a href="tel:${pharmacy.phone}">${pharmacy.phone}</a>
        </div>
        <div class="pharmacy-hours">
          🕒 ${pharmacy.hours}
        </div>
        <div class="pharmacy-distance">
          📏 ${pharmacy.distance} away
        </div>
        <div class="pharmacy-features">
          ${featuresHtml}
        </div>
        <div class="pharmacy-services">
          <strong>Services:</strong> ${servicesHtml}
        </div>
        <div class="pharmacy-actions">
          <button onclick="callPharmacy('${pharmacy.phone}')" class="action-btn call-btn">📞 Call</button>
          <button onclick="getDirections('${pharmacy.address}')" class="action-btn directions-btn">🗺️ Directions</button>
        </div>
      </div>
    `;
  });
  
  pharmacyHtml += '</div>';
  container.innerHTML = pharmacyHtml;
}

function callPharmacy(phone) {
  if (confirm(`Call ${phone}?`)) {
    window.open(`tel:${phone}`, '_self');
  }
}

function getDirections(address) {
  const encodedAddress = encodeURIComponent(address + ", Ghana");
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  window.open(mapsUrl, '_blank');
}

// --- Drug Lifestyle & Dietary Advice System ---
function getLifestyleAdvice() {
  const drug = document.getElementById("lifestyleDrug").value.trim();
  
  if (!drug) {
    showResult("lifestyleResult", "Please enter a drug name.", "error");
    return;
  }

  // Display drug image
  displayDrugImage("lifestyleImageContainer", drug);
  
  showLoading("lifestyleResult");
  
  simulateLoading(() => {
    const advice = getDrugLifestyleAdvice(drug);
    if (advice) {
      showResult("lifestyleResult", advice, 'success');
    } else {
      showResult("lifestyleResult", 
        `No specific lifestyle advice found for ${drug}. Please consult your healthcare provider for personalized recommendations.`, 
        'error'
      );
    }
  });
}

function getDrugLifestyleAdvice(drugName) {
  const drug = drugName.toLowerCase();
  
  const lifestyleAdvice = {
    // Blood Pressure Medications
    'amlodipine': `
      <h3>🥗 Lifestyle & Dietary Advice for Amlodipine</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Drink 8-10 glasses of water daily</li>
          <li>Stay hydrated, especially in hot weather</li>
          <li>Avoid excessive salt intake</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Follow DASH diet (low sodium, high potassium)</li>
          <li>Eat plenty of fruits and vegetables</li>
          <li>Include whole grains and lean proteins</li>
          <li>Limit processed foods and added sugars</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Grapefruit and grapefruit juice (can increase drug levels)</li>
          <li>Excessive alcohol consumption</li>
          <li>High-sodium foods</li>
          <li>Heavy meals before taking medication</li>
        </ul>
        
        <h4>🏃‍♂️ Exercise</h4>
        <ul>
          <li>Engage in moderate exercise 30 minutes daily</li>
          <li>Walking, swimming, or cycling are excellent</li>
          <li>Monitor blood pressure during exercise</li>
        </ul>
      </div>
    `,
    
    'lisinopril': `
      <h3>🥗 Lifestyle & Dietary Advice for Lisinopril</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Maintain adequate fluid intake</li>
          <li>Monitor for signs of dehydration</li>
          <li>Drink water before, during, and after exercise</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Low-sodium diet (less than 2,300mg daily)</li>
          <li>Increase potassium-rich foods (bananas, spinach, sweet potatoes)</li>
          <li>Eat heart-healthy fats (avocados, nuts, olive oil)</li>
          <li>Include fiber-rich foods</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>High-sodium foods and processed meats</li>
          <li>Excessive alcohol</li>
          <li>Salt substitutes containing potassium</li>
          <li>Heavy meals that may cause dizziness</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Rise slowly from sitting/lying position</li>
          <li>Avoid driving if experiencing dizziness</li>
          <li>Monitor for persistent dry cough</li>
        </ul>
      </div>
    `,
    
    'atenolol': `
      <h3>🥗 Lifestyle & Dietary Advice for Atenolol</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Maintain regular fluid intake</li>
          <li>Avoid excessive caffeine</li>
          <li>Stay hydrated during exercise</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Heart-healthy diet with omega-3 fatty acids</li>
          <li>Include fish, nuts, and seeds</li>
          <li>Eat regular, balanced meals</li>
          <li>Monitor blood sugar if diabetic</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Sudden stopping of medication</li>
          <li>Excessive alcohol consumption</li>
          <li>High-intensity exercise without medical clearance</li>
          <li>Heavy meals that may cause fatigue</li>
        </ul>
        
        <h4>🏃‍♂️ Exercise</h4>
        <ul>
          <li>Start with low-intensity exercise</li>
          <li>Monitor heart rate during activity</li>
          <li>Gradually increase exercise intensity</li>
          <li>Stop if experiencing chest pain or shortness of breath</li>
        </ul>
      </div>
    `,
    
    'metoprolol': `
      <h3>🥗 Lifestyle & Dietary Advice for Metoprolol</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Maintain adequate fluid intake</li>
          <li>Avoid excessive caffeine</li>
          <li>Monitor for signs of dehydration</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Heart-healthy Mediterranean diet</li>
          <li>Include plenty of vegetables and fruits</li>
          <li>Choose lean proteins and whole grains</li>
          <li>Limit saturated and trans fats</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Sudden medication discontinuation</li>
          <li>Excessive alcohol intake</li>
          <li>High-sodium foods</li>
          <li>Heavy meals that may cause fatigue</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Monitor blood pressure regularly</li>
          <li>Report any unusual fatigue or dizziness</li>
          <li>Avoid driving if experiencing side effects</li>
          <li>Keep regular follow-up appointments</li>
        </ul>
      </div>
    `,
    
    // Diabetes Medications
    'metformin': `
      <h3>🥗 Lifestyle & Dietary Advice for Metformin</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Drink plenty of water throughout the day</li>
          <li>Avoid excessive alcohol</li>
          <li>Stay hydrated during exercise</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Low-carbohydrate, high-fiber diet</li>
          <li>Eat regular meals at consistent times</li>
          <li>Include complex carbohydrates (whole grains, legumes)</li>
          <li>Choose lean proteins and healthy fats</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Excessive alcohol consumption</li>
          <li>High-sugar foods and beverages</li>
          <li>Large meals that may cause gastrointestinal upset</li>
          <li>Fasting without medical supervision</li>
        </ul>
        
        <h4>🏃‍♂️ Exercise</h4>
        <ul>
          <li>Regular physical activity (150 minutes/week)</li>
          <li>Monitor blood sugar before and after exercise</li>
          <li>Carry glucose tablets for emergencies</li>
          <li>Exercise with a partner when possible</li>
        </ul>
      </div>
    `,
    
    'insulin': `
      <h3>🥗 Lifestyle & Dietary Advice for Insulin</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Maintain adequate fluid intake</li>
          <li>Monitor for signs of dehydration</li>
          <li>Stay hydrated during exercise</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Consistent carbohydrate counting</li>
          <li>Eat meals at regular times</li>
          <li>Include protein with every meal</li>
          <li>Choose low glycemic index foods</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Skipping meals</li>
          <li>Excessive alcohol consumption</li>
          <li>High-sugar foods without insulin coverage</li>
          <li>Unplanned fasting</li>
        </ul>
        
        <h4>⚠️ Emergency Preparedness</h4>
        <ul>
          <li>Always carry glucose tablets or candy</li>
          <li>Wear medical identification</li>
          <li>Monitor blood sugar frequently</li>
          <li>Have emergency contact information readily available</li>
        </ul>
      </div>
    `,
    
    // Cholesterol Medications
    'atorvastatin': `
      <h3>🥗 Lifestyle & Dietary Advice for Atorvastatin</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Maintain adequate fluid intake</li>
          <li>Limit alcohol consumption</li>
          <li>Stay hydrated during exercise</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Low-fat, heart-healthy diet</li>
          <li>Include plenty of fruits and vegetables</li>
          <li>Choose lean proteins and whole grains</li>
          <li>Include omega-3 rich foods (fish, nuts)</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Grapefruit and grapefruit juice</li>
          <li>Excessive alcohol consumption</li>
          <li>High-fat foods</li>
          <li>Heavy meals before bedtime</li>
        </ul>
        
        <h4>🏃‍♂️ Exercise</h4>
        <ul>
          <li>Regular aerobic exercise (30 minutes daily)</li>
          <li>Include strength training 2-3 times per week</li>
          <li>Monitor for muscle pain or weakness</li>
          <li>Report any unusual muscle symptoms</li>
        </ul>
      </div>
    `,
    
    'simvastatin': `
      <h3>🥗 Lifestyle & Dietary Advice for Simvastatin</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Maintain adequate fluid intake</li>
          <li>Limit alcohol consumption</li>
          <li>Stay hydrated during exercise</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Low-cholesterol, heart-healthy diet</li>
          <li>Include soluble fiber (oats, beans, fruits)</li>
          <li>Choose lean proteins and healthy fats</li>
          <li>Limit saturated and trans fats</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Grapefruit and grapefruit juice</li>
          <li>Excessive alcohol consumption</li>
          <li>High-fat foods</li>
          <li>Heavy meals before bedtime</li>
        </ul>
        
        <h4>⚠️ Monitoring</h4>
        <ul>
          <li>Regular liver function tests</li>
          <li>Monitor for muscle pain or weakness</li>
          <li>Report any unusual symptoms</li>
          <li>Keep regular follow-up appointments</li>
        </ul>
      </div>
    `,
    
    // Pain Medications
    'aspirin': `
      <h3>🥗 Lifestyle & Dietary Advice for Aspirin</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Drink plenty of water</li>
          <li>Stay hydrated to prevent stomach irritation</li>
          <li>Avoid excessive alcohol</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Take with food to reduce stomach irritation</li>
          <li>Include anti-inflammatory foods (berries, fatty fish)</li>
          <li>Eat regular, balanced meals</li>
          <li>Include plenty of fruits and vegetables</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Taking on empty stomach</li>
          <li>Excessive alcohol consumption</li>
          <li>Other NSAIDs without medical advice</li>
          <li>Blood-thinning supplements</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Monitor for signs of bleeding</li>
          <li>Report any unusual bruising</li>
          <li>Avoid activities with high bleeding risk</li>
          <li>Inform healthcare providers before procedures</li>
        </ul>
      </div>
    `,
    
    'ibuprofen': `
      <h3>🥗 Lifestyle & Dietary Advice for Ibuprofen</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Drink plenty of water</li>
          <li>Stay hydrated to protect kidneys</li>
          <li>Avoid excessive alcohol</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Take with food to reduce stomach irritation</li>
          <li>Include anti-inflammatory foods</li>
          <li>Eat regular meals</li>
          <li>Include plenty of fruits and vegetables</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Taking on empty stomach</li>
          <li>Excessive alcohol consumption</li>
          <li>Other NSAIDs simultaneously</li>
          <li>Long-term use without medical supervision</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Monitor for stomach pain or bleeding</li>
          <li>Report any unusual symptoms</li>
          <li>Limit use to recommended duration</li>
          <li>Consult doctor for long-term use</li>
        </ul>
      </div>
    `,
    
    'paracetamol': `
      <h3>🥗 Lifestyle & Dietary Advice for Paracetamol</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Maintain adequate fluid intake</li>
          <li>Stay hydrated to support liver function</li>
          <li>Drink water regularly</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Take with or without food</li>
          <li>Include liver-supporting foods (leafy greens, beets)</li>
          <li>Eat regular, balanced meals</li>
          <li>Include antioxidant-rich foods</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Excessive alcohol consumption</li>
          <li>Exceeding recommended dosage</li>
          <li>Other medications containing paracetamol</li>
          <li>Taking with other liver-affecting medications</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Do not exceed recommended dose</li>
          <li>Monitor for signs of liver problems</li>
          <li>Report any unusual symptoms</li>
          <li>Keep track of total daily intake</li>
        </ul>
      </div>
    `,
    
    'tramadol': `
      <h3>🥗 Lifestyle & Dietary Advice for Tramadol</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Maintain adequate fluid intake</li>
          <li>Stay hydrated to prevent constipation</li>
          <li>Avoid excessive alcohol</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>High-fiber diet to prevent constipation</li>
          <li>Include plenty of fruits and vegetables</li>
          <li>Eat regular meals</li>
          <li>Include probiotic foods</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Excessive alcohol consumption</li>
          <li>Other sedating medications</li>
          <li>Driving or operating machinery</li>
          <li>Heavy meals that may cause drowsiness</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Monitor for signs of respiratory depression</li>
          <li>Report any unusual drowsiness</li>
          <li>Avoid activities requiring alertness</li>
          <li>Keep medication in secure location</li>
        </ul>
      </div>
    `,
    
    // Antibiotics
    'amoxicillin': `
      <h3>🥗 Lifestyle & Dietary Advice for Amoxicillin</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Drink plenty of water</li>
          <li>Stay hydrated to support kidney function</li>
          <li>Include probiotic beverages</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Take with or without food</li>
          <li>Include probiotic foods (yogurt, kefir)</li>
          <li>Eat regular, balanced meals</li>
          <li>Include fiber-rich foods</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Excessive alcohol consumption</li>
          <li>Dairy products 2 hours before/after dose</li>
          <li>Antacids without medical advice</li>
          <li>Iron supplements without spacing</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Complete the full course of antibiotics</li>
          <li>Monitor for signs of allergic reaction</li>
          <li>Report any unusual symptoms</li>
          <li>Take at regular intervals</li>
        </ul>
      </div>
    `,
    
    'azithromycin': `
      <h3>🥗 Lifestyle & Dietary Advice for Azithromycin</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Maintain adequate fluid intake</li>
          <li>Stay hydrated to support kidney function</li>
          <li>Drink water regularly</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Take on empty stomach (1 hour before or 2 hours after meals)</li>
          <li>Include probiotic foods after treatment</li>
          <li>Eat regular meals when not taking medication</li>
          <li>Include fiber-rich foods</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Taking with food</li>
          <li>Excessive alcohol consumption</li>
          <li>Antacids without medical advice</li>
          <li>Iron supplements without spacing</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Complete the full course</li>
          <li>Monitor for signs of allergic reaction</li>
          <li>Report any unusual symptoms</li>
          <li>Take at regular intervals</li>
        </ul>
      </div>
    `,
    
    'ciprofloxacin': `
      <h3>🥗 Lifestyle & Dietary Advice for Ciprofloxacin</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Drink plenty of water</li>
          <li>Stay hydrated to prevent kidney problems</li>
          <li>Avoid excessive caffeine</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Take on empty stomach</li>
          <li>Include probiotic foods after treatment</li>
          <li>Eat regular meals when not taking medication</li>
          <li>Include calcium-rich foods (but not with medication)</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Dairy products 2 hours before/after dose</li>
          <li>Excessive caffeine</li>
          <li>Antacids without medical advice</li>
          <li>Iron supplements without spacing</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Avoid sun exposure (use sunscreen)</li>
          <li>Monitor for tendon pain</li>
          <li>Report any unusual symptoms</li>
          <li>Complete the full course</li>
        </ul>
      </div>
    `,
    
    'doxycycline': `
      <h3>🥗 Lifestyle & Dietary Advice for Doxycycline</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Drink plenty of water</li>
          <li>Stay hydrated to prevent esophageal irritation</li>
          <li>Avoid lying down after taking</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Take with food to reduce stomach upset</li>
          <li>Include probiotic foods after treatment</li>
          <li>Eat regular, balanced meals</li>
          <li>Include fiber-rich foods</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Dairy products 2 hours before/after dose</li>
          <li>Excessive sun exposure</li>
          <li>Antacids without medical advice</li>
          <li>Iron supplements without spacing</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Use sunscreen and protective clothing</li>
          <li>Monitor for signs of sun sensitivity</li>
          <li>Report any unusual symptoms</li>
          <li>Complete the full course</li>
        </ul>
      </div>
    `,
    
    // Additional drugs with comprehensive advice...
    'omeprazole': `
      <h3>🥗 Lifestyle & Dietary Advice for Omeprazole</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Maintain adequate fluid intake</li>
          <li>Stay hydrated to support digestion</li>
          <li>Drink water between meals</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Take 30-60 minutes before meals</li>
          <li>Eat smaller, more frequent meals</li>
          <li>Avoid trigger foods (spicy, acidic, fatty)</li>
          <li>Include probiotic foods</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Large meals before bedtime</li>
          <li>Excessive alcohol consumption</li>
          <li>Smoking</li>
          <li>Tight clothing around waist</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Monitor for signs of vitamin B12 deficiency</li>
          <li>Report any unusual symptoms</li>
          <li>Long-term use requires medical supervision</li>
          <li>Consider calcium and magnesium supplements</li>
        </ul>
      </div>
    `,
    
    'warfarin': `
      <h3>🥗 Lifestyle & Dietary Advice for Warfarin</h3>
      <div class="advice-section">
        <h4>💧 Hydration</h4>
        <ul>
          <li>Maintain consistent fluid intake</li>
          <li>Stay hydrated to support blood flow</li>
          <li>Avoid excessive alcohol</li>
        </ul>
        
        <h4>🍎 Diet Recommendations</h4>
        <ul>
          <li>Consistent vitamin K intake</li>
          <li>Eat regular, balanced meals</li>
          <li>Include green leafy vegetables consistently</li>
          <li>Choose lean proteins and whole grains</li>
        </ul>
        
        <h4>🚫 Avoid</h4>
        <ul>
          <li>Sudden changes in vitamin K intake</li>
          <li>Excessive alcohol consumption</li>
          <li>Activities with high bleeding risk</li>
          <li>Herbal supplements without medical advice</li>
        </ul>
        
        <h4>⚠️ Precautions</h4>
        <ul>
          <li>Regular INR monitoring</li>
          <li>Monitor for signs of bleeding</li>
          <li>Report any unusual bruising</li>
          <li>Wear medical identification</li>
        </ul>
      </div>
    `
  };
  
  // Check for exact matches first
  for (const [key, advice] of Object.entries(lifestyleAdvice)) {
    if (drug.includes(key)) {
      return advice;
    }
  }
  
  // Check for partial matches
  for (const [key, advice] of Object.entries(lifestyleAdvice)) {
    if (key.includes(drug) || drug.includes(key)) {
      return advice;
    }
  }
  
  return null;
}

// Add event listener for lifestyle drug input
document.addEventListener('DOMContentLoaded', function() {
  // ... existing code ...
  
  // Setup drug image display for lifestyle section
  setupDrugImageDisplay('lifestyleDrug', 'lifestyleImageContainer');
  
  // Setup autocomplete for interaction visualizer
  setupInteractionAutocomplete('interactionDrugA');
  setupInteractionAutocomplete('interactionDrugB');
});

function setupInteractionAutocomplete(inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  
  input.addEventListener('focus', function() {
    showDrugSuggestions(inputId);
  });
  
  input.addEventListener('input', function() {
    showDrugSuggestions(inputId);
  });
  
  input.addEventListener('blur', function() {
    setTimeout(() => {
      const dropdown = document.getElementById(inputId + 'Dropdown');
      if (dropdown) {
        dropdown.remove();
      }
    }, 200);
  });
}

function showDrugSuggestions(inputId) {
  const input = document.getElementById(inputId);
  const value = input.value.toLowerCase();
  
  // Remove existing dropdown
  const existingDropdown = document.getElementById(inputId + 'Dropdown');
  if (existingDropdown) {
    existingDropdown.remove();
  }
  
  // Get the other drug input value to show relevant suggestions
  const otherInputId = inputId === 'interactionDrugA' ? 'interactionDrugB' : 'interactionDrugA';
  const otherDrug = document.getElementById(otherInputId)?.value.trim().toLowerCase();
  
  let filteredDrugs = drugDatabase.filter(drug => drug.name.toLowerCase().includes(value));
  
  // If this is the second input and we have a first drug, prioritize interactions
  if (otherDrug && inputId === 'interactionDrugB') {
    // Get drugs that have known interactions with the first drug
    const interactingDrugs = getInteractingDrugs(otherDrug);
    const positiveDrugs = getPositiveInteractionDrugs(otherDrug);
    
    // Sort: known interactions first, then positive interactions, then others
    filteredDrugs.sort((a, b) => {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();
      
      const aHasInteraction = interactingDrugs.includes(aName);
      const bHasInteraction = interactingDrugs.includes(bName);
      const aHasPositive = positiveDrugs.includes(aName);
      const bHasPositive = positiveDrugs.includes(bName);
      
      if (aHasInteraction && !bHasInteraction) return -1;
      if (!aHasInteraction && bHasInteraction) return 1;
      if (aHasPositive && !bHasPositive) return -1;
      if (!aHasPositive && bHasPositive) return 1;
      return 0;
    });
  }
  
  filteredDrugs = filteredDrugs.slice(0, 10); // Limit to 10 suggestions
  
  if (filteredDrugs.length === 0) return;
  
  // Create dropdown
  const dropdown = document.createElement('div');
  dropdown.id = inputId + 'Dropdown';
  dropdown.className = 'autocomplete-dropdown';
  dropdown.style.position = 'absolute';
  dropdown.style.zIndex = '1000';
  dropdown.style.width = input.offsetWidth + 'px';
  dropdown.style.top = (input.offsetTop + input.offsetHeight) + 'px';
  dropdown.style.left = input.offsetLeft + 'px';
  
  filteredDrugs.forEach(drug => {
    const item = document.createElement('div');
    item.className = 'autocomplete-item';
    
    const drugName = drug.name;
    let itemText = drugName;
    let itemClass = 'autocomplete-item';
    
    // Add interaction indicators for the second input
    if (otherDrug && inputId === 'interactionDrugB') {
      const drugLower = drugName.toLowerCase();
      const hasInteraction = getInteractingDrugs(otherDrug).includes(drugLower);
      const hasPositive = getPositiveInteractionDrugs(otherDrug).includes(drugLower);
      
      if (hasInteraction) {
        itemClass += ' interaction-warning';
        itemText += ' ⚠️ Known Interaction';
      } else if (hasPositive) {
        itemClass += ' interaction-positive';
        itemText += ' ✅ Safe Combination';
      }
    }
    
    item.className = itemClass;
    item.textContent = itemText;
    item.addEventListener('click', function() {
      input.value = drugName;
      dropdown.remove();
    });
    dropdown.appendChild(item);
  });
  
  // Add warning for dangerous substances if user types them
  const dangerousSubstances = [
    'poison', 'arsenic', 'cyanide', 'mercury', 'lead', 'cadmium', 'thallium', 'strychnine',
    'ricin', 'botulinum', 'tetrodotoxin', 'aconitine', 'digitalis', 'colchicine',
    'rat poison', 'antifreeze', 'bleach', 'ammonia', 'chlorine', 'methanol', 'ethylene glycol',
    'carbon monoxide', 'hydrogen sulfide', 'phosphine', 'arsine', 'chlorine gas', 'mustard gas',
    'sarin', 'vx', 'tabun', 'soman', 'cyanogen chloride', 'hydrogen cyanide', 'phosgene',
    'dioxin', 'pcb', 'asbestos', 'benzene', 'formaldehyde', 'vinyl chloride',
    'pesticide', 'herbicide', 'insecticide', 'rodenticide', 'fungicide', 'algaecide',
    'weed killer', 'roundup', 'glyphosate', 'paraquat', 'diquat', 'atrazine', 'malathion',
    'diazinon', 'chlorpyrifos', 'carbaryl', 'permethrin', 'pyrethrin', 'rotenone',
    'nicotine', 'cocaine', 'heroin', 'methamphetamine', 'fentanyl', 'morphine', 'codeine',
    'oxycodone', 'hydrocodone', 'methadone', 'buprenorphine', 'naloxone', 'naltrexone',
    'alcohol', 'ethanol', 'methanol', 'isopropanol', 'ethylene glycol', 'propylene glycol',
    'acetone', 'toluene', 'xylene', 'benzene', 'hexane', 'heptane', 'octane', 'gasoline',
    'kerosene', 'diesel', 'fuel oil', 'lubricating oil', 'motor oil', 'transmission fluid',
    'brake fluid', 'power steering fluid', 'antifreeze', 'coolant', 'radiator fluid',
    'battery acid', 'sulfuric acid', 'hydrochloric acid', 'nitric acid', 'phosphoric acid',
    'acetic acid', 'citric acid', 'oxalic acid', 'tartaric acid', 'malic acid',
    'sodium hydroxide', 'potassium hydroxide', 'calcium hydroxide', 'magnesium hydroxide',
    'ammonium hydroxide', 'sodium hypochlorite', 'calcium hypochlorite', 'chlorine dioxide',
    'hydrogen peroxide', 'peracetic acid', 'ozone', 'nitrogen dioxide', 'sulfur dioxide',
    'carbon dioxide', 'carbon monoxide', 'hydrogen sulfide', 'ammonia', 'chlorine',
    'fluorine', 'bromine', 'iodine', 'phosphorus', 'sulfur', 'selenium', 'tellurium'
  ];
  
  // Check if user is typing a dangerous substance
  const isTypingDangerous = dangerousSubstances.some(substance => value.includes(substance));
  
  if (isTypingDangerous && value.length > 2) {
    const warningItem = document.createElement('div');
    warningItem.className = 'autocomplete-item interaction-dangerous';
    warningItem.textContent = `🚨 WARNING: "${value}" may be dangerous/toxic. Seek medical help immediately if ingested.`;
    warningItem.style.backgroundColor = '#ffebee';
    warningItem.style.color = '#c62828';
    warningItem.style.borderLeft = '3px solid #f44336';
    warningItem.style.fontWeight = 'bold';
    dropdown.appendChild(warningItem);
  }
  
  document.body.appendChild(dropdown);
}

function getInteractingDrugs(drugName) {
  const interactions = interactionDatabase.filter(i => i.pair.includes(drugName));
  const interactingDrugs = [];
  
  interactions.forEach(interaction => {
    interaction.pair.forEach(drug => {
      if (drug !== drugName && !interactingDrugs.includes(drug)) {
        interactingDrugs.push(drug);
      }
    });
  });
  
  return interactingDrugs;
}

function getPositiveInteractionDrugs(drugName) {
  // Define dangerous substances that should never be in positive interactions
  const dangerousSubstances = [
    'poison', 'arsenic', 'cyanide', 'mercury', 'lead', 'cadmium', 'thallium', 'strychnine',
    'ricin', 'botulinum', 'tetrodotoxin', 'aconitine', 'digitalis', 'colchicine',
    'rat poison', 'antifreeze', 'bleach', 'ammonia', 'chlorine', 'methanol', 'ethylene glycol',
    'carbon monoxide', 'hydrogen sulfide', 'phosphine', 'arsine', 'chlorine gas', 'mustard gas',
    'sarin', 'vx', 'tabun', 'soman', 'cyanogen chloride', 'hydrogen cyanide', 'phosgene',
    'dioxin', 'pcb', 'asbestos', 'benzene', 'formaldehyde', 'vinyl chloride',
    'pesticide', 'herbicide', 'insecticide', 'rodenticide', 'fungicide', 'algaecide',
    'weed killer', 'roundup', 'glyphosate', 'paraquat', 'diquat', 'atrazine', 'malathion',
    'diazinon', 'chlorpyrifos', 'carbaryl', 'permethrin', 'pyrethrin', 'rotenone',
    'nicotine', 'cocaine', 'heroin', 'methamphetamine', 'fentanyl', 'morphine', 'codeine',
    'oxycodone', 'hydrocodone', 'methadone', 'buprenorphine', 'naloxone', 'naltrexone',
    'alcohol', 'ethanol', 'methanol', 'isopropanol', 'ethylene glycol', 'propylene glycol',
    'acetone', 'toluene', 'xylene', 'benzene', 'hexane', 'heptane', 'octane', 'gasoline',
    'kerosene', 'diesel', 'fuel oil', 'lubricating oil', 'motor oil', 'transmission fluid',
    'brake fluid', 'power steering fluid', 'antifreeze', 'coolant', 'radiator fluid',
    'battery acid', 'sulfuric acid', 'hydrochloric acid', 'nitric acid', 'phosphoric acid',
    'acetic acid', 'citric acid', 'oxalic acid', 'tartaric acid', 'malic acid',
    'sodium hydroxide', 'potassium hydroxide', 'calcium hydroxide', 'magnesium hydroxide',
    'ammonium hydroxide', 'sodium hypochlorite', 'calcium hypochlorite', 'chlorine dioxide',
    'hydrogen peroxide', 'peracetic acid', 'ozone', 'nitrogen dioxide', 'sulfur dioxide',
    'carbon dioxide', 'carbon monoxide', 'hydrogen sulfide', 'ammonia', 'chlorine',
    'fluorine', 'bromine', 'iodine', 'phosphorus', 'sulfur', 'selenium', 'tellurium'
  ];
  
  const positiveInteractions = {
    'aspirin': ['metformin', 'atorvastatin', 'lisinopril', 'metoprolol', 'amlodipine', 'omeprazole', 'paracetamol'],
    'metformin': ['atorvastatin', 'lisinopril', 'aspirin', 'omeprazole', 'paracetamol', 'metoprolol', 'amlodipine'],
    'atorvastatin': ['aspirin', 'metformin', 'lisinopril', 'metoprolol', 'amlodipine', 'omeprazole'],
    'lisinopril': ['aspirin', 'metformin', 'atorvastatin', 'metoprolol', 'amlodipine', 'omeprazole'],
    'omeprazole': ['aspirin', 'metformin', 'paracetamol', 'ibuprofen', 'tramadol', 'atorvastatin', 'lisinopril'],
    'paracetamol': ['aspirin', 'metformin', 'omeprazole', 'ibuprofen', 'tramadol', 'atorvastatin', 'lisinopril'],
    'ibuprofen': ['omeprazole', 'paracetamol', 'aspirin'],
    'tramadol': ['omeprazole', 'paracetamol', 'aspirin'],
    'metoprolol': ['aspirin', 'atorvastatin', 'lisinopril', 'amlodipine', 'omeprazole'],
    'amlodipine': ['aspirin', 'atorvastatin', 'lisinopril', 'metoprolol', 'omeprazole'],
    'warfarin': ['omeprazole'],
    'sertraline': ['omeprazole', 'paracetamol'],
    'albuterol': ['metformin', 'aspirin', 'paracetamol'],
    'levothyroxine': ['omeprazole', 'aspirin'],
    'folic acid': ['metformin', 'aspirin', 'paracetamol'],
    'cafergot': ['omeprazole', 'paracetamol'],
    'cetirizine': ['paracetamol', 'aspirin', 'metformin'],
    'azithromycin': ['omeprazole', 'paracetamol'],
    'ciprofloxacin': ['omeprazole', 'paracetamol'],
    'prednisone': ['omeprazole', 'aspirin'],
    'amiodarone': ['omeprazole', 'aspirin'],
    'hydrochlorothiazide': ['lisinopril', 'amlodipine', 'metoprolol'],
    'clopidogrel': ['aspirin', 'omeprazole'],
    'insulin': ['metformin', 'aspirin', 'paracetamol'],
    'salbutamol': ['metformin', 'aspirin', 'paracetamol'],
    'doxycycline': ['omeprazole', 'paracetamol'],
    'loratadine': ['paracetamol', 'aspirin', 'metformin'],
    'ranitidine': ['omeprazole', 'paracetamol'],
    'nifedipine': ['amlodipine', 'lisinopril', 'metoprolol'],
    'enalapril': ['lisinopril', 'amlodipine', 'metoprolol'],
    'atenolol': ['metoprolol', 'amlodipine', 'lisinopril'],
    'gabapentin': ['omeprazole', 'paracetamol', 'aspirin']
  };
  
  // Get positive interactions for the drug
  const positiveDrugs = positiveInteractions[drugName] || [];
  
  // Filter out any dangerous substances from positive interactions
  const safePositiveDrugs = positiveDrugs.filter(drug => 
    !dangerousSubstances.some(dangerous => drug.toLowerCase().includes(dangerous))
  );
  
  return safePositiveDrugs;
}
