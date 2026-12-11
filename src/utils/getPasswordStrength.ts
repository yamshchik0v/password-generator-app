// DISABLED FEATURE

import { passwordStrength, password } from "./types";
type getPasswordStrength = (password: password) => passwordStrength

const getPasswordStrengthNumber: getPasswordStrength  = (password) => {
    let strength = 0;
    if (password.length >= 12) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 1;

    switch (strength) {
        case 0:
        case 1:
            return passwordStrength.VERYWEAK;
        case 2:
            return passwordStrength.WEAK;
        case 3:
            return passwordStrength.MEDIUM;
        case 4:
            return passwordStrength.HARD;
        default:
            return passwordStrength.VERYHARD;
    }
}
export default getPasswordStrengthNumber 