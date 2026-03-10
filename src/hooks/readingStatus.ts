import { useEffect, useState } from "react";
import type { ErrorData, newReadingChoice } from "../types/book.types";
import { postChoices, getReadingStatus, updateReadingStatus, deleteReadingStatus} from "../apiReq/ReadingLogApi";

export const useReadingStatus = (id: string | undefined, user: any) => {
        const [statusExists, setStatusExists] = useState<any | null>(null);
        const [newStatus, setNewStatus] = useState({status: "TOREAD", pages_read: 0, started_at: new Date(), finished_at: new Date()});
        const [inputError, setInputError] = useState<ErrorData>({});
        const [loading, setLoading] = useState<boolean>(false);

//Validera input för en lässtatus
const validateInput = ((data: newReadingChoice, pageCount?: number) => {
    const validationErrors: ErrorData = {};

    if(data.status !== "READ" && data.status !== "READING" && data.status !== "TOREAD") {
        validationErrors.status = "Välj ett av alternativen"
    }

    if(data.pages_read && data.pages_read < 0) {
        validationErrors.pages_read = "Antalet sidor kan inte vara negativt"
    }

    if( pageCount && data.pages_read && data.pages_read > pageCount){
        validationErrors.pages_read = "Antalet lästa sidor kan inte vara fler än vad boken har"
    }

    return validationErrors;
});

//Hämta in lässtatus för en specifik bok och användare
useEffect(() => {
    const getReadingStatusFromUser = async () => {
    if(!user || !id) return;

    try{
        const getStatus = await getReadingStatus();
        //Filtrera på bokens id och den inloggade användaren
        const findStatus = getStatus.find(
            (status) =>  status.google_book_id === id && status.user.id === Number(user.id)
        );

    if(findStatus) {
        setNewStatus({
            status: findStatus.status,
            pages_read: findStatus.pages_read ? findStatus.pages_read : 0,
            started_at: findStatus.started_at ? new Date(findStatus.started_at) : new Date(),
            finished_at: findStatus.finished_at ? new Date(findStatus.finished_at) : new Date()
        });
        setStatusExists(findStatus);
    }
    } catch (error) {
        console.error("Kunde inte läsa in status för boken")
    }   
    };
    getReadingStatusFromUser();

}, [id, user]);

//Hantera inskickningen av formulär för lässtatus
  const handleStatusSubmit = async(event:any) => {
    event.preventDefault();
//Om inte bok-id eller användare finns dyker felmeddelande upp
    if(!user || !id) {
        console.error("Användare eller bok-id saknas");
        return;
//Om bok-id och användare finns läggs en lässtatus till som new choice och skickas med postChoices
    } 
        const newReadingChoice: newReadingChoice = {
            google_book_id: id,
            status: newStatus.status,
            pages_read: newStatus.pages_read,
            started_at: newStatus.started_at.toISOString().split("T")[0],
            finished_at: newStatus.finished_at.toISOString().split("T")[0]
        }
        const validationErrors = validateInput(newReadingChoice);

        if(Object.keys(validationErrors).length > 0){
            setInputError(validationErrors);
            return;
        } else {
            setInputError({});
        }

        try {
            setLoading(true);
            if(statusExists) {
                await updateReadingStatus(statusExists.id, newReadingChoice);
                console.log("Lässtatus uppdaterad");
                
            } else {
            const newStatus = await postChoices(newReadingChoice);
            setStatusExists(newStatus);
            console.log("Lässtatus skapas!")    
            }

        } catch(error) {
            console.error(error)
        }
  }

    //Hantera ett klick på radera-knappen för lässtatus
    const handleStatusDelete = async() => {
      try {
          setLoading(true);
          await deleteReadingStatus(statusExists.id);
          setStatusExists(null);
          setNewStatus({status: "TOREAD", pages_read: 0, started_at: new Date(), finished_at: new Date()});
  
      }catch(error) {
          console.error("Lässtatusen kunde inte tas bort")
      }
    };

return {statusExists, newStatus, setNewStatus, inputError, loading, handleStatusSubmit, handleStatusDelete};
}