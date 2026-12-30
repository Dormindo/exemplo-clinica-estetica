"use strict";

const WHATSAPP_PLACEHOLDER = "5500000000000";

const menuButton = document.querySelector("[data-menu-button]");
const menu = document.querySelector("[data-menu]");
const currentYear = document.querySelector("[data-current-year]");
const form = document.querySelector("#form-agendamento");
const nameInput = document.querySelector("#nome");
const serviceSelect = document.querySelector("#servico");
const dateInput = document.querySelector("#data");
const timeSelect = document.querySelector("#hora");
const noteInput = document.querySelector("#observacao");
const messagePreview = document.querySelector("#mensagem-preview");
const formError = document.querySelector("#form-error");

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

function closeMenu() {
  if (!menuButton || !menu) return;
  menu.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
}

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuButton.focus();
    }
  });
}

function formatDate(value) {
  if (!value) return "";

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

function getFormValues() {
  return {
    name: nameInput ? nameInput.value.trim() : "",
    service: serviceSelect ? serviceSelect.value.trim() : "",
    date: dateInput ? dateInput.value : "",
    time: timeSelect ? timeSelect.value.trim() : "",
    note: noteInput ? noteInput.value.trim() : "",
  };
}

function buildMessage(values) {
  const lines = [
    "Olá! Gostaria de solicitar um agendamento demonstrativo.",
    "",
    `Nome: ${values.name || "[seu nome]"}`,
    `Serviço fictício: ${values.service || "[selecione um serviço]"}`,
    `Data preferida: ${values.date ? formatDate(values.date) : "[selecione uma data]"}`,
    `Horário preferido: ${values.time || "[selecione um horário]"}`,
  ];

  if (values.note) {
    lines.push(`Observação: ${values.note}`);
  }

  lines.push("", "Mensagem gerada por um site demonstrativo de portfólio.");
  return lines.join("\n");
}

function updatePreview() {
  if (!messagePreview) return;

  const values = getFormValues();
  const hasAnyValue = Object.values(values).some(Boolean);

  messagePreview.textContent = hasAnyValue
    ? buildMessage(values)
    : "Preencha os campos para visualizar a mensagem.";
}

function setMinimumDate() {
  if (!dateInput) return;

  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
  dateInput.min = localDate.toISOString().slice(0, 10);
}

function validateForm(values) {
  if (!values.name) return "Informe seu nome para montar a mensagem.";
  if (!values.service) return "Selecione um serviço fictício.";
  if (!values.date) return "Selecione uma data preferida.";
  if (!values.time) return "Selecione um horário preferido.";
  return "";
}

if (form) {
  setMinimumDate();
  updatePreview();

  form.addEventListener("input", () => {
    if (formError) {
      formError.hidden = true;
      formError.textContent = "";
    }
    updatePreview();
  });

  form.addEventListener("change", updatePreview);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const values = getFormValues();
    const errorMessage = validateForm(values);

    if (errorMessage) {
      if (formError) {
        formError.textContent = errorMessage;
        formError.hidden = false;
      }

      const firstInvalidField = !values.name
        ? nameInput
        : !values.service
          ? serviceSelect
          : !values.date
            ? dateInput
            : timeSelect;

      if (firstInvalidField) firstInvalidField.focus();
      return;
    }

    const message = buildMessage(values);
    const whatsappUrl = `https://wa.me/${WHATSAPP_PLACEHOLDER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}
