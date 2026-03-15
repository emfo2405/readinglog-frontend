import type { ErrorData } from "../types/book.types";
//Props för vad som ska skickas med till StatusForm
interface StatusFormProps {
    newStatus: {
        status: string;
        pages_read: number;
        started_at: Date;
        finished_at: Date;
    };
    setNewStatus: (status: any) => void;
    handleStatusSubmit: (event: any) => void;
    handleStatusDelete: () => void;
    statusExists: any;
    inputError: ErrorData;
    loading: boolean;
    confirmation: boolean;
}

//Funktion för hur StatusForm ska struktureras och vilka argument som ska skickas med definierade av StatusFormProps
function StatusForm ({newStatus, setNewStatus, handleStatusSubmit, handleStatusDelete, statusExists, inputError, loading, confirmation}: StatusFormProps) {
return (
    //När formuläret skickas in hanteras det av funktionen handleStatusSubmit
<form onSubmit={handleStatusSubmit}>
            <label htmlFor="status">Välj en lässtatus</label><br/>
                {/*Nya inputs i formuläret ska uppdatera värden i newStatus */}
            <select id="status" name="status" value={newStatus.status} onChange={(e) => setNewStatus({...newStatus, status: e.target.value})}>
                <option value="TOREAD">Vill läsa</option>
                <option value="READING">Läser</option>
                <option value="READ">Läst</option>
            </select> <br/>
    {/*Felmeddelanden ska visas här*/}
        {inputError.status && (
            <p className="errorStatus">{inputError.status}</p>
        )}
 
        <label htmlFor='pagesRead'>Antal sidor lästa:</label><br/>
        <input type='number' id='pagesRead' name='pagesRead' value={newStatus.pages_read} onChange={(e) => setNewStatus({...newStatus, pages_read: Number(e.target.value) })}></input><br/>
    {/*Felmeddelanden ska visas här*/}
        {inputError.pages_read && (
            <p className="errorPages">{inputError.pages_read}</p>
        )}

        <label htmlFor='startedAt'>Började läsa:</label><br/>
        <input type='date' id='startedAt' name='startedAt' value={newStatus.started_at ? newStatus.started_at.toISOString().split("T")[0]: ""} onChange={(e) => setNewStatus({...newStatus, started_at: new Date(e.target.value) })}></input><br/>

        <label htmlFor='finishedAt'>Avslutades:</label><br/>
        <input type='date' id='finishedAt' name='finishedAt' value={newStatus.finished_at ? newStatus.finished_at.toISOString().split("T")[0]: ""} onChange={(e) => setNewStatus({...newStatus, finished_at: new Date(e.target.value) })}></input><br/>

        <div className="statusFormButtons">
            {/*Om en status finns för användaren ska knappen visa uppdatera annars lägg till*/}
        <input  type="submit" value={statusExists ? "Uppdatera" : "Lägg till"}></input>
        
            {/*Om en status finns ska en radera-knapp som kopplas till handlestatusdelete finnas med*/}
        {statusExists &&(
          <button type="button" onClick={handleStatusDelete}>Ta bort</button>  
        )}

        {loading && <p className="loading">Kontrollerar uppgifter...</p>}
        {confirmation && <p className="confirmation">Din status är uppdaterad!</p>}

        </div>
</form>    
);

}
export default StatusForm;