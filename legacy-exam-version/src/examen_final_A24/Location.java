package examen_final_A24;

/*Spécifications de l'examen
1.	Extension dynamique des stratégies de validation :
Le propriétaire de l'agence de location doit être capable d'ajouter de nouvelles stratégies de validation à tout moment. Par exemple, une stratégie supplémentaire pourrait être la validation du dossier criminel du conducteur ou toute autre vérification pertinente. Cette capacité doit être flexible pour permettre l'ajout facile de nouvelles règles de validation sans modifier le cœur du système.
2.	Gestion des états de la demande de location :
La demande de location de voiture peut se trouver dans l'un des trois états suivants :
o	En attente : L'état initial de la demande.
o	Validée : La demande est approuvée après la validation.
o	Refusée : La demande est rejetée après l'examen.
Le passage d'un état à un autre est contrôlé par des actions spécifiques :
o	Valider : Une demande en état "En attente" peut être validée et passer à l'état "Validée".
o	Refuser : Une demande en état "En attente" peut être refusée et passer à l'état "Refusée".
Les transitions sont strictes, c'est-à-dire qu'une demande ne peut pas passer directement de l'état "Validée" à "Refusée" ou inversement, ni de l'état "Refusée" à "Validée".
3.	Notification du client et gestion des logs :
Une fois que la validation de la demande de location est terminée, le système doit notifier le client concerné du statut de sa demande (validée ou refusée). En plus de la notification au client, il est nécessaire d'envoyer une notification à une autre entité, telle qu'un fichier log commun, qui contient une liste noire des conducteurs dont les demandes ont été refusées. Ce fichier log doit être centralisé, unique, et géré de manière sécurisée pour éviter toute fraude ou erreur administrative.
4.	Respect des principes SOLID :
L'architecture du système doit être reconçue en respectant les principes SOLID pour garantir un code maintenable et extensible.
Questions : Refactorisez le code en respectant les quatre spécifications citées ci-dessus et en utilisant les patrons de conceptions que vous avez choisis.
*/

import java.util.List;
import java.util.ArrayList;


public class Location {

	// Attributs
    private String typeVoiture;
    private int ageConducteur;
    private String classePermis;
    private int dureeLocation;
    private EtatLocation etat;
    private List<ObservateurLocation> observateurs;
    private List<ValidationStrategy> strategies;
    
    
    // Constructeur
    public Location(String typeVoiture, int ageConducteur, int dureeLocation, String classePermis) {
        this.typeVoiture = typeVoiture;
        this.ageConducteur = ageConducteur;
        this.dureeLocation = dureeLocation;
        this.classePermis = classePermis;
        this.etat = new EtatEnAttente();
        this.observateurs = new ArrayList<>();
        this.strategies = new ArrayList<>();
    }
    
    
    public void ajouterObservateur(ObservateurLocation observateur) {
        observateurs.add(observateur);
    }
    
    public void ajouterStrategie(ValidationStrategy strategie) {
        strategies.add(strategie);
    }
    
    public boolean validerDemande() {
        boolean estValide = true;
        
        for (ValidationStrategy strategie : strategies) {
            if (!strategie.valider(this)) {
                estValide = false;
            }
        }

        if (estValide) {
            etat.valider(this);
        } else {
            etat.refuser(this);
        }

        notifierObservateurs();
        return estValide;
        
    }

    private void notifierObservateurs() {
        for (ObservateurLocation observateur : observateurs) {
            observateur.notifier(this); 
        }
    }
    

    // Getters et Setters
    public void setTypeVoiture(String typeVoiture) {
        this.typeVoiture = typeVoiture;
    }

    public void setAgeConducteur(int ageConducteur) {
        this.ageConducteur = ageConducteur;
    }

    public void setDureeLocation(int dureeLocation) {
        this.dureeLocation = dureeLocation;
    }

    public void setClassePermis(String classePermis) {
        this.classePermis = classePermis;
    }
    
	public void setEtat(EtatLocation etat) {
		this.etat = etat;
	}
 
 
    //getters

    public String getTypeVoiture() {
		return typeVoiture;
	}

	public int getAgeConducteur() {
		return ageConducteur;
	}

	public String getClassePermis() {
		return classePermis;
	}

	public int getDureeLocation() {
		return dureeLocation;
	}
	
    public EtatLocation getEtat() {
		return etat;
	}

}

