import { useForm } from "react-hook-form";
import "../styles/form-playground.css";

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function FormPlayground() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onChange",
  });

  let submittedData: FormValues | undefined;
  const [password, confirmPassword] = watch(["password", "confirmPassword"]);
  const onSubmit = (data: FormValues) => {
    if (errors) return;
    submittedData = data;
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label>First name</label>
          <input
            {...register("firstName", {
              minLength: {
                value: 2,
                message: "Must be more than 2 characters",
              },
              required: "Must fill",
            })}
          />
          {errors.firstName && <span>{errors.firstName.message}</span>}
        </div>
        <div>
          <label>Last name</label>
          <input
            {...register("lastName", {
              minLength: {
                value: 2,
                message: "Must be more than 2 characters",
              },
              required: "Must fill",
            })}
          />
          {errors.lastName && <span>{errors.lastName.message}</span>}
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            {...register("email", {
              minLength: 8,
              required: "At least 8 characters",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
          />
          {errors.email && <span>{errors.email.message}</span>}
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            {...register("password", {
              minLength: {
                value: 8,
                message: "At least 8 characters",
              },
              required: "Must fill",
            })}
          />
          {errors.password && <span>{errors.password.message}</span>}
        </div>
        <div>
          <label>Confirm password</label>
          <input
            type="password"
            {...register("confirmPassword", {
              minLength: {
                value: 8,
                message: "At least 8 characters",
              },
              required: "Must fill",
            })}
          />
          {errors.confirmPassword && (
            <span>{errors.confirmPassword.message}</span>
          )}
        </div>

        <button type="button" onClick={() => reset()}>
          Reset
        </button>
        <button type="submit">Submit</button>
      </form>

      {submittedData && <p>{JSON.stringify(submittedData)}</p>}

      {password.trim() !== confirmPassword.trim() && (
        <p>Confirmation password is not the same as password</p>
      )}
    </div>
  );
}
