const PASSWORD_REGEX = /^(?=.*[0-9])(?=.*[^A-Za-z0-9])(?=.{8,})/;

const isStrongPassword = (password) => PASSWORD_REGEX.test(password);

module.exports = {
  isStrongPassword,
};
