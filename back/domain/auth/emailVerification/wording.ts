import type { LocalisedWording } from '../emails/wording.type';

export const VERIFICATION_WORDING: LocalisedWording = {
  fr: {
    subject: 'Confirme ton adresse e-mail',
    heading: 'Plus qu’une étape',
    lead: 'Confirme ton adresse pour activer ton compte et retrouver tes menus sur tous tes appareils.',
    button: 'Confirmer mon adresse',
    fallback: 'Si le bouton ne fonctionne pas, copie ce lien dans ton navigateur :',
    ignore:
      'Tu n’es pas à l’origine de cette inscription ? Ignore ce message, aucun compte ne sera activé.',
  },
  en: {
    subject: 'Confirm your email address',
    heading: 'One step left',
    lead: 'Confirm your address to activate your account and find your menus on every device.',
    button: 'Confirm my address',
    fallback: 'If the button does not work, copy this link into your browser:',
    ignore: 'Did not sign up? Ignore this message — no account will be activated.',
  },
};
