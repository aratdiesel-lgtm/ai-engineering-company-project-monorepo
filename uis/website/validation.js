document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("application-form");

  if (!form) {
    return;
  }

  const birthDate = document.getElementById("birth-date");
  const today = new Date();
  const todayIso = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  birthDate.max = todayIso;

  const fields = {
    "full-name": validateFullName,
    email: validateEmail,
    phone: validatePhone,
    "birth-date": validateBirthDate,
    "clinic-region": validateRequired,
    "service-type": validateRequired,
    "appointment-mode": validateAppointmentMode,
    "preferred-language": validatePreferredLanguage,
    "patient-count": validatePatientCount,
    "privacy-consent": validatePrivacyConsent
  };

  function getField(fieldId) {
    return document.getElementById(fieldId);
  }

  function setState(field, message) {
    const errorId = field.id === "appointment-mode" ? "appointment-mode-error" : `${field.id}-error`;
    const error = document.getElementById(errorId);

    if (field.name === "appointment-mode") {
      const radios = document.querySelectorAll('input[name="appointment-mode"]');
      radios.forEach((radio) => {
        radio.setAttribute("aria-invalid", message ? "true" : "false");
        radio.closest("label").parentElement.classList.remove("border-red-600", "border-green-600", "border-slate-300");
        radio.closest("label").parentElement.classList.add(message ? "border-red-600" : "border-green-600");
      });
    } else if (field.type !== "checkbox") {
      field.setAttribute("aria-invalid", message ? "true" : "false");
      field.classList.remove("border-red-600", "border-green-600", "border-slate-300");
      field.classList.add(message ? "border-red-600" : "border-green-600");
    } else {
      field.setAttribute("aria-invalid", message ? "true" : "false");
    }

    if (error) {
      error.textContent = message;
      error.classList.toggle("hidden", !message);
    }

    return !message;
  }

  function clearError(field) {
    setState(field, "");
  }

  function validateFullName(field) {
    const value = field.value.trim();

    if (!value) {
      return setState(field, "Ingresa tu nombre completo.");
    }

    if (value.length < 3) {
      return setState(field, "El nombre completo debe tener al menos 3 caracteres.");
    }

    if (value.split(/\s+/).length < 2) {
      return setState(field, "Ingresa al menos dos palabras para el nombre completo.");
    }

    return setState(field, "");
  }

  function validateEmail(field) {
    const value = field.value.trim();

    if (!value) {
      return setState(field, "Ingresa tu correo electrónico.");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(value)) {
      return setState(field, "Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com.");
    }

    return setState(field, "");
  }

  function validatePhone(field) {
    const value = field.value.trim();

    if (!value) {
      return setState(field, "Ingresa un teléfono de contacto.");
    }

    if (!/^\+?[\d\s().-]+$/.test(value)) {
      return setState(field, "El teléfono solo puede contener números, espacios, el signo +, paréntesis o guiones.");
    }

    const digitCount = value.replace(/\D/g, "").length;
    if (digitCount < 7 || digitCount > 15) {
      return setState(field, "El teléfono debe contener entre 7 y 15 dígitos.");
    }

    return setState(field, "");
  }

  function parseIsoDate(value) {
    const parts = value.split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) {
      return null;
    }

    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    if (
      date.getFullYear() !== parts[0] ||
      date.getMonth() !== parts[1] - 1 ||
      date.getDate() !== parts[2]
    ) {
      return null;
    }

    return date;
  }

  function validateBirthDate(field) {
    const value = field.value;

    if (!value) {
      return setState(field, "Ingresa tu fecha de nacimiento.");
    }

    const date = parseIsoDate(value);
    if (!date) {
      return setState(field, "Ingresa una fecha de nacimiento válida.");
    }

    const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (date > todayDate) {
      return setState(field, "La fecha de nacimiento no puede ser futura.");
    }

    if (date.getFullYear() < 1900) {
      return setState(field, "La fecha de nacimiento debe ser posterior al 1 de enero de 1900.");
    }

    return setState(field, "");
  }

  function validateRequired(field) {
    if (!field.value) {
      const emptyMessages = {
        "clinic-region": "Selecciona una región o sede clínica.",
        "service-type": "Selecciona el servicio ambulatorio requerido.",
      };
      return setState(field, emptyMessages[field.id] || "Completa este campo.");
    }

    return setState(field, "");
  }

  function validateAppointmentMode(field) {
    const selected = document.querySelector('input[name="appointment-mode"]:checked');

    if (!selected) {
      return setState(field, "Selecciona una preferencia de horario.");
    }

    return setState(field, "");
  }

  function validatePreferredLanguage(field) {
    const value = field.value;

    if (!value) {
      return setState(field, "Selecciona el idioma preferido de atención.");
    }

    if (value.startsWith("Español")) {
      const region = getField("clinic-region").value;
      if (region && !region.includes("EE. UU.")) {
        return setState(field, "El español está disponible únicamente en clínicas de EE. UU.; selecciona una sede estadounidense o elige Inglés.");
      }
    }

    return setState(field, "");
  }

  function validatePatientCount(field) {
    const value = field.value.trim();

    if (!value) {
      return setState(field, "Ingresa el número de personas a registrar.");
    }

    const count = Number(value);
    if (!Number.isInteger(count)) {
      return setState(field, "El número de personas debe ser un número entero.");
    }

    if (count < 1 || count > 10) {
      return setState(field, "El número de personas debe estar entre 1 y 10.");
    }

    return setState(field, "");
  }

  function validatePrivacyConsent(field) {
    if (!field.checked) {
      return setState(field, "Debes aceptar el aviso de privacidad y confirmar que no enviarás información clínica sensible.");
    }

    return setState(field, "");
  }

  function validateField(field) {
    if (field.name === "appointment-mode") {
      const validator = fields["appointment-mode"];
      return validator(field);
    }

    const validator = fields[field.id];
    return validator ? validator(field) : true;
  }

  const textAndSelectFields = [
    getField("full-name"),
    getField("email"),
    getField("phone"),
    birthDate,
    getField("clinic-region"),
    getField("service-type"),
    getField("preferred-language"),
    getField("patient-count")
  ];

  textAndSelectFields.forEach((field) => {
    field.addEventListener("input", () => {
      validateField(field);
      if (field.id === "clinic-region") {
        validateField(getField("preferred-language"));
      }
    });

    field.addEventListener("change", () => {
      validateField(field);
      if (field.id === "clinic-region") {
        validateField(getField("preferred-language"));
      }
    });

    field.addEventListener("blur", () => validateField(field));
  });

  const appointmentRadios = document.querySelectorAll('input[name="appointment-mode"]');
  appointmentRadios.forEach((radio) => {
    radio.addEventListener("input", () => validateAppointmentMode(radio));
    radio.addEventListener("change", () => validateAppointmentMode(radio));
    radio.addEventListener("blur", () => validateAppointmentMode(radio));
  });

  const privacyConsent = getField("privacy-consent");
  privacyConsent.addEventListener("input", () => validatePrivacyConsent(privacyConsent));
  privacyConsent.addEventListener("change", () => validatePrivacyConsent(privacyConsent));
  privacyConsent.addEventListener("blur", () => validatePrivacyConsent(privacyConsent));

  function validateAll() {
    const inputs = textAndSelectFields.concat([document.querySelector('input[name="appointment-mode"]'), privacyConsent]);
    let firstInvalid = null;

    inputs.forEach((field) => {
      if (!field) {
        return;
      }

      let valid;
      if (field.name === "appointment-mode") {
        valid = validateAppointmentMode(field);
      } else {
        valid = validateField(field);
      }

      if (!valid && !firstInvalid) {
        firstInvalid = field.name === "appointment-mode"
          ? document.getElementById("mode-same-day")
          : field;
      }
    });

    return firstInvalid;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const firstInvalid = validateAll();
    const status = document.getElementById("form-status");

    status.classList.remove("hidden", "border-red-300", "bg-red-50", "text-red-800", "border-green-300", "bg-green-50", "text-green-800");

    if (firstInvalid) {
      status.classList.add("border-red-300", "bg-red-50", "text-red-800");
      status.textContent = "Revisa los campos indicados antes de enviar la solicitud.";
      firstInvalid.focus();
      return;
    }

    const selectedMode = document.querySelector('input[name="appointment-mode"]:checked');
    const summary = [
      `Nombre: ${getField("full-name").value.trim()}`,
      `Correo: ${getField("email").value.trim()}`,
      `Sede: ${getField("clinic-region").value}`,
      `Servicio: ${getField("service-type").value}`,
      `Horario: ${selectedMode.value}`,
      `Idioma: ${getField("preferred-language").value}`,
      `Personas: ${getField("patient-count").value}`
    ].join(" · ");

    status.classList.add("border-green-300", "bg-green-50", "text-green-800");
    status.textContent = `Solicitud enviada correctamente (simulación). Resumen administrativo: ${summary}.`;
  });

  form.addEventListener("reset", () => {
    window.setTimeout(() => {
      const controlledFields = textAndSelectFields.concat([privacyConsent]);

      controlledFields.forEach((field) => {
        clearError(field);
        field.classList.remove("border-red-600", "border-green-600", "border-slate-300");
        field.classList.add("border-slate-300");
        field.setAttribute("aria-invalid", "false");
      });

      appointmentRadios.forEach((radio) => {
        radio.setAttribute("aria-invalid", "false");
        radio.closest("label").parentElement.classList.remove("border-red-600", "border-green-600");
        radio.closest("label").parentElement.classList.add("border-slate-300");
      });

      const modeError = document.getElementById("appointment-mode-error");
      modeError.textContent = "";
      modeError.classList.add("hidden");

      const status = document.getElementById("form-status");
      status.textContent = "";
      status.className = "hidden rounded-md border px-4 py-3 text-sm font-medium";

      getField("full-name").focus();
    }, 0);
  });
});
