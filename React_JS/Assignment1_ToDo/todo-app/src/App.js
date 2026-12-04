
import React from 'react'
import './App.css';
import AddTask from './components/AddTask';
import Header from './components/Header';

class App extends React.Component {
  constructor(props) {
    super(props)
  
    this.state = {
       tasks : [],
    }
  }
  render() {
    return (
      <div className="App">
        <div className= "app-container">
          <Header/>
          <AddTask/>
          
      
        </div>
      
      </div>
    );
  }
}

export default App;
