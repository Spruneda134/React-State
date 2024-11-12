import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function FriendCard({friend, ditchHandler  }) {
  console.log("redrawing FriendCard")
  console.log(friend)


  return (
    <div className="card m-2 w-25" key={friend.index}>

      <div className="card-body">{friend.ditched === true ?
        <h5 className="card-title">{friend.name}</h5> :
        <h5 className="card-title" style={{color: 'red'}}>{friend.name}</h5>
      }
        <h6 className="card-subtitle mb-2 text-muted">{friend.description}</h6>
        <p className="card-text">{friend.comment}</p>

        {friend.ditched === true ?
        <button className="btn btn-danger" onClick={() => ditchHandler(friend.id)}>Ditch</button> :
        <></>
      }
      </div>
    </div>
  );
}

function App() {
  console.log("redrawing App...")

  // const [text, setText] = useState("type here");
    const msg = "but"

  const [friends, setFriends] = useState([
    {id: 0, name: "Alan Martinez", description: "same sense of humor", comment: "unreliable", ditched: false},
    {id: 1, name: "Erick Sosa", description: "dependable and funny", comment: "criminal", ditched: true},
    {id: 2, name: "Paul Farris", description: "great with people", comment: "lives far", ditched: true},
    {id: 3, name: "Mariano Rubelcava", description: "also in CS", comment: "don't hang with us", ditched: false},
    {id: 4, name: "Mario Ramirez", description: "known a long time", comment: "i was mean to him", ditched: false}
  ]);

  // const onType = (e) => {
  //   setText(e.currentTarget.value);

  // };

  const ditchHandler = (id) => {
    console.log("You clicked " + id);
    // console.log("You clicked " + friend.name);
    setFriends(prior => (prior.map(friend => 
        friend.id != id ? friend : {...friend, ditched: !friend.ditched})));
  }

  return (
    <div className="container">

        <h1 className="my-4">Friends</h1>

        <div className="row">
          {friends.map(friend => 
            <FriendCard key={friend.id} friend={friend} ditchHandler={ditchHandler}/>
          )}

        </div>

        <input type="textbox" defaultValue={msg}/>

    </div>
  );
}

export default App;