import React, { Component } from 'react'

export default class AddTask extends Component {
  render() {
    return (
        <div>
            <h4> New Task:</h4>
            <form className="add-form">
              <input type="text" name="title" placeholder='Task Title..' required/>
              <textarea name='description' placeholder="Task's description.."></textarea>
              <input type="submit" value="Add task" className="add-btn"/>
            </form>
        </div>
    )   
  }
}
