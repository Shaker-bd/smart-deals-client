import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../Context/AuthContext";

const Register = () => {
  const { googleSignIn } = use(AuthContext);

  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        console.log(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col">
        <div className="card bg-base-100 max-w-sm lg:w-md mx-auto shrink-0 shadow-2xl">
          <h1 className="text-5xl font-bold text-center">Register now!</h1>
          <p className="text-center mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600">
              Login
            </Link>
          </p>
          <form className="card-body">
            <fieldset className="fieldset">
              {/* Name */}
              <label className="label">Name</label>
              <input type="text" className="input w-full" placeholder="Name" />

              {/* Enail */}
              <label className="label">Email</label>
              <input
                type="email"
                className="input w-full"
                placeholder="Email"
              />
              {/* Photo Url */}
              <label className="label">Photo Url</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Photo Url"
              />
              {/* Password */}
              <label className="label">Password</label>
              <input
                type="password"
                className="input w-full"
                placeholder="Password"
              />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-neutral mt-4">
                Register
              </button>
            </fieldset>
          </form>
          <div className="divider">OR</div>
          <button
            onClick={handleGoogleSignIn}
            className="w-[90%] btn my-3 mx-auto"
          >
            {" "}
            Login with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
