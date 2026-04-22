package examen_final_A24;

public interface EtatLocation {
	void valider(Location demande);
    void refuser(Location demande);
    String getEtat();
}

