import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

const AccordionItem = ({ title, content, isOpen, onClick }) => {
  return (
    <div className={`accordion__item ${isOpen ? 'accordion__item--open' : ''}`}>
      <button className="accordion__trigger" onClick={onClick} aria-expanded={isOpen}>
        <span>{title}</span>
        <FiChevronDown className="accordion__icon" size={20} />
      </button>
      <div className="accordion__content" aria-hidden={!isOpen}>
        <div className="accordion__body">
          {content}
        </div>
      </div>
    </div>
  );
};

const Accordion = ({ items = [], allowMultiple = false }) => {
  const [openIndexes, setOpenIndexes] = useState([0]); // First item open by default

  const toggleItem = (index) => {
    if (allowMultiple) {
      setOpenIndexes(prev => 
        prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
      );
    } else {
      setOpenIndexes(prev => prev.includes(index) ? [] : [index]);
    }
  };

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          isOpen={openIndexes.includes(index)}
          onClick={() => toggleItem(index)}
        />
      ))}
    </div>
  );
};

export default Accordion;
