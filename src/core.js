// Spanish DNI / NIE control letter validation.
const LETTERS = "TRWAGMYFPDXBNJZSQVHLCKE";

/** Control letter for a number or digit string. */
export function dniLetter(number) {
  return LETTERS[Number(number) % 23];
}

export function validateSpanishId(value) {
  const s = value.replace(/[\s-]/g, "").toUpperCase();
  let kind = "DNI";
  let number;
  let letter;
  let m = /^(\d{8})([A-Z])$/.exec(s);
  if (m) {
    number = m[1];
    letter = m[2];
  } else {
    m = /^([XYZ])(\d{7})([A-Z])$/.exec(s);
    if (!m) return { valid: false, type: null, reason: "expected 8 digits and a letter (DNI) or X/Y/Z, 7 digits and a letter (NIE)" };
    kind = "NIE";
    number = String("XYZ".indexOf(m[1])) + m[2];
    letter = m[3];
  }
  const expected = dniLetter(number);
  if (letter !== expected) return { valid: false, type: kind, expected_letter: expected, reason: "control letter does not match" };
  return { valid: true, type: kind, expected_letter: expected, reason: null };
}
