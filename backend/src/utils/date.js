const startOfDayUtc = (input = new Date()) => {
  const date = new Date(input);
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
};

const addDaysUtc = (input, amount) => {
  const date = new Date(input);
  date.setUTCDate(date.getUTCDate() + amount);
  return date;
};

module.exports = {
  startOfDayUtc,
  addDaysUtc,
};
