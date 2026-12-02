const form = document.querySelector("#publicInquiryForm");
const phoneInput = document.querySelector("#guardianPhone");
const error = document.querySelector("#formError");
const successPanel = document.querySelector("#successPanel");

phoneInput.addEventListener("input", () => {
  const digits = phoneInput.value.replace(/\D/g, "").slice(0, 11);
  phoneInput.value = digits.replace(/(\d{3})(\d{0,4})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join("-"));
});

form.addEventListener("submit", event => {
  event.preventDefault();
  error.textContent = "";

  if (!form.checkValidity()) {
    error.textContent = "필수 항목을 모두 확인해 주세요.";
    form.querySelector(":invalid").focus();
    return;
  }

  const values = new FormData(form);
  const source = new URLSearchParams(window.location.search).get("source") || "공개 상담 신청";
  const memo = values.get("memo").trim();
  const contactTime = values.get("contactTime");
  const inquiry = {
    id: Date.now(),
    student: values.get("studentName").trim(),
    grade: values.get("studentGrade"),
    parent: values.get("guardianName").trim(),
    phone: values.get("guardianPhone").trim(),
    course: values.get("course"),
    source,
    stage: "new",
    due: "일정 미정",
    memo: [memo, `희망 연락 시간: ${contactTime}`].filter(Boolean).join(" · "),
    created: "방금 전",
    applicantType: values.get("applicantType"),
    assignee: "미배정",
  };

  const pending = JSON.parse(localStorage.getItem("leadclass-public-inquiries") || "[]");
  pending.unshift(inquiry);
  localStorage.setItem("leadclass-public-inquiries", JSON.stringify(pending));
  successPanel.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
});
