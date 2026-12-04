import axios from 'axios';
import { useEffect, useState } from 'react';


const API_URL = "https://api.github.com/users/";

export const getUserInfo = async (userName, userClientId, userClientSecret) => {

    const gitApiCallLink = `${API_URL}${userName}?client_id=${userClientId}&client_secret=${userClientSecret}&sort=created`;
    try {
        const response = await axios.get(gitApiCallLink);
        return response.data;
    }
    catch (error) {
        console.error("Error fetching user info:", error);
        throw error;
    }
};

export const getUserRepos = async (userName, userClientId, userClientSecret) => {

    const gitApiCallLink = `${API_URL}${userName}/repos?client_id=${userClientId}&client_secret=${userClientSecret}&sort=created`; 

    try {
        const response = await axios.get(gitApiCallLink);
        return response.data;
    } 
    catch (error) {
        console.error("Error fetching user repos:", error);
        throw error;
    }   
};