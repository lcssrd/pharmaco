import { describe, expect, it } from 'vitest';
import { adresseCanonique } from '../src/lib/adresse-canonique';

const SITE = 'https://pharma.eidos-simul.fr';

describe('adresseCanonique', () => {
    it("donne la racine du site pour l'accueil (et non /index.html)", () => {
        expect(adresseCanonique('index.html', SITE)).toBe('https://pharma.eidos-simul.fr/');
    });

    it('garde le nom du fichier pour une fiche', () => {
        expect(adresseCanonique('antico.html', SITE)).toBe('https://pharma.eidos-simul.fr/antico.html');
    });

    it('accepte une adresse de site sous forme de URL', () => {
        expect(adresseCanonique('asthme.html', new URL(SITE))).toBe('https://pharma.eidos-simul.fr/asthme.html');
    });
});
