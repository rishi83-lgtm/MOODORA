import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Music2 } from "lucide-react";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { useAuth } from "../hooks/useAuth.js";
import MoodEmoji from "../components/emojis/MoodEmoji.jsx";
import { validateAuthForm } from "../utils/validators.js";
import { MoodoraFX } from "../animations.js";
import { LANGUAGES, normalizeLanguage } from "../services/languageConfig.js";

const EMPTY_VALUES = { name: "", email: "", password: "", confirmPassword: "" };

// Requirement 9: controlled forms validate input before calling the secure authentication REST endpoints.
export default function Auth() {
  const [mode, setMode] = useState("login");
  const [values, setValues] = useState(EMPTY_VALUES);
  const [visible, setVisible] = useState({ password: false, confirmPassword: false });
  const [rememberMe, setRememberMe] = useState(true);
  const [language, setLanguage] = useState(() => normalizeLanguage(localStorage.getItem("moodora-language")));
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login, register, sessionError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => MoodoraFX.init(), []);

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setInfo("");
    setFieldErrors({});
  };

  const updateValue = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "" }));
  };

  const updateLanguage = (event) => {
    const nextLanguage = normalizeLanguage(event.target.value);
    setLanguage(nextLanguage);
    localStorage.setItem("moodora-language", nextLanguage);
  };

  const submit = async (event) => {
    event.preventDefault();
    const errors = validateAuthForm(mode, values);
    setFieldErrors(errors);
    setError("");
    setInfo("");
    if (Object.keys(errors).length) return;

    setSubmitting(true);
    try {
      if (mode === "signup") {
        await register({ name: values.name, email: values.email, password: values.password, language });
      } else {
        // The checkbox sets the backend cookie/JWT lifetime; tokens stay out of browser storage.
        await login({ email: values.email, password: values.password, rememberMe, language });
      }
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  const field = (name, label, type, placeholder, options = {}) => (
    <label className="f" htmlFor={name}>
      <span>{label}</span>
      <div className="inp">
        <input
          id={name}
          name={name}
          type={options.toggle ? (visible[name] ? "text" : "password") : type}
          value={values[name]}
          placeholder={placeholder}
          autoComplete={options.autoComplete}
          required
          minLength={options.minLength}
          maxLength={options.maxLength}
          onChange={updateValue}
          aria-invalid={Boolean(fieldErrors[name])}
          aria-describedby={fieldErrors[name] ? `${name}-error` : undefined}
        />
        {options.toggle && (
          <button
            type="button"
            aria-label={visible[name] ? "Hide password" : "Show password"}
            onClick={() => setVisible((current) => ({ ...current, [name]: !current[name] }))}
          >
            {visible[name] ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {fieldErrors[name] && <small className="field-error" id={`${name}-error`}>{fieldErrors[name]}</small>}
    </label>
  );

  return (
    <main className="auth-page">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="auth-layout">
        <section className="brandside">
          <a className="logo" href="/" aria-label="Moodora home">
            <b className="grad"><Music2 size={20} /></b>
            <span>Moodora</span>
          </a>
          <div className="orb-wrap" aria-hidden="true">
            <i className="orbit-ring orbit-ring-one" />
            <i className="orbit-ring orbit-ring-two" />
            <div className="orb">
              <div className="equalizer">
                <i className="eq-bar" />
                <i className="eq-bar" />
                <i className="eq-bar" />
                <i className="eq-bar" />
                <i className="eq-bar" />
              </div>
            </div>
            <span className="orb-tag calm"><MoodEmoji mood="relaxed" size={25} /> Calm</span>
            <span className="orb-tag inspired"><MoodEmoji mood="motivated" size={25} /> Inspired</span>
            <span className="orb-tag serene"><MoodEmoji mood="romantic" size={25} /> Serene</span>
          </div>
          <div className="brand-copy">
            <h1>Feel Your Mood.<br /><span>Find Your Vibe.</span></h1>
            <p className="text-sm">Music, words and small rituals that match how you feel right now, then slow you down.</p>
          </div>
        </section>

        <section className="formside">
          <div className="card glass auth-card">
            <ErrorMessage message={error || sessionError} className="auth-alert" />
            {info && <p className="info-message" role="status">{info}</p>}

            {mode === "login" ? (
              <>
                <h2>Welcome back</h2>
                <p className="sub">Log in to pick up where you left off.</p>
                <label className="auth-language" htmlFor="language">
                  <span>Music and quote language</span>
                  <select id="language" value={language} onChange={updateLanguage}>
                    {LANGUAGES.map((option) => <option key={option.code} value={option.code}>{option.label}</option>)}
                  </select>
                  <small>Your choice will be used for recommendations after you select a mood.</small>
                </label>
                <form onSubmit={submit} noValidate>
                  {field("email", "Email", "email", "you@example.com", { autoComplete: "email", maxLength: 254 })}
                  {field("password", "Password", "password", "Your password", {
                    autoComplete: "current-password",
                    minLength: 8,
                    toggle: true,
                  })}
                  <div className="row auth-extras">
                    <label className="remember-check">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(event) => setRememberMe(event.target.checked)}
                      />
                      <span>Remember me</span>
                    </label>
                    <button
                      type="button"
                      className="link"
                      onClick={() => setInfo("Password reset email is not configured yet. Contact your Moodora administrator for help.")}
                    >
                      Forgot password?
                    </button>
                  </div>
                  <button className="btn main submit-btn" type="submit" disabled={submitting}>
                    {submitting ? "Please wait..." : "Log in"}
                  </button>
                  <p className="swap">
                    New to Moodora?{" "}
                    <button type="button" className="link" onClick={() => changeMode("signup")}>Create account</button>
                  </p>
                </form>
              </>
            ) : (
              <>
                <h2>Create your space</h2>
                <p className="sub">It takes less than a minute.</p>
                <label className="auth-language" htmlFor="signup-language">
                  <span>Music and quote language</span>
                  <select id="signup-language" value={language} onChange={updateLanguage}>
                    {LANGUAGES.map((option) => <option key={option.code} value={option.code}>{option.label}</option>)}
                  </select>
                  <small>Your choice will be used for recommendations after you select a mood.</small>
                </label>
                <form onSubmit={submit} noValidate>
                  {field("name", "Full name", "text", "Your name", { autoComplete: "name", maxLength: 80 })}
                  {field("email", "Email", "email", "you@example.com", { autoComplete: "email", maxLength: 254 })}
                  {field("password", "Password", "password", "At least 8 characters", {
                    autoComplete: "new-password",
                    minLength: 8,
                    toggle: true,
                  })}
                  {field("confirmPassword", "Confirm password", "password", "Repeat your password", {
                    autoComplete: "new-password",
                    minLength: 8,
                    toggle: true,
                  })}
                  <button className="btn main submit-btn" type="submit" disabled={submitting}>
                    {submitting ? "Please wait..." : "Create account"}
                  </button>
                  <p className="swap">
                    Already have an account?{" "}
                    <button type="button" className="link" onClick={() => changeMode("login")}>Log in</button>
                  </p>
                </form>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
