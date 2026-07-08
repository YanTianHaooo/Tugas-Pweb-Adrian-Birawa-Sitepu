import React from 'react';

class About extends React.Component {
  render() {
    return (
      <div className="row align-items-center py-5">
        <div className="col-md-6">
          <h1 className="fw-bold">About Us</h1>
          <p className="text-secondary">
            Hi, We built this Website. Be Happy!
          </p>
        </div>

        <div className="col-md-6 text-center">
          <img
            src="/img/about.png"
            alt="About Us Illustration"
            className="img-fluid"
            style={{ maxWidth: '420px' }}
          />
        </div>
      </div>
    );
  }
}

export default About;
