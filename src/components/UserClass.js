import React from 'react';
import ShimmerCard from './ShimmerCard';

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      userInfo: {
        name: '',
        location: '',
        avatar_url: '',
        loading: true,
      },
    };
  }

  async componentDidMount() {
    const data = await fetch(
      'https://api.github.com/users/CodeToUpgradeYourself'
    );
    const json = await data.json();
    const { name, location, avatar_url } = json;
    this.setState({
      userInfo: { ...json, loading: false },
    });
  }

  componentDidUpdate() {
    console.log('Called componentDidUpdate');
  }

  componentWillUnmount() {
    console.log('Called componentWillUnmount');
  }

  render() {
    const { name, location, avatar_url, loading } = this.state.userInfo;
    return loading ? (
      <ShimmerCard></ShimmerCard>
    ) : (
      <div className="user-card">
        <div style={{ display: 'flex', gap: 'equal' }}>
          <h1>Name: {name}</h1>
          <img
            className="round-image"
            src={avatar_url}
            alt=""
            style={{ height: '50px' }}
          />
        </div>
        <h2>Location: {location}</h2>
        <h2>Contact: 8860956889</h2>
      </div>
    );
  }
}

export default UserClass;

/*
 ########## Mounting ########
 1. contructor called
 2. render called (dummy)
      <HTML dummy>
 3. componentDidMount called
        <API Called>
        <this.setState> State variable is updated

 ############### UPDATING ####################
 1. render(API Data)
 2. <HTML API Data>
 3. componentDidUpadate() called
*/
