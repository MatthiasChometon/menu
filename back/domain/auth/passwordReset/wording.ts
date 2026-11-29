import type { LocalisedWording } from '../emails/wording.type';

export const PASSWORD_RESET_WORDING: LocalisedWording = {
  fr: {
    subject: 'Réinitialise ton mot de passe',
    heading: 'Nouveau mot de passe',
    lead: 'Choisis un nouveau mot de passe. Ce lien est valable une heure, et ne sert qu’une fois.',
    button: 'Choisir un mot de passe',
    fallback: 'Si le bouton ne fonctionne pas, copie ce lien dans ton navigateur :',
    ignore:
      'Tu n’as rien demandé ? Ignore ce message : ton mot de passe actuel reste valable et personne n’a accès à ton compte.',
  },
  en: {
    subject: 'Reset your password',
    heading: 'New password',
    lead: 'Choose a new password. This link lasts one hour and works once.',
    button: 'Choose a password',
    fallback: 'If the button does not work, copy this link into your browser:',
    ignore:
      'Did not ask for this? Ignore the message — your current password still works and nobody has reached your account.',
  },
};
