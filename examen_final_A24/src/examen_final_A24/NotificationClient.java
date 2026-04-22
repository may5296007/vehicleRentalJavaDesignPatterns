package examen_final_A24;

public class NotificationClient implements ObservateurLocation{
	
	@Override
	public void notifier(Location demande) {
		// TODO Auto-generated method stub
	    System.out.println("votre demande est " + demande.getEtat().getEtat());
	}

}