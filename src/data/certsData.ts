// Ajoute tes certifications ici (une ligne = une carte). Rien n'est affiché de faux : liste vide = message « bientôt ».
export interface Cert {
  id: string
  name: string          // ex. "Meta Front-End Developer"
  org: string           // ex. "Coursera", "Google"
  year: string          // ex. "2025"
  url?: string          // lien de vérification
  img?: string          // photo du certificat, ex. "/assets/certs/meta.jpg"
  desc_fr?: string
  desc_en?: string
}

export const CERTS: Cert[] = []
