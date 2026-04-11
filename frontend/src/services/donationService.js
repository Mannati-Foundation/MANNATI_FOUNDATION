const API = process.env.REACT_APP_API_URL;

export const createOrder = async (form) => {
  const res = await fetch(`${API}/api/donations/create-order`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  return res.json();
};

export const verifyPayment = async (data) => {
  const res = await fetch(`${API}/api/donations/verify-payment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};