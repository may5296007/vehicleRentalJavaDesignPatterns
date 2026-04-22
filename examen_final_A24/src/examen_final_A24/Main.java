package examen_final_A24;

import java.util.HashMap;
import java.util.Map;


public class Main {    
    public static void main(String[] args) {
        Map<String, String> typesDisponibles = new HashMap<>();
        typesDisponibles.put("SUV", "1");
        typesDisponibles.put("Camion", "2");
        typesDisponibles.put("Berline", "1");

        // Création d'une demande de location
        Location demande = new Location("SUV", 25, 7, "1");

        // Ajouter les stratégies de validation
        demande.ajouterStrategie(new ValidationAge(18));
        demande.ajouterStrategie(new ValidationPermis(typesDisponibles));
        demande.ajouterStrategie(new ValidationDuree(5));

        // Afficher le statut de la demande
        demande.ajouterObservateur(new NotificationClient());

        // Valider la demande
        boolean resultat = demande.validerDemande();
        System.out.println("Validation : " + resultat);
    }
}


