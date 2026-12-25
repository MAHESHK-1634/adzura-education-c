/**
 * Class 12 Cutoff & Percentage Calculation Utilities
 * - Engineering (TNEA): Mathematics + (Physics / 2) + (Chemistry / 2) [out of 200]
 * - Paramedical: Biology + (Physics / 2) + (Chemistry / 2) [out of 200]
 *   (When Botany & Zoology are separate, Biology = (Botany + Zoology) / 2)
 * - Arts & Science Percentage: (Total of 4 core subjects / 400) * 100 [out of 100%]
 */

function isValidMark(value) {
  const numeric = Number(value);
  return (
    value !== '' &&
    value !== null &&
    value !== undefined &&
    !Number.isNaN(numeric) &&
    numeric >= 0 &&
    numeric <= 100
  );
}

export function validateSubjectMark(rawValue, subjectLabel) {
  if (rawValue === '' || rawValue === null || rawValue === undefined) {
    return `${subjectLabel} mark is required.`;
  }

  const numeric = Number(rawValue);
  if (Number.isNaN(numeric)) {
    return `${subjectLabel} mark must be a valid number.`;
  }
  if (numeric < 0 || numeric > 100) {
    return `${subjectLabel} mark must be between 0 and 100.`;
  }
  return '';
}

export function calculateTneaEngineeringCutoff(maths, physics, chemistry) {
  if (!isValidMark(maths) || !isValidMark(physics) || !isValidMark(chemistry)) {
    return null;
  }
  const total = Number(maths) + Number(physics) / 2 + Number(chemistry) / 2;
  return Number(total.toFixed(2));
}

export function calculateParamedicalCutoff({
  useSplitBiology = false,
  biology,
  botany,
  zoology,
  physics,
  chemistry,
}) {
  if (!isValidMark(physics) || !isValidMark(chemistry)) {
    return null;
  }

  let effectiveBiology;
  if (useSplitBiology) {
    if (!isValidMark(botany) || !isValidMark(zoology)) {
      return null;
    }
    effectiveBiology = (Number(botany) + Number(zoology)) / 2;
  } else {
    if (!isValidMark(biology)) {
      return null;
    }
    effectiveBiology = Number(biology);
  }

  const physicsHalf = Number(physics) / 2;
  const chemistryHalf = Number(chemistry) / 2;
  const total = effectiveBiology + physicsHalf + chemistryHalf;

  return {
    cutoff: Number(total.toFixed(2)),
    biologyMark: Number(effectiveBiology.toFixed(2)),
    physicsHalf: Number(physicsHalf.toFixed(2)),
    chemistryHalf: Number(chemistryHalf.toFixed(2)),
  };
}

export function calculateArtsSciencePercentage(coreMarks = []) {
  if (!Array.isArray(coreMarks) || coreMarks.length !== 4) {
    return null;
  }
  if (!coreMarks.every(isValidMark)) {
    return null;
  }

  const total = coreMarks.reduce((sum, val) => sum + Number(val), 0);
  const percentage = (total / 400) * 100;

  return {
    total: Number(total.toFixed(2)),
    percentage: Number(percentage.toFixed(2)),
  };
}
