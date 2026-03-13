import type { ErrorData } from "../types/book.types";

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
}

function StatusForm ({newStatus, setNewStatus, handleStatusSubmit, handleStatusDelete, statusExists, inputError}: StatusFormProps) {
return (
<form onSubmit={handleStatusSubmit}>
            <label htmlFor="status">Välj en lässtatus</label><br/>
            <select id="status" name="status" value={newStatus.status} onChange={(e) => setNewStatus({...newStatus, status: e.target.value})}>
                <option value="TOREAD">Vill läsa</option>
                <option value="READING">Läser</option>
                <option value="READ">Läst</option>
            </select> <br/>

        {inputError.status && (
            <p>{inputError.status}</p>
        )}
 
        <label htmlFor='pagesRead'>Antal sidor lästa:</label><br/>
        <input type='number' id='pagesRead' name='pagesRead' value={newStatus.pages_read} onChange={(e) => setNewStatus({...newStatus, pages_read: Number(e.target.value) })}></input><br/>

        {inputError.pages_read && (
            <p>{inputError.pages_read}</p>
        )}

        <label htmlFor='startedAt'>Började läsa:</label><br/>
        <input type='date' id='startedAt' name='startedAt' value={newStatus.started_at ? newStatus.started_at.toISOString().split("T")[0]: ""} onChange={(e) => setNewStatus({...newStatus, started_at: new Date(e.target.value) })}></input><br/>

        <label htmlFor='finishedAt'>Avslutades:</label><br/>
        <input type='date' id='finishedAt' name='finishedAt' value={newStatus.finished_at ? newStatus.finished_at.toISOString().split("T")[0]: ""} onChange={(e) => setNewStatus({...newStatus, finished_at: new Date(e.target.value) })}></input><br/>

        <div className="statusFormButtons">
        <input  type="submit" value={statusExists ? "Uppdatera" : "Lägg till"}></input>
        
        {statusExists &&(
          <button type="button" onClick={handleStatusDelete}>Ta bort</button>  
        )}
        </div>
</form>    
);

}
export default StatusForm;