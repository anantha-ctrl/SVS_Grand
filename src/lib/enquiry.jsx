import { createContext, useCallback, useContext, useState } from 'react';
import EnquiryModal from '../components/ui/EnquiryModal';

const EnquiryContext = createContext({ openEnquiry: () => {}, closeEnquiry: () => {} });

export const useEnquiry = () => useContext(EnquiryContext);

export default function EnquiryProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openEnquiry = useCallback(() => setOpen(true), []);
  const closeEnquiry = useCallback(() => setOpen(false), []);

  return (
    <EnquiryContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}
      <EnquiryModal open={open} onClose={closeEnquiry} />
    </EnquiryContext.Provider>
  );
}
