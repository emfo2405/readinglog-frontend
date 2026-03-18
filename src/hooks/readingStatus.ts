//Importer för sidan
import { useEffect, useState } from "react";
import type { ErrorData, newReadingChoice } from "../types/book.types";
import { postChoices, getReadingStatus, updateReadingStatus, deleteReadingStatus} from "../apiReq/ReadingLogApi";

//States definieras för filen
export const useReadingStatus = (id: string | undefined, user: any, pageCount?: number) => {
        const [statusExists, setStatusExists] = useState<any | null>(null);
        const [newStatus, setNewStatus] = useState({status: "TOREAD", pages_read: 0, started_at: new Date(), finished_at: new Date()});
        const [inputError, setInputError] = useState<ErrorData>({});
        const [statusLoading, setStatusLoading] = useState<boolean>(false);
        const [confirmation, setConfirmation] = useState<boolean>(false);

//Validera input för en lässtatus
const validateInput = ((data: newReadingChoice) => {
    const validationErrors: ErrorData = {};

    //Kontroll av att status är ett av de tre giltiga alternativen
    if(data.status !== "READ" && data.status !== "READING" && data.status !== "TOREAD") {
        validationErrors.status = "Välj ett av alternativen"
    }
    //Kontroll av att antal lästa sidor inte är under noll
    if(data.pages_read && data.pages_read < 0) {
        validationErrors.pages_read = "Antalet sidor kan inte vara negativt"
    }
    //Om pageCount finns från googleBooks ska användarens lästa sidor inte överstiga det värdet
    if( pageCount && data.pages_read && data.pages_read > pageCount){
        validationErrors.pages_read = "Antalet lästa sidor kan inte vara fler än vad boken har"
    }

    return validationErrors;
});

//Hämta in lässtatus för en specifik bok och användare
useEffect(() => {
    //Om inte användare eller bok-id finns stoppas funktionen här
    const getReadingStatusFromUser = async () => {
    if(!user || !id) return;

    //Lässtatus hämtas in med funktionen getReadingStatus
    try{
        const getStatus = await getReadingStatus();
        //Filtrera på bokens id och den inloggade användarens id
        const findStatus = getStatus.find(
            (status) =>  status.google_book_id === id && status.user.id === Number(user.id)
        );

    //Om en status hittas med givet bok-id och användar-id sätts newStatus till den data som hittades eller default
    if(findStatus) {
        setNewStatus({
            status: findStatus.status,
            pages_read: findStatus.pages_read ? findStatus.pages_read : 0,
            started_at: findStatus.started_at ? new Date(findStatus.started_at) : new Date(),
            finished_at: findStatus.finished_at ? new Date(findStatus.finished_at) : new Date()
        });
        //Den hittade statusen läggs till som statusExists
        setStatusExists(findStatus);
    }
    //Om något går fel visas ett felmeddelande
    } catch (error) {
        console.error("Kunde inte läsa in status för boken")
    }   
    };
    //Funktionen körs med argumenten id och user
    getReadingStatusFromUser();

}, [id, user]);

//Hantera inskickningen av formulär för lässtatus
  const handleStatusSubmit = async(event:any) => {
    event.preventDefault();
//Om inte bok-id eller användare finns dyker felmeddelande upp
    if(!user || !id) {
        console.error("Användare eller bok-id saknas");
        return;
//Om bok-id och användare finns skapas newReadingChoice med bok-id från sidan och data från newStatus
    } 
        const newReadingChoice: newReadingChoice = {
            google_book_id: id,
            status: newStatus.status,
            pages_read: newStatus.pages_read,
            started_at: newStatus.started_at.toISOString().split("T")[0],
            finished_at: newStatus.finished_at.toISOString().split("T")[0]
        }
        //Validering av input görs med funktionen validateInput
        const validationErrors = validateInput(newReadingChoice);

        //Om det finns några fel sätts de till InputErrors
        if(Object.keys(validationErrors).length > 0){
            setInputError(validationErrors);
            return;
        //Annars sätts inputErrors till tomt
        } else {
            setInputError({});
        }

        
        try {
            setStatusLoading(true);
            //Om en status finns för boken och användaren ska den uppdateras med id från den existerande statusen och data från newReadingChoice
            if(statusExists) {
                await updateReadingStatus(statusExists.id, newReadingChoice);
            setStatusLoading(false);
            setConfirmation(true);
            //Om en status inte finns ska en ny skapas med newReadingChoice och data som sätts till newStatus i formuläret 
            } else {
            setStatusLoading(true);
            const newStatus = await postChoices(newReadingChoice);
            //Den skapade statusen sätts till statusExists
            setStatusExists(newStatus);   
            setStatusLoading(false);
            setConfirmation(true);
            }

            //Om något går fel dyker ett felmeddelande upp
        } catch(error) {
            console.error(error)
        }
  }

    //Hantera ett klick på radera-knappen för lässtatus
    const handleStatusDelete = async() => {
      try {
          //Funktionen deleteReadingStatus körs på den status som har satts till statusExists
          await deleteReadingStatus(statusExists.id);
          //Den tas bort från statusExists
          setStatusExists(null);
          //newStatus sätts till default-värden
          setNewStatus({status: "TOREAD", pages_read: 0, started_at: new Date(), finished_at: new Date()});
            //Sätt konfirmation till false
            setConfirmation(false);
          //Om något går fel ska felmeddelande visas
      }catch(error) {
          console.error("Lässtatusen kunde inte tas bort")
      }
    };

    //Funktioner och states som returneras
return {statusExists, newStatus, setNewStatus, inputError, statusLoading, handleStatusSubmit, handleStatusDelete, confirmation};
}