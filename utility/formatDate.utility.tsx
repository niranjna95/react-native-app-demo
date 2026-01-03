export const FormatDate = (rawDate: Date): string => {
  let date = new Date(rawDate);

  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  let day = date.getDate();

  const formattedMonth = month < 10 ? `0${month}` : month;
  const formattedDay = day < 10 ? `0${day}` : day;
  return `${formattedDay}/${formattedMonth}/${year}`;
};
