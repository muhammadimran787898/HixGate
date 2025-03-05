// ScrollLink.jsx
import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';

const ScrollLink = ({ to, children, ...props }) => {
    const navigate = useNavigate();
    
    const handleClick = (e) => {
      e.preventDefault();
      
      const hashIndex = to.indexOf('#');
      const hash = hashIndex !== -1 ? to.substring(hashIndex) : '';
      const path = hashIndex !== -1 ? to.substring(0, hashIndex) : to;
      
      if (window.location.pathname !== path) {
        navigate(to);
        return;
      }
      
      if (hash) {
        const id = hash.substring(1);
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          navigate(to, { replace: true });
        }
      }
    };
    
    return (
      <a href={to} onClick={handleClick} {...props}>
        {children}
      </a>
    );
  };

export default ScrollLink;