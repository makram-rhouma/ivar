import { expect, test } from 'vitest';
import { EMPTY_FORM, toPayload, validateContact } from './contact';

test('flags missing name, bad email and short message', () => {
  expect(validateContact({ ...EMPTY_FORM, email: 'nope', message: 'short' })).toEqual({ full_name: 'v_name', email: 'v_email', message: 'v_message' });
});

test('accepts a valid message and drops the honeypot from the payload', () => {
  const f = { ...EMPTY_FORM, full_name: ' Sara ', email: 'Sara@Example.com ', message: 'I would like to book a session.', company: 'bot' };
  expect(validateContact(f)).toEqual({});
  expect(toPayload(f)).toEqual({ full_name: 'Sara', email: 'sara@example.com', phone: '', subject: '', message: 'I would like to book a session.' });
});
