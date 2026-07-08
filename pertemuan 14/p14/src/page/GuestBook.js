import React from 'react';

class GuestBook extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      guests: []
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(event) {
    this.setState({ name: event.target.value });
  }

  handleSubmit(event) {
    event.preventDefault();

    const name = this.state.name.trim();
    if (name === '') {
      return;
    }

    const newGuest = {
      name: name,
      time: new Date().toLocaleString()
    };

    this.setState({
      guests: [newGuest, ...this.state.guests],
      name: ''
    });
  }

  render() {
    return (
      <div className="py-4">
        <h2 className="fw-bold mb-4">Guest Book</h2>

        <form onSubmit={this.handleSubmit}>
          <div className="input-group mb-4">
            <input
              type="text"
              className="form-control"
              placeholder="Guest's Name"
              value={this.state.name}
              onChange={this.handleChange}
            />
            <button className="btn btn-success" type="submit">
              Submit
            </button>
          </div>
        </form>

        <div className="list-group">
          {this.state.guests.map((guest, index) => (
            <div
              key={index}
              className="list-group-item d-flex align-items-center gap-3"
            >
              <span className="badge bg-success">{guest.time}</span>
              <span>{guest.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default GuestBook;
