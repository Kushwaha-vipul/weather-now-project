const users = [];

export function findUserByUsername(username) {
  return users.find(user => user.username === username);
}

export function addUser(user) {
  users.push(user);
}
