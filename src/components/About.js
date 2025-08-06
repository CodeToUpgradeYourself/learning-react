import { Component } from 'react';
import UserClass from './UserClass';

class About extends Component {
  constructor(props) {
    super(props);
    console.log('About contructor called');
  }

  componentDidMount() {
    console.log('About did mount called');
  }
  render() {
    console.log('About render called');
    return (
      <section className="about-section">
        <div className="about-container">
          <h1>About Us</h1>
          <p className="subtitle">
            We're passionate about delivering great experiences.
          </p>

          <div className="content">
            <UserClass></UserClass>
            <p>
              At <strong>Foodies Inc.</strong>, we believe in bringing joy to
              your plate with every bite. Founded in 2021, we’ve worked hard to
              connect people with their favorite meals quickly and reliably.
              Whether it's your go-to comfort food or a bold new flavor — we’re
              here to make every order special.
            </p>

            <p>
              Our team is built on passion, collaboration, and a constant hunger
              for improvement (and good food!). We’re not just another delivery
              service — we’re your trusted food partner, one delivery at a time.
            </p>

            <p>
              Thank you for choosing us. We’re excited to serve you better,
              every single day.
            </p>
          </div>
        </div>
      </section>
    );
  }
}

export default About;
