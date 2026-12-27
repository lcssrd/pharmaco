/** « Contacter le créateur » : ouvre et ferme la fenêtre à la carte de visite (voir contact.css). */
export function initialiserContact(fenetre: HTMLDialogElement): void {
    for (const bouton of document.querySelectorAll('[data-contact]')) {
        bouton.addEventListener('click', () => fenetre.showModal());
    }
    fenetre.querySelector('[data-contact-fermer]')?.addEventListener('click', () => fenetre.close());
}
