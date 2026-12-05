export const RegexEnum = {
  PASSWORD: /^[\s\S]{5,15}$/,
  // PASSWORD: /^((?=\S*?[A-Z])(?=\S*?[a-z])(?=\S*?[0-9]).{5,15})\S$/,
  NAME: /^[А-ЯЄЇІҐA-Z][А-ЯЄЇІҐа-яєїіґA-Za-z'’\- ]{1,29}$/,
  GROUP: /^[А-ЯЄЇІҐа-яєїіґA-Za-z0-9\s\-_]{2,10}$/i,
  PHONE_NUMBER: /^(?=(?:\D*\d){7,15}\D*$)\+?[\d\s().-]+$/,
};
