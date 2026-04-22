package examen_final_A24;

public class ValidationAge implements ValidationStrategy {
	private int ageMinimum;

    public ValidationAge(int ageMinimum) {
        this.ageMinimum = ageMinimum;
    }

	@Override
	public boolean valider(Location demande) {
		// TODO Auto-generated method stub
		return demande.getAgeConducteur() >= ageMinimum;
	}
         
}
