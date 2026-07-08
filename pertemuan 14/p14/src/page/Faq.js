import React from 'react';

class Faq extends React.Component {
  constructor(props) {
    super(props);
    this.faqs = [
      {
        question: 'How many items of print books can I borrow from the library?',
        answer: 'You can borrow up to 10 copies of print books per loan.'
      },
      {
        question: 'How long can I borrow the collections?',
        answer: 'Our borrowing period is 10 days.'
      },
      {
        question: 'How many times can I renew the borrowed item(s)?',
        answer:
          'The borrowed item(s) can be renewed once, but when the item(s) is reserved by others, renewal is not allowed.'
      }
    ];
  }

  render() {
    return (
      <div className="py-4">
        <h2 className="fw-bold mb-4">Frequently Asked Questions (FAQs)</h2>
        {this.faqs.map((faq, index) => (
          <div key={index} className="mb-3">
            <p className="fw-bold mb-1">{faq.question}</p>
            <p className="text-secondary">{faq.answer}</p>
          </div>
        ))}
      </div>
    );
  }
}

export default Faq;
