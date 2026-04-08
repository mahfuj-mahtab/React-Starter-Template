export function getErrorMessage(error, fallback = "Something went wrong") {
  return (
    error?.response?.data?.message ||
    error?.message ||
    (typeof error === "string" ? error : null) ||
    fallback
  );
}
