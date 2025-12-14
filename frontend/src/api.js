// src/api.js

export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("access");

  const config = {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (token) {
    config.headers["Authorization"] = "Bearer " + token;
  }

  if (options.body) {
    config.body = JSON.stringify(options.body);
  }

  const response = await fetch(path, config);

  if (!response.ok) {
    let msg = "Request failed";
    try {
      const data = await response.json();
      if (data.detail) msg = data.detail;
    } catch (e) {}
    throw new Error(msg);
  }

  if (response.status === 204) {
    return null;
  }
  return response.json();
}
