import { createContext, useContext, useEffect, useState } from 'react';
import  getKycList  from '../app/(admin)/apps/kyc/UseKycData'; 

const KycContext = createContext(undefined);

export const useKycContext = () => {
  const context = useContext(KycContext);
  if (!context) {
    throw new Error('useKycContext can only be used within KycProvider');
  }
  return context;
};

export const KycProvider = ({ children }) => {
  const [kycList, setKycList] = useState([]);
  const [activeKyc, setActiveKyc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Optional: modals / offcanvas for KYC actions
  const [offcanvasStates, setOffcanvasStates] = useState({
    showKycDetail: false,
    showKycApproveModal: false,
    showKycRejectModal: false,
  });
const fetchKycList = async () => {
  setLoading(true);
  try {
    const data = await getKycList(); // API call
setKycList(data.kycs || []); // instead of setKycList(data)
  } catch (err) {
    setError(err.response?.data?.message || err.message || 'Failed to fetch KYC data');
  } finally {
    setLoading(false);
  }
};

const toggleKycDetail = () => {
  setOffcanvasStates(prev => ({ ...prev, showKycDetail: !prev.showKycDetail }));
};

const toggleApproveModal = () => {
  setOffcanvasStates(prev => ({ ...prev, showKycApproveModal: !prev.showKycApproveModal }));
};

const toggleRejectModal = () => {
  setOffcanvasStates(prev => ({ ...prev, showKycRejectModal: !prev.showKycRejectModal }));
};


  useEffect(() => {
    fetchKycList();
  }, []);

  return (
    <KycContext.Provider value={{
      kycList,
      activeKyc,
      loading,
      error,
      offcanvasStates,
      toggleKycDetail,
      toggleApproveModal,
      toggleRejectModal
    }}>
      {children}
    </KycContext.Provider>
  );
};
