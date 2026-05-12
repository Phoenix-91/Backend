// User model - stores user data
class User {
  constructor(id, name, email, password) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password; // Password should be hashed before passing to constructor
    this.createdAt = new Date();
  }
}

export default User;