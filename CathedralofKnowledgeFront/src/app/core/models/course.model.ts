export interface Course {
  id: number;
  titre: string;
  description: string;
  prix?: number;
  dureeHeures?: number;
  niveau?: string;
  categorie?: string;
  keywords?: string;
  placesDisponibles?: number;
  professeur?: any; // Or define a Professor interface
}
