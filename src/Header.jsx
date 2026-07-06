function Header({ loggedIn, onLogout }) {
  return (
    <header>
      <h1>Task Tracker</h1>
      <p>A full-stack task management app</p>

      {loggedIn && (
        <button className="logout-btn" onClick={onLogout}>
          Log Out
        </button>
      )}
    </header>
  );
}

export default Header;