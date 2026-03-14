function ProfileCard() {
  return (
    <div className="profile-card">
      <img
        className="profile-image"
        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
        alt="Profile"
      />
      <h2 className="profile-name">Emma Johnson</h2>
      <p className="profile-role">Frontend Developer</p>
      <p className="profile-description">
        I enjoy building clean and user-friendly web interfaces with React.
      </p>
      <button className="profile-button">Follow</button>
    </div>
  );
}

export default ProfileCard;