import Header from './sections/Header';
import Hero from './sections/Hero';
import Menu from './sections/Menu';
import Testimonials from './sections/Testimonials';
import OrderSection from './sections/OrderSection';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Menu />
        <Testimonials />
        <OrderSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
