function getAdvice(drug) {
  const rules = {
    "paracetamol": "Avoid overdose. Max 4g per day. Take with food if stomach upset occurs. Don't take with other painkillers containing paracetamol.",
    "ibuprofen": "Take with food to avoid stomach ulcers. Don't take on empty stomach. Avoid if you have kidney problems or are pregnant.",
    "amoxicillin": "Finish the full course even if you feel better. Take at regular intervals. May cause diarrhea - eat yogurt to help.",
    "aspirin": "Take with food to prevent stomach irritation. Avoid if you have bleeding disorders. Don't give to children under 16.",
    "warfarin": "Take at the same time daily. Monitor for unusual bleeding or bruising. Avoid foods high in vitamin K.",
    "metformin": "Take with meals to reduce stomach upset. Stay hydrated. Monitor blood sugar regularly.",
    "omeprazole": "Take 30 minutes before meals for best effect. Don't crush or chew. May take several days to work.",
    "simvastatin": "Take in the evening for best effect. Avoid grapefruit juice. Monitor for muscle pain.",
    "lisinopril": "Take at the same time daily. Monitor for dizziness when standing. May cause dry cough.",
    "amlodipine": "Take at the same time daily. May cause ankle swelling. Monitor blood pressure regularly.",
    "atorvastatin": "Take at any time of day. Avoid grapefruit juice. Monitor for muscle pain.",
    "losartan": "Take at the same time daily. Monitor blood pressure. May cause dizziness.",
    "sertraline": "Take in the morning to avoid sleep problems. May take 2-4 weeks to work. Don't stop suddenly.",
    "albuterol": "Use as needed for breathing problems. Shake well before use. Rinse mouth after inhalation.",
    "levothyroxine": "Take on empty stomach, 30 minutes before breakfast. Take at the same time daily."
  };
  
  const drugLower = drug.toLowerCase();
  const advice = rules[drugLower];
  
  if (advice) {
    return advice;
  } else {
    // Generic advice for unknown drugs
    return `For ${drug}: Always follow your doctor's instructions. Take as prescribed and don't skip doses. Contact your healthcare provider if you experience unusual side effects. Keep track of any side effects and report them to your doctor.`;
  }
}

module.exports = { getAdvice };
