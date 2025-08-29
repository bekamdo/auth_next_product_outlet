import { useAuthStore } from "./../store/auth";

export default function Navbar() {
  const { user, logout } = useAuthStore();

  return (
    <nav>
      {user ? (
        <>
          <span>Welcome, {user.first_name}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <a href="/login">Login</a>
      )}
    </nav>
  );
}
