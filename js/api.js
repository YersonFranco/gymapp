import { API_URL } from "./config.js";

async function request(path, options = {}) {
  const { headers = {}, ...fetchOptions } = options;
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: {
        Accept: "application/json",
        ...(fetchOptions.body ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      ...fetchOptions,
    });
  } catch {
    throw new Error("No pudimos conectar con el servidor.");
  }

  if (!response.ok) {
    throw new Error(
      `La solicitud falló (${response.status}${response.statusText ? ` ${response.statusText}` : ""}).`,
    );
  }

  const responseBody = await response.text();
  return responseBody ? JSON.parse(responseBody) : null;
}

export function getMembers() {
  return request("/members");
}

export function createMember(member) {
  return request("/members", {
    method: "POST",
    body: JSON.stringify(member),
  });
}

export function deleteMember(id) {
  return request(`/members/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
