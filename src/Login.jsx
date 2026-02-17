import { useInput } from "./useInput";

const validateEmail = (value) => {
  if (value.length === 0) {
    return "Email is required";
  }
  return null;
};

const validatePassword = (value) => {
  if (value.length === 0) {
    return "Password is required";
  }
  if (value.length <= 3) {
    return "Password must be at least 3 characters";
  }
  return null;
};

export default function Login() {
  const email = useInput(validateEmail);
  const password = useInput(validatePassword);

  const onSubmit = () => {
    if (!email.touched) {
      email.bind.onBlur();
    }
    if (!password.touched) {
      password.bind.onBlur();
    }

    console.log(password.error, email.error);

    if (password.error) {
      return;
    } else if (email.error) {
      return;
    } else {
      console.log(email.value, password.value);
    }
  };

  return (
    <form action={onSubmit}>
      <div>
        <input type="text" placeholder="email" {...email.bind} />
        {email.error && <p style={{ color: "red" }}>{email.error}</p>}
      </div>
      <div>
        <input type="password" placeholder="password" {...password.bind} />
        {password.error && <p style={{ color: "red" }}>{password.error}</p>}
      </div>
      <button type="submit">Login</button>
    </form>
  );
}
