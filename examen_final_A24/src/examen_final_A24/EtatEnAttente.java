package examen_final_A24;

public class EtatEnAttente implements EtatLocation {

	@Override
	public void valider(Location demande) {
		// TODO Auto-generated method stub
		demande.setEtat(new EtatValidee());
		
	}

	@Override
	public void refuser(Location demande) {
		// TODO Auto-generated method stub
		demande.setEtat(new EtatRefusee());
		
	}

	@Override
	public String getEtat() {
		// TODO Auto-generated method stub
		return ("en attente");
	}
	
}
