import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";
import { loginUser, registerUser } from "../lib/api";

export default function LoginModal({ isOpen, onClose }) {
  const { language } = useLanguage();
  const t = translations[language].loginModal;

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const modalRef = useRef(null);
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setFormData({ name: "", email: "", password: "", confirmPassword: "" });
      setErrors({});
      setTimeout(() => firstInputRef.current?.focus(), 100);
    }
  }, [isOpen, isLogin]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (errors[e.target.id]) {
      setErrors({ ...errors, [e.target.id]: "" });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!isLogin && !formData.name.trim()) {
      newErrors.name = "El nombre es obligatorio";
    }
    if (!formData.email.trim()) {
      newErrors.email = "El correo es obligatorio";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Correo inválido";
    }
    if (!formData.password) {
      newErrors.password = "La contraseña es obligatoria";
    } else if (formData.password.length < 6) {
      newErrors.password = "Mínimo 6 caracteres";
    }
    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    try {
      let result;

      if (isLogin) {
        result = await loginUser({
          email: formData.email,
          password: formData.password,
        });
      } else {
        // ✅ Ahora pasa el name al registro
        result = await registerUser({
          email: formData.email,
          password: formData.password,
          name: formData.name,
        });
      }

      if (!result) {
        setErrors({
          general: isLogin
            ? "Correo o contraseña incorrectos"
            : "Error al crear la cuenta. Intenta de nuevo.",
        });
        return;
      }

      if (!isLogin) {
        setErrors({ success: "Cuenta creada. Revisa tu correo para confirmar." });
        return;
      }

      onClose();
    } catch (error) {
      setErrors({ general: "Error inesperado. Intenta de nuevo." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Login con Google");
      onClose();
    } catch (error) {
      setErrors({ general: "Error con Google" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="rounded-2xl shadow-xl w-full max-w-md relative animate-fade-in"
        style={{
          background: "radial-gradient(circle at center, #8A6A2F, #0A0A0A 90%)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-300 hover:text-white transition"
          aria-label="Cerrar"
        >
          <FontAwesomeIcon icon={faTimes} size="lg" />
        </button>

        <div className="p-6 md:p-8 text-white">
          {/* Tabs */}
          <div className="flex justify-center mb-6" role="tablist">
            <button
              role="tab"
              aria-selected={isLogin}
              className={`px-4 py-2 text-sm font-medium rounded-l-lg transition ${
                isLogin
                  ? "bg-[#E3B24C] text-black"
                  : "bg-black/30 text-gray-200 hover:bg-black/50"
              }`}
              onClick={() => { setIsLogin(true); setErrors({}); }}
            >
              {t.loginTab}
            </button>
            <button
              role="tab"
              aria-selected={!isLogin}
              className={`px-4 py-2 text-sm font-medium rounded-r-lg transition ${
                !isLogin
                  ? "bg-[#E3B24C] text-black"
                  : "bg-black/30 text-gray-200 hover:bg-black/50"
              }`}
              onClick={() => { setIsLogin(false); setErrors({}); }}
            >
              {t.registerTab}
            </button>
          </div>

          {/* Error general */}
          {errors.general && (
            <div className="mb-4 text-sm text-red-400 text-center bg-red-900/30 p-2 rounded-lg">
              {errors.general}
            </div>
          )}

          {/* Mensaje de éxito en registro */}
          {errors.success && (
            <div className="mb-4 text-sm text-emerald-400 text-center bg-emerald-900/30 p-3 rounded-lg">
              {errors.success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nombre (solo registro) */}
            {!isLogin && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-200 mb-1">
                  {t.nameLabel}
                </label>
                <input
                  ref={!isLogin ? firstInputRef : null}
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 bg-black/30 border rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition text-white ${
                    errors.name ? "border-red-500" : "border-gray-600"
                  }`}
                  placeholder={t.namePlaceholder}
                  disabled={isLoading}
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>
            )}

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-1">
                {t.emailLabel}
              </label>
              <input
                ref={isLogin ? firstInputRef : null}
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-2 bg-black/30 border rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition text-white ${
                  errors.email ? "border-red-500" : "border-gray-600"
                }`}
                placeholder={t.emailPlaceholder}
                disabled={isLoading}
              />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-1">
                {t.passwordLabel}
              </label>
              <input
                type="password"
                id="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-2 bg-black/30 border rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition text-white ${
                  errors.password ? "border-red-500" : "border-gray-600"
                }`}
                placeholder={t.passwordPlaceholder}
                disabled={isLoading}
              />
              {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
            </div>

            {/* Confirmar password (solo registro) */}
            {!isLogin && (
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-200 mb-1">
                  {t.confirmLabel}
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 bg-black/30 border rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition text-white ${
                    errors.confirmPassword ? "border-red-500" : "border-gray-600"
                  }`}
                  placeholder={t.passwordPlaceholder}
                  disabled={isLoading}
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-400">{errors.confirmPassword}</p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#8A6A2F] hover:bg-[#C99A3A] text-white font-medium py-2 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? t.processing : isLogin ? t.loginButton : t.registerButton}
            </button>
          </form>

          {/* Divisor */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-600"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#0A0A0A] text-gray-300">{t.orContinue}</span>
            </div>
          </div>

          {/* Google */}
          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-black/30 border border-gray-600 hover:bg-black/50 text-white font-medium py-2 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FontAwesomeIcon icon={faGoogle} className="text-gold" />
            {t.google}
          </button>

          {/* Toggle login/registro */}
          <p className="text-center text-sm text-gray-300 mt-4">
            {isLogin ? t.noAccount : t.haveAccount}
            <button
              onClick={() => { setIsLogin(!isLogin); setErrors({}); }}
              className="text-gold hover:underline ml-1"
              disabled={isLoading}
            >
              {isLogin ? t.registerLink : t.loginLink}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}