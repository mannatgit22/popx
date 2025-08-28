export const saveUser = (userData) => {
  localStorage.setItem('popx_user', JSON.stringify(userData));
};

export const getUser = () => {
  const userData = localStorage.getItem('popx_user');
  return userData ? JSON.parse(userData) : null;
};

export const removeUser = () => {
  localStorage.removeItem('popx_user');
};

export const isUserLoggedIn = () => {
  return getUser() !== null;
};