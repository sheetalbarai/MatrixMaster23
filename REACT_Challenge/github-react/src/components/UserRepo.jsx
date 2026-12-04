import {useState, useEffect} from 'react'


function UserRepo({userrepos}){
    return (

        <div className='user_repos'>
            <h4>User Repositories</h4>

            <div className='repo_list'>
                {userrepos && userrepos.map((repo) => (
                <div key={repo.id} className='user_item'>
                    <a href={repo.html_url} target="_blank">{repo.name}</a>: <span>{repo.description || "description not available"}</span>
                </div>
                ))} 
            </div>   
        </div>
    );

};

export default UserRepo;