import { Formik } from "formik";

export default function FormikForm() {
  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      onSubmit={(values, actions) => {
        setTimeout(() => {
          console.log(values);
          actions.resetForm();
          actions.setSubmitting(false);
        }, 1000);
      }}
      validate={(values) => {
        const errors = {};
        if (!values.email) {
          errors.email = "Required Email";
        } else if (!values.password) {
          errors.password = "Required Password";
        }
        return errors;
      }}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        isSubmitting,
      }) => (
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.email && touched.email && errors.email}
          <input
            type="password"
            name="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.password && touched.password && errors.password}
          <button type="submit">{isSubmitting ? "Loading..." : "Login"}</button>
        </form>
      )}
    </Formik>
  );
}
