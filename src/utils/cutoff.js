/**
 * Class 12 Cutoff & Percentage Calculation Utilities
 * - Engineering (TNEA): Mathematics + (Physics / 2) + (Chemistry / 2) [out of 200]
 * - Paramedical: Biology + (Physics / 2) + (Chemistry / 2) [out of 200]
 *   (When Botany & Zoology are separate, Biology = (Botany + Zoology) / 2)
 * - Arts & Science Percentage: (Total of 4 core subjects / 400) * 100 [out of 100%]
 * - Agriculture (TNAU): 4 core science subjects scaled by half [out of 200]
 * - Law (5-Year Integrated LL.B.): (Total marks secured / Total max marks) * 100 [out of 100%]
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

export function calculateAgricultureCutoff({
  stream = 'biomaths',
  maths,
  biology,
  botany,
  zoology,
  physics,
  chemistry,
}) {
  if (!isValidMark(physics) || !isValidMark(chemistry)) {
    return null;
  }

  let firstHalf;
  let fourthHalf;
  let firstLabel;
  let fourthLabel;

  if (stream === 'purescience') {
    if (!isValidMark(botany) || !isValidMark(zoology)) {
      return null;
    }
    firstHalf = Number(botany) / 2;
    fourthHalf = Number(zoology) / 2;
    firstLabel = 'Botany / 2';
    fourthLabel = 'Zoology / 2';
  } else {
    if (!isValidMark(maths) || !isValidMark(biology)) {
      return null;
    }
    firstHalf = Number(maths) / 2;
    fourthHalf = Number(biology) / 2;
    firstLabel = 'Maths / 2';
    fourthLabel = 'Biology / 2';
  }

  const physicsHalf = Number(physics) / 2;
  const chemistryHalf = Number(chemistry) / 2;
  const cutoff = firstHalf + physicsHalf + chemistryHalf + fourthHalf;

  return {
    cutoff: Number(cutoff.toFixed(2)),
    firstHalf: Number(firstHalf.toFixed(2)),
    physicsHalf: Number(physicsHalf.toFixed(2)),
    chemistryHalf: Number(chemistryHalf.toFixed(2)),
    fourthHalf: Number(fourthHalf.toFixed(2)),
    firstLabel,
    fourthLabel,
  };
}

export function validateTotalMarks(rawObtained, rawMax) {
  if (rawMax === '' || rawMax === null || rawMax === undefined) {
    return { obtainedError: '', maxError: 'Maximum total marks is required.' };
  }
  const maxTotal = Number(rawMax);
  if (Number.isNaN(maxTotal) || maxTotal <= 0 || maxTotal > 2000) {
    return { obtainedError: '', maxError: 'Enter a valid maximum mark total (1–2000).' };
  }

  if (rawObtained === '' || rawObtained === null || rawObtained === undefined) {
    return { obtainedError: '', maxError: '' };
  }
  const obtained = Number(rawObtained);
  if (Number.isNaN(obtained) || obtained < 0 || obtained > maxTotal) {
    return {
      obtainedError: `Total marks must be between 0 and ${maxTotal}.`,
      maxError: '',
    };
  }
  return { obtainedError: '', maxError: '' };
}

export function calculateLawPercentage(rawObtained, rawMax) {
  if (
    rawObtained === '' ||
    rawObtained === null ||
    rawObtained === undefined ||
    rawMax === '' ||
    rawMax === null ||
    rawMax === undefined
  ) {
    return null;
  }
  const obtained = Number(rawObtained);
  const maxTotal = Number(rawMax);
  if (
    Number.isNaN(obtained) ||
    Number.isNaN(maxTotal) ||
    maxTotal <= 0 ||
    maxTotal > 2000 ||
    obtained < 0 ||
    obtained > maxTotal
  ) {
    return null;
  }

  const percentage = (obtained / maxTotal) * 100;
  return {
    obtained: Number(obtained.toFixed(2)),
    maxTotal: Number(maxTotal.toFixed(2)),
    percentage: Number(percentage.toFixed(3)),
  };
}
