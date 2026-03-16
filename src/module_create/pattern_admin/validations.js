export const validateCountry = (data) => {
    if (!data.name) return "Erreur ! Veuillez remplir le nom du pays que vous avez manqué !";
    if (!data.isoCode) return "Erreur ! Veuillez remplir l'iso code que vous avez manqué !";
    if (!data.phoneCode) return "Erreur ! Veuillez remplir le code téléphonique que vous avez manqué !";
    return null;
};