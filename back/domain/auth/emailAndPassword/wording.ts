import type { LocalisedWording } from '../emails/wording.type';

// Written for the address's real owner, who may not have signed up at all:
// not "you signed up" but "somebody tried, and here is what to do if it was you."
export const ACCOUNT_EXISTS_WORDING: LocalisedWording = {
  fr: {
    subject: 'Tu as déjà un compte',
    heading: 'Ce compte existe déjà',
    lead: 'Quelqu’un vient d’essayer de créer un compte avec ton adresse. Il en existe déjà un — connecte-toi, ou réinitialise ton mot de passe si tu l’as oublié.',
    button: 'Aller à la connexion',
    ignore:
      'Ce n’est pas toi ? Aucun nouveau compte n’a été créé et rien n’a changé — tu peux ignorer ce message.',
  },
  en: {
    subject: 'You already have an account',
    heading: 'This account already exists',
    lead: 'Someone just tried to create an account with your address. One already exists — sign in, or reset your password if you have forgotten it.',
    button: 'Go to sign in',
    ignore:
      'Not you? No new account was created and nothing changed — you can ignore this message.',
  },
};
