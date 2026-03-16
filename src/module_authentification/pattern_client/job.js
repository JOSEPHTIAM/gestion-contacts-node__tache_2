/**
 * Simule l'envoi d'un mail en affichant l'OTP dans la console
 * conformément à l'énoncé du projet.
 */
export const logOTP = (email, otp) => {
    console.log(`-----------------------------------------------`);
    console.log(`📧 [SIMULATION EMAIL]`);
    console.log(`Destinataire : ${email}`);
    console.log(`Votre code de réinitialisation est : ${otp}`);
    console.log(`-----------------------------------------------`);
};