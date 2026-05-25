import path from 'path';

export const newUser = {
  name: 'Test Automation',
  email: () => `testuser_${Date.now()}@gmail.com`,
  password: 'Test@12345',
  title: 'Mr' as const,
  dob: { day: '10', month: 'March', year: '1995' },
  newsletter: true,
  specialOffers: true,
  firstName: 'Test',
  lastName: 'User',
  company: 'Automation Corp',
  address1: '123 Test Street',
  address2: 'Suite 456',
  country: 'India',
  state: 'Karnataka',
  city: 'Bengaluru',
  zipcode: '560001',
  mobileNumber: '1234567890',
};

// A pre-registered account for login tests (Testcase2, Testcase4)
export const existingUser = {
  name: 'Existing User',
  email: 'existing_testuser@gmail.com',
  password: 'Test@12345',
};

export const contactForm = {
  name: 'QA Tester',
  email: 'qatester@mailtest.com',
  subject: 'Automation Test Inquiry',
  message: 'This is an automated test message sent via Playwright.',
  filePath: path.resolve(__dirname, '../data-files/sample.txt'),
};