import { generate } from 'generate-password';

export const generatePassword = (setPassword, setLastChanged) => {
    const newPassword = generate({
        length: 10,
        numbers: true,
        symbols: true,
        uppercase: true,
        lowercase: true,
    });
    setPassword(newPassword);
    setLastChanged(new Date().toLocaleDateString());
};
