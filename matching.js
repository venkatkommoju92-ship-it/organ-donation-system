export const calculateMatchScore = (donor, recipient) => {
  let score = 0;

  // 1. Blood Group (40% weight)
  // Exact match gives highest weight. O- is universal donor.
  if (donor.bloodGroup === recipient.bloodGroup) {
    score += 40;
  } else if (donor.bloodGroup === 'O-') {
    score += 35; // High compatibility for universal donor
  } else if (recipient.bloodGroup === 'AB+') {
    score += 35; // High compatibility for universal recipient
  } else {
    // Incompatible blood types give 0 score overall (strict medical standard)
    return 0;
  }

  // 2. Medical History (Boolean compatibility) (30% weight)
  // If donor has clear medical history
  if (donor.medicalClearance) {
    score += 30;
  } else {
    // Cannot proceed if medical history isn't clear
    return 0;
  }

  // 3. Urgency Level (Scale 1-10) (20% weight)
  // Higher recipient urgency increases match priority/score
  if (recipient.urgency) {
    score += (recipient.urgency / 10) * 20;
  }

  // 4. Location Proximity (10% weight)
  // Exact region match gives full points
  if (donor.region === recipient.region) {
    score += 10;
  } else {
    score += 5;
  }

  return Math.min(Math.round(score), 100);
};
