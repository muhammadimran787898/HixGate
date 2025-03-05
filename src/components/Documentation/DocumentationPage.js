// DocumentationPage.jsx
import React, {useState, useEffect} from 'react';
import AuthenticationPage from './AuthenticationPage';
import CredentialsDisplay from '../credentialsDisplay/CredentialsDisplay';

const DocumentationPage = () => {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    // Function to check which section is in viewport
    const handleScroll = () => {
      const sections = document.querySelectorAll('.doc-section');
      let currentSection = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 100 && 
            window.scrollY < sectionTop + sectionHeight - 100) {
          currentSection = section.getAttribute('id');
        }
      });
      
      if (currentSection !== activeSection) {
        setActiveSection(currentSection);
        
        // Update URL without page reload
        history.replaceState(null, null, `#${currentSection}`);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Handle initial hash in URL
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeSection]);
  return (
    <div className="doc-container px-6">
      <section id="authentication" className="doc-section">
        <AuthenticationPage/>
      </section>

      <section id="patient-resources" className="doc-section">
      <AuthenticationPage/>
      </section>

      {/* Balance Section (sub-section) */}
      {/* <section id="balance" className="doc-section sub-section">
        <h3>Balance</h3>
        <p>Content for balance...</p>
      </section> */}

      {/* Transactions Section (sub-section) */}
      {/* <section id="transactions" className="doc-section sub-section">
        <h3>Transactions</h3>
        <p>Content for transactions...</p>
      </section> */}
    </div>
  );
};

export default DocumentationPage;