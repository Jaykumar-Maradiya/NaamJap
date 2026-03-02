import { atom } from 'jotai';

// Create an atom to store for permissions
export const PermissionListsAtom = atom({
   inquiry: null,
   quotation: null,
   salesOrder : null,
   deliveryOrder : null, 
   customer: null, //for storing the "customer" string
});