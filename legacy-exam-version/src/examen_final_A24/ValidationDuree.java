package examen_final_A24;


//strategie de validation de la duree
public class ValidationDuree implements ValidationStrategy {

	private int dureeMinimum;

    public ValidationDuree(int dureeMinimum) {
        this.dureeMinimum = dureeMinimum;
    }

	@Override
	public boolean valider(Location demande) {
		// TODO Auto-generated method stub
		return demande.getDureeLocation() >= dureeMinimum;
	}
    
    
}
