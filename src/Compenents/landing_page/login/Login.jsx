import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "./login.css";
import { API_BASE_URL, DASHBOARD_URL } from "../../../api";
import { useAuth } from "../../../useAuth";

const Login = () => {
  const { setUser } = useAuth();
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);
  const { email, password } = inputValue;
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue((currentValue) => ({
      ...currentValue,
      [name]: value,
    }));
  };

  const handleError = (err) => {
    toast.error(err, {
      position: "bottom-left",
    });
  };
  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "bottom-left",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    let isRedirecting = false;

    try {
      const { data } = await axios.post(
        `${API_BASE_URL}/login`,
        {
          ...inputValue,
        },
        { withCredentials: true }
      );
      const { success, message, user } = data;

      if (success) {
        isRedirecting = true;
        handleSuccess(message);
        setUser(user);
        setTimeout(() => {
          window.location.href = DASHBOARD_URL;
        }, 500);
      } else {
        handleError(message);
      }
    } catch (error) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        handleError(error.response.data.message);
      } else {
        handleError("Something went wrong. Please try again.");
      }
    } finally {
      if (!isRedirecting) {
        isSubmittingRef.current = false;
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div
      className="container p-5 mt-0"
      style={{
        position: "relative",
        width: "1100px",
        maxWidth: "100%",
        margin: "0 auto",
        boxSizing: "border-box",
      }}
    >
      <div className="row login-layout">
        <div className="col-7 login-illustration">
          <div>
            <img className="mt-4" src="media\images\account_open.svg" alt="" />
          </div>
          <p className="mt-5 pt-3 m-4">
            By proceeding, you agree to the Zerodha&nbsp;
            <a
              style={{
                textDecoration: "none",
              }}
              href="https://zerodha.com/terms-and-conditions"
              target="_blank"
            >
              terms&nbsp;
            </a>
            &amp;&nbsp;
            <a
              style={{
                textDecoration: "none",
              }}
              href="https://zerodha.com/privacy-policy"
              target="_blank"
            >
              privacy policy
            </a>
          </p>
        </div>
        <div className="col-5 form-parent login-form">
          <div className="form_container container p-5">
            <h2>Login Account</h2>
            <form onSubmit={handleSubmit}>
              <div>
                <label htmlFor="login-email">Email</label>
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  value={email}
                  placeholder="Enter your email"
                  onChange={handleOnChange}
                  autoComplete="email"
                  disabled={isSubmitting}
                  required
                />
              </div>

              <div>
                <label htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  type="password"
                  name="password"
                  value={password}
                  placeholder="Enter your password"
                  onChange={handleOnChange}
                  autoComplete="current-password"
                  disabled={isSubmitting}
                  required
                />
              </div>
              <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
                {isSubmitting ? "Signing in..." : "Submit"}
              </button>
              <span>
                Already have an account? <Link to={"/signup"}>SignUp</Link>
              </span>
            </form>
            <ToastContainer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
