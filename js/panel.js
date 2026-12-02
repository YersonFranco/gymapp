import { createMember, deleteMember, getMembers } from "./api.js";

const membersList = document.querySelector("#members-list");
const memberForm = document.querySelector("#member-form");
const submitButton = document.querySelector("#enroll-button");
const formFeedback = document.querySelector("#member-feedback");

let isSubmitting = false;
const deletingMemberIds = new Set();

function showListMessage(message) {
  const paragraph = document.createElement("p");
  paragraph.className = "py-6 text-center text-[15px] leading-[22px] text-[#585F6C]";
  paragraph.textContent = message;
  membersList.replaceChildren(paragraph);
}

function showFormFeedback(message = "") {
  formFeedback.textContent = message;
}

function createMemberCard(member) {
  const card = document.createElement("article");
  card.className = "mb-3 flex flex-col justify-between gap-4 rounded-[10px] border border-[#E5E7EB] bg-white p-4 sm:flex-row sm:items-center";

  const details = document.createElement("div");
  details.className = "flex flex-col gap-1";

  const name = document.createElement("h3");
  name.className = "font-semibold text-[#151C27]";
  name.textContent = member.name;

  const documentNumber = document.createElement("p");
  documentNumber.className = "text-[13px] text-[#585F6C]";
  documentNumber.textContent = `Documento: ${member.document}`;

  const plan = document.createElement("p");
  plan.className = "text-[13px] text-[#585F6C]";
  plan.textContent = `Plan: ${member.plan}`;

  details.append(name, documentNumber, plan);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.dataset.deleteMember = String(member.id);
  deleteButton.className = "inline-flex min-h-10 items-center justify-center rounded-[10px] border border-[#FECACA] px-4 py-2 text-[13px] font-semibold text-[#B42318] transition-colors hover:bg-[#FEF2F2] disabled:cursor-not-allowed disabled:opacity-50";
  deleteButton.textContent = "Eliminar";

  card.append(details, deleteButton);
  return card;
}

function renderMembers(members) {
  if (members.length === 0) {
    showListMessage("No hay socios registrados");
    return;
  }

  const fragment = document.createDocumentFragment();
  members.forEach((member) => fragment.append(createMemberCard(member)));
  membersList.replaceChildren(fragment);
}

async function loadMembers() {
  showListMessage("Cargando socios…");

  try {
    const members = await getMembers();
    if (!Array.isArray(members)) {
      throw new Error("La respuesta del servidor no tiene un formato válido.");
    }
    renderMembers(members);
  } catch {
    showListMessage("No pudimos conectar con el servidor");
  }
}

memberForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmitting) return;

  isSubmitting = true;
  submitButton.disabled = true;
  memberForm.setAttribute("aria-busy", "true");
  showFormFeedback();

  const formData = new FormData(memberForm);
  const member = {
    name: formData.get("name").trim(),
    document: formData.get("document").trim(),
    birthDate: formData.get("birthDate"),
    plan: formData.get("plan"),
  };

  try {
    await createMember(member);
    memberForm.reset();
    await loadMembers();
  } catch (error) {
    showFormFeedback(error.message);
  } finally {
    isSubmitting = false;
    submitButton.disabled = false;
    memberForm.removeAttribute("aria-busy");
  }
});

membersList.addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-delete-member]");
  if (!deleteButton) return;

  const memberId = deleteButton.dataset.deleteMember;
  if (deletingMemberIds.has(memberId)) return;

  deletingMemberIds.add(memberId);
  deleteButton.disabled = true;
  showFormFeedback();

  try {
    await deleteMember(memberId);
    await loadMembers();
  } catch (error) {
    showFormFeedback(error.message);
    deleteButton.disabled = false;
  } finally {
    deletingMemberIds.delete(memberId);
  }
});

loadMembers();
