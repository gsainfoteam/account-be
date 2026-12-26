import { GistEmailValidator } from './gistEmail.validator';

describe('GistEmailValidator', () => {
  const validator = new GistEmailValidator();

  it.each([
    'johndoe@gm.gist.ac.kr',
    'johndoe@gist.ac.kr',
    'JohnDoe@gm.gist.ac.kr',
    'john.doe@gist.ac.kr',
    'john_doe-1+tag%x@gm.gist.ac.kr',
    `${'a'.repeat(240)}@gm.gist.ac.kr`,
  ])('accepts %j', (email) => {
    expect(validator.validate(email)).toBe(true);
  });

  it.each([
    ['quoted local part', '"someone@other.example x"@gm.gist.ac.kr'],
    ['quoted local part', '"someone@other.example"@gist.ac.kr'],
    ['quoted plain local part', '"johndoe"@gm.gist.ac.kr'],
    ['angle brackets', '<someone@other.example>@gm.gist.ac.kr'],
    ['address list', 'someone@other.example,johndoe@gm.gist.ac.kr'],
    ['space in local part', 'john doe@gm.gist.ac.kr'],
    ['leading space', ' johndoe@gm.gist.ac.kr'],
    ['trailing space', 'johndoe@gm.gist.ac.kr '],
    ['multiple @', 'someone@other.example@gm.gist.ac.kr'],
    ['multiple @', 'johndoe@@gist.ac.kr'],
    ['look-alike domain', 'johndoe@evil-gist.ac.kr'],
    ['look-alike domain', 'johndoe@gm.gist.ac.kr.evil.example'],
    ['look-alike domain', 'johndoe@gmxgist.ac.kr'],
    ['other subdomain', 'johndoe@wrong.gist.ac.kr'],
    ['uppercase domain', 'johndoe@GM.GIST.AC.KR'],
    ['trailing newline', 'johndoe@gm.gist.ac.kr\n'],
    ['newline in local part', 'john\r\ndoe@gm.gist.ac.kr'],
    ['control character', 'john\u0000doe@gm.gist.ac.kr'],
    ['leading dot', '.johndoe@gm.gist.ac.kr'],
    ['trailing dot', 'johndoe.@gm.gist.ac.kr'],
    ['consecutive dots', 'john..doe@gm.gist.ac.kr'],
    ['missing local part', '@gm.gist.ac.kr'],
    ['too long', `${'a'.repeat(241)}@gm.gist.ac.kr`],
    ['empty string', ''],
  ])('rejects %s: %j', (_, email) => {
    expect(validator.validate(email)).toBe(false);
  });

  it.each([[undefined], [null], [1], [{}], [['johndoe@gm.gist.ac.kr']]])(
    'rejects non-string %j',
    (value) => {
      expect(validator.validate(value)).toBe(false);
    },
  );
});
