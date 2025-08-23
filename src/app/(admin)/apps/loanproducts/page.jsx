import { Row } from 'react-bootstrap';
import PageMetaData from '@/components/PageTitle';
import { LoanProductsProvider } from '@/context/useLoanProductsContext'; // ✅ ab milega
import LoanProductApp from './components/loanproductsApp';

const LoanProductsPage = () => {
  return (
    <>
      <PageMetaData title="Loan Products" />
      <Row className="g-1">
        <LoanProductsProvider>
          <LoanProductApp />
        </LoanProductsProvider>
      </Row>
    </>
  );
};

export default LoanProductsPage;
