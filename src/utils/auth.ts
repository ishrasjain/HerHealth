export const isLoggedIn = () => {
  const user = localStorage.getItem("herhealth-user");

  if (!user) return false;

  try {
    return JSON.parse(user).loggedIn === true;
  } catch {
    return false;
  }
};