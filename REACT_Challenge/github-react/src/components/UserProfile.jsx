
function UserProfile({userinfo}){

    const name = userinfo.name || "Not Available";
    const username = userinfo.login;
    const location = userinfo.location || "Not Available";
    const email = userinfo.email || "Not Available";
    const image = userinfo.avatar_url || "No Image Available";
   
    return(
        <div className='user_profile'>
            <div className='user_profile_img'>
                <img src={image} alt="user profile" />
            </div>
            <div className='user_profile_info'>
                <p className="user_item"><span className='bold'>Fullname</span>:  {name}</p>
                <p className="user_item"><span className='bold'>Username</span>:  {username}</p>
                <p className="user_item"><span className='bold'>Location</span>:  {location}</p>
                <p className="user_item"><span className='bold'>Email</span>:  {email}</p>         
            </div>
        </div>
    );
};

export default UserProfile;