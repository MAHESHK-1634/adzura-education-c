const PHONE_REGEX = /^(\+91[\s-]?)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateBookingForm(values) {
  const errors = {};

  if (!values.studentName?.trim()) {
    errors.studentName = 'Please enter the student name.';
  } else if (values.studentName.trim().length < 2) {
    errors.studentName = 'Student name must be at least 2 characters.';
  }

  if (!values.mobileNumber?.trim()) {
    errors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
  } else if (!PHONE_REGEX.test(values.mobileNumber.replace(/\s+/g, ''))) {
    errors.mobileNumber = 'Enter a valid Indian mobile number (10 digits starting with 6–9).';
  }

  if (!values.email?.trim()) {
    errors.email = 'Please enter an email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.currentQualification?.trim()) {
    errors.currentQualification = 'Please select or enter the current qualification.';
  }

  if (!values.preferredCourse?.trim()) {
    errors.preferredCourse = 'Please select a preferred course.';
  }

  if (!values.preferredState?.trim()) {
    errors.preferredState = 'Please select a preferred state.';
  }

  if (!values.preferredDate?.trim()) {
    errors.preferredDate = 'Please select a preferred counselling date.';
  }

  if (!values.preferredTime?.trim()) {
    errors.preferredTime = 'Please select a preferred time slot.';
  }

  if (!values.purpose?.trim()) {
    errors.purpose = 'Please briefly describe the purpose of counselling.';
  }

  if (!values.consent) {
    errors.consent = 'Please confirm consent so Adzura Educational Service can reach out regarding your inquiry.';
  }

  return errors;
}

export function validateContactForm(values) {
  const errors = {};

  if (!values.fullName?.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!values.mobileNumber?.trim()) {
    errors.mobileNumber = 'Please enter your mobile number.';
  } else if (!PHONE_REGEX.test(values.mobileNumber.replace(/\s+/g, ''))) {
    errors.mobileNumber = 'Enter a valid Indian mobile number (10 digits starting with 6–9).';
  }

  if (!values.email?.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.courseInterest?.trim()) {
    errors.courseInterest = 'Please select your course interest.';
  }

  if (!values.message?.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }

  return errors;
}
