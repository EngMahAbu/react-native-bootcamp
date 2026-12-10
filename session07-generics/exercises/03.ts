type SignupFormBase = {name: string, email: string, phone: string, password: string};

// type SignupFormError = {nameError: string, emailError: string, phoneError: string};

// draft as the user types — everything optional:
let draft: Partial<SignupFormBase> = {}; // filled gradually
draft = { ...draft, name: "john_s" };
draft = { ...draft, email: "john@example.com" };

// validation errors — one optional message per field:
const signupFormErrors: Partial<Record<keyof SignupFormBase, string>> = {};
if (!draft.password) signupFormErrors.password = "Password is required";

// driver
console.log(draft, signupFormErrors);
// { username: 'john_s', email: 'john@example.com' } { password: 'Password is required' }
