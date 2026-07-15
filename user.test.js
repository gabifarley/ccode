const assert = require('assert');
const User = require('./user');

function run(name, fn) {
  try {
    fn();
    console.log(`PASS: ${name}`);
  } catch (err) {
    console.error(`FAIL: ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

run('constructor sets name and email', () => {
  const user = new User('Alice', 'alice@example.com');
  assert.strictEqual(user.name, 'Alice');
  assert.strictEqual(user.email, 'alice@example.com');
});

run('constructor rejects invalid email', () => {
  assert.throws(() => new User('Alice', 'not-an-email'));
});

run('greet returns greeting with name', () => {
  const user = new User('Bob', 'bob@example.com');
  assert.strictEqual(user.greet(), 'Hello, Bob!');
});

run('getName returns current name', () => {
  const user = new User('Carol', 'carol@example.com');
  assert.strictEqual(user.getName(), 'Carol');
});

run('setName updates name', () => {
  const user = new User('Dave', 'dave@example.com');
  user.setName('David');
  assert.strictEqual(user.getName(), 'David');
});

run('getEmail returns current email', () => {
  const user = new User('Eve', 'eve@example.com');
  assert.strictEqual(user.getEmail(), 'eve@example.com');
});

run('setEmail updates email with valid address', () => {
  const user = new User('Frank', 'frank@example.com');
  user.setEmail('frank2@example.com');
  assert.strictEqual(user.getEmail(), 'frank2@example.com');
});

run('setEmail rejects invalid address', () => {
  const user = new User('Grace', 'grace@example.com');
  assert.throws(() => user.setEmail('invalid'));
  assert.strictEqual(user.getEmail(), 'grace@example.com');
});

run('setEmail rejects non-string email even if it stringifies to a valid address', () => {
  const user = new User('Heidi', 'heidi@example.com');
  assert.throws(() => user.setEmail(['weird@example.com']), /Invalid email address/);
  assert.strictEqual(user.getEmail(), 'heidi@example.com');
});

run('constructor allows omitted phoneNumber', () => {
  const user = new User('Ivan', 'ivan@example.com');
  assert.strictEqual(user.getPhoneNumber(), undefined);
});

run('constructor accepts valid phoneNumber', () => {
  const user = new User('Judy', 'judy@example.com', '+1 555-123-4567');
  assert.strictEqual(user.getPhoneNumber(), '+1 555-123-4567');
});

run('setPhoneNumber updates phoneNumber with valid formats', () => {
  const user = new User('Kevin', 'kevin@example.com');
  user.setPhoneNumber('(555) 123-4567');
  assert.strictEqual(user.getPhoneNumber(), '(555) 123-4567');
  user.setPhoneNumber('5551234567');
  assert.strictEqual(user.getPhoneNumber(), '5551234567');
});

run('setPhoneNumber with undefined clears the phoneNumber', () => {
  const user = new User('Laura', 'laura@example.com', '5551234567');
  user.setPhoneNumber(undefined);
  assert.strictEqual(user.getPhoneNumber(), undefined);
});

run('setPhoneNumber rejects invalid phoneNumber', () => {
  const user = new User('Mallory', 'mallory@example.com');
  assert.throws(() => user.setPhoneNumber('123'), /Invalid phone number/);
  assert.throws(() => user.setPhoneNumber('call-me-maybe'), /Invalid phone number/);
  assert.throws(() => user.setPhoneNumber(5551234567), /Invalid phone number/);
  assert.throws(() => user.setPhoneNumber('-------'), /Invalid phone number/);
  assert.strictEqual(user.getPhoneNumber(), undefined);
});
