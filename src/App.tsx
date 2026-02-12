import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './Pages/Landing/LandingPage';
import AnalysisPage from './Pages/Analysis/AnalysisPage';
import ResultPage from './Pages/Result/ResultPage';
import AdminPage from './Pages/Admin/AdminPage';
import PrivacyPage from './Pages/Privacy/PrivacyPage';
import PaymentGateway from './Pages/payment/PaymentGateway';


function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/analysis" element={<AnalysisPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/payment" element={<PaymentGateway />} />

        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
