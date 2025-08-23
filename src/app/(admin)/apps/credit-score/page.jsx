import { Row } from 'react-bootstrap';
import PageMetaData from '@/components/PageTitle';
import { CreditScoreProvider } from '@/context/userCreditScoreContext';
import CreditScoreApp from './components/credit-cardapp';
const KycPage = () => {
  return <>
      <PageMetaData title="Kyc" />
      <Row className="g-1">
        <CreditScoreProvider>
          <CreditScoreApp />
        </CreditScoreProvider>
      </Row>
    </>;
};
export default KycPage;