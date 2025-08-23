import { Row } from 'react-bootstrap';
import PageMetaData from '@/components/PageTitle';
import { KycProvider } from '@/context/useKycContext';
import KycApp from './components/KyxApp';
const KycPage = () => {
  return <>
      <PageMetaData title="Kyc" />
      <Row className="g-1">
        <KycProvider>
          <KycApp />
        </KycProvider>
      </Row>
    </>;
};
export default KycPage;