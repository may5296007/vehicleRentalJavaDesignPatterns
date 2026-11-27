package examen_final_A24;

import java.util.Map;

//strategie de validation pour permis
public class ValidationPermis implements ValidationStrategy {
	private Map<String, String> typesPermis;

    public ValidationPermis(Map<String, String> typesPermis) {
        this.typesPermis = typesPermis;
    }

	@Override
	public boolean valider(Location demande) {
		// TODO Auto-generated method stub
		String permisRequis = typesPermis.get(demande.getTypeVoiture());
        return permisRequis != null && permisRequis.equals(demande.getClassePermis());
	}
	
    
    
}
