import Header from './components/Header';
import Hero from './components/Hero';
import OverviewSection from './components/OverviewSection';
import MarketSection from './components/MarketSection';
import RolesSection from './components/RolesSection';
import ProductsSection from './components/ProductsSection';
import PlantSection from './components/PlantSection';
import ClientsSection from './components/ClientsSection';
import CentreSection from './components/CentreSection';
import InvestmentSection from './components/InvestmentSection';
import WorkflowSection from './components/WorkflowSection';
import SupportSection from './components/SupportSection';
import StepsSection from './components/StepsSection';
import FaqSection from './components/FaqSection';
import EnquireSection from './components/EnquireSection';
import Footer from './components/Footer';
import MobileDock from './components/MobileDock';

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <OverviewSection />
        <MarketSection />
        <RolesSection />
        <ProductsSection />
        <PlantSection />
        <ClientsSection />
        <CentreSection />
        <InvestmentSection />
        <WorkflowSection />
        <SupportSection />
        <StepsSection />
        <FaqSection />
        <EnquireSection />
      </main>
      <Footer />
      <MobileDock />
    </>
  );
}
