import logo from './logo.svg';
import './App.css';

function Example(props) {
  return (
    <div className="card m-2 w-25" key={props.item.index}>

      <div className="card-body">{props.item.ditched === true ?
        <h5 className="card-title">{props.item.name}</h5> :
        <h5 className="card-title" style={{color: 'red'}}>{props.item.name}</h5>
      }
        <h6 className="card-subtitle mb-2 text-muted">{props.item.description}</h6>
        <p className="card-text">{props.item.comment}</p>

        {props.item.ditched === true ?
        <button className="btn btn-danger">Ditch</button> :
        <></>
      }
      </div>
    </div>
  );
}

function App() {

  const friends = [
    {id: 0, name: "Alan Martinez", description: "same sense of humor", comment: "unreliable", ditched: false},
    {id: 1, name: "Erick Sosa", description: "dependable and funny", comment: "criminal", ditched: true},
    {id: 2, name: "Paul Farris", description: "great with people", comment: "lives far", ditched: true},
    {id: 3, name: "Mariano Rubelcava", description: "also in CS", comment: "don't hang with us", ditched: false},
    {id: 4, name: "Mario Ramirez", description: "known a long time", comment: "i was mean to him", ditched: false}
  ];

  return (
    <div className="container">

        <h1 className="my-4">Friends</h1>

        

        <div className="row">
          {friends.map(item => 
            <Example key={item.id} item={item} />
          )}

            {/* <div className="card m-2 w-25">
                <div className="card-body">
                    <h5 className="card-title">Mary Mary</h5>
                    <h6 className="card-subtitle mb-2 text-muted">Quite friendly</h6>
                    <p className="card-text">Occasionally contrary, if I'm being honest.</p>
                    <button className="btn btn-danger">Ditch</button>
                </div>
            </div> */}
        </div>

    </div>
  );
}

export default App;
