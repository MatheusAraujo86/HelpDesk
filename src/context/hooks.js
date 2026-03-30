import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { TicketContext } from "./TicketContext";
import { UIContext } from "./UIContext";

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
};

export const useTicket = () => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error("useTicket deve ser usado dentro de um TicketProvider");
  }
  return context;
};

export const useUI = () => {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error("useUI deve ser usado dentro de um UIProvider");
  }
  return context;
};
