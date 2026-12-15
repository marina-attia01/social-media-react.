export default function Avatar({ user }) {
  const name = user?.name || "?";

  if (user?.photo) {
    return <img className="avatar" src={user.photo} alt={name} />;
  }
  return <div className="avatar avatar-text">{name.charAt(0).toUpperCase()}</div>;
}
