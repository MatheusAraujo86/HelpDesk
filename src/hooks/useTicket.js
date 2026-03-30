import { useContext } from "react";
import { TicketContext } from "../context/TicketContext";

export const useTicket = () => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error("useTicket deve ser usado dentro de um TicketProvider");
  }
  return context;
};
