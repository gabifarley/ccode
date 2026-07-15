const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?(?=.*\d)[\d\s\-().]{7,20}$/;

class User {
  constructor(name, email, phoneNumber) {
    this.name = name;
    this.setEmail(email);
    this.setPhoneNumber(phoneNumber);
  }

  greet() {
    return `Hello, ${this.name}!`;
  }

  getName() {
    return this.name;
  }

  setName(name) {
    this.name = name;
  }

  getEmail() {
    return this.email;
  }

  setEmail(email) {
    if (typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
      throw new Error(`Invalid email address: ${email}`);
    }
    this.email = email;
  }

  getPhoneNumber() {
    return this.phoneNumber;
  }

  setPhoneNumber(phoneNumber) {
    if (phoneNumber === undefined) {
      this.phoneNumber = undefined;
      return;
    }
    if (typeof phoneNumber !== 'string' || !PHONE_REGEX.test(phoneNumber)) {
      throw new Error(`Invalid phone number: ${phoneNumber}`);
    }
    this.phoneNumber = phoneNumber;
  }
}

module.exports = User;
