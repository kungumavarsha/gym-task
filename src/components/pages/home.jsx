import { lazy, Suspense, useState } from 'react';
import Navbar from '../nav';
import Hero from '../hero';
import Features from '../Features';
import About from '../About';
import Service from '../Service';
import ClubShowcase from '../ClubShowcase';
import Trainers from '../Trainers';
import Testimonials from '../Testimonials';
import Blog from '../Blog';
import Footer from '../Footer';
import { useScroll } from '../hooks/useScroll';

const ContactModal = lazy(() => import('../Contact'));

export default function Home() {
  const { scrolled, activeSection, scrollToSection } = useScroll();
  const [modalState, setModalState] = useState(null);

  const openBookModal = (presetGoal = 'Personal Training') => {
    setModalState({ type: 'book', presetGoal });
  };

  return (
    <div className="page-wrapper">
      <Navbar
        scrolled={scrolled}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onBookCall={() => openBookModal('Personal Training')}
      />

      <main>
        <Hero />
        <Features />
        <About onLearnMore={() => scrollToSection('services')} />
        <Service
          onSelectService={(service) =>
            setModalState({ type: 'service', data: service })
          }
        />
        <ClubShowcase onExplore={() => scrollToSection('trainers')} />
        <Trainers
          onSelectTrainer={(trainer) =>
            setModalState({ type: 'trainer', data: trainer })
          }
        />
        <Testimonials />
        <Blog
          onSelectArticle={(article) =>
            setModalState({ type: 'article', data: article })
          }
        />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onBookCall={() => openBookModal('Free Trial')}
      />

      {modalState && (
        <Suspense fallback={null}>
          <ContactModal
            key={`${modalState.type}-${modalState.presetGoal || modalState.data?.id || 'modal'}`}
            modalState={modalState}
            onClose={() => setModalState(null)}
            onBookTrainerOrService={(preset) => openBookModal(preset)}
          />
        </Suspense>
      )}
    </div>
  );
}
