
import './App.css';
import axios from 'axios';
import { useEffect, useState } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import UserProfile from './components/UserProfile';
import UserRepo from './components/UserRepo';

import { getUserInfo, getUserRepos } from './services/gitApi';


function App() {

    const [userinfo, setUserInfo] = useState({});
    const [userrepos, setUserRepos] = useState([]);

    const userName = import.meta.env.VITE_GIT_USER_NAME;
    const userClientId = import.meta.env.VITE_GIT_CLIENT_ID;
    const userClientSecret = import.meta.env.VITE_GIT_CLIENT_SECRET;

    useEffect(() => {

      const gitUserData = async() => {
          try {
            const info = await getUserInfo(userName, userClientId, userClientSecret);
            setUserInfo(info);

            const repos = await getUserRepos(userName, userClientId, userClientSecret);
            setUserRepos(repos);
          }
          catch (error) {
            console.error("Error fetching git user data:", error);
          }
      }

      gitUserData ();

    }, []); // Empty the array so that useEffect runs only once.


  return (
    <div className="app_container">
      <Navbar /> 
      <UserProfile userinfo={userinfo} />
      <UserRepo userrepos={userrepos} />
      <Footer />
    </div>
  )
}

export default App
