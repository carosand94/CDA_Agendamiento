let users = [];
let id = 1;

const User = {
  getAll() {
    return users;
  },

  create(user) {
    user.id = id++;
    users.push(user);
    return user;
  }
};

export default User