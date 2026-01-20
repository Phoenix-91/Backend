const bcrypt = require('bcryptjs');

class User {
  constructor(id, name, email, password) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = bcrypt.hashSync(password, 10); // Hash password
  }

  // Method to check password
  checkPassword(password) {
    return bcrypt.compareSync(password, this.password);
  }
}

module.exports = User;