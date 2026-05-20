export async function checkOwnership() {
  const r = Math.random();

  if (r < 0.2) {
    const err = new Error("EGOV timeout");
    err.code = "TIMEOUT";
    throw err;
  }

  if (r < 0.4) {
    const err = new Error("EGOV 500");
    err.code = "500";
    throw err;
  }

  if (r < 0.6) {
    const err = new Error("EGOV auth failed");
    err.code = "401";
    throw err;
  }

  if (r < 0.8) {
    const err = new Error("EGOV connection error");
    err.code = "CONNECTION_ERROR";
    throw err;
  }

  return { success: true };
}