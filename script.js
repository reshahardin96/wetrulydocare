const supportResources = {
  anxiety: [
    "Explore stress-management and coping strategies.",
    "Consider speaking with a mental health professional."
  ],
  grief: [
    "Explore grief support groups.",
    "Consider counseling for help processing loss."
  ],
  relationships: [
    "Explore family and relationship counseling.",
    "Learn healthy communication strategies."
  ],
  parenting: [
    "Explore parenting support groups.",
    "Consider family support services."
  ]
};

const supportType = document.getElementById("support-type");
const supportResults = document.getElementById("support-results");

supportType.addEventListener("change", function () {
  const selectedSupport = supportType.value;

  if (selectedSupport === "") {
    supportResults.innerHTML =
      "<p>Please choose a support category to see suggestions.</p>";
    return;
  }

  const suggestions = supportResources[selectedSupport];
  if (!suggestions) {
    supportResults.innerHTML =
      "<p>Please choose a valid support category to see suggestions.</p>";
    return;
  }

  supportResults.innerHTML = `
    <h3>Suggested Resources</h3>
    <ul>
      ${suggestions.map(item => `<li>${item}</li>`).join("")}
    </ul>
  `;
});
const saveButton = document.getElementById("save-support");
const confirmation = document.getElementById("support-confirm");
const categoryFeedback = document.getElementById("category-feedback");
const confirmationFeedback = document.getElementById("confirmation-feedback");

saveButton.addEventListener("click", function () {
  const selectedSupport = supportType.value;

  categoryFeedback.textContent = "";
  confirmationFeedback.textContent = "";

  let hasError = false;

  if (selectedSupport === "") {
    categoryFeedback.textContent = "Please select a support category.";
    hasError = true;
  }

  if (!confirmation.checked) {
    confirmationFeedback.textContent = "Please check the confirmation box.";
    hasError = true;
  }

  if (hasError) {
    return;
  }

  localStorage.setItem("savedSupportPreference", selectedSupport);

  categoryFeedback.textContent = "Your support preference has been saved!";
});

const savedPreference = localStorage.getItem("savedSupportPreference");

if (savedPreference && supportResources[savedPreference]) {
  supportType.value = savedPreference;
  supportType.dispatchEvent(new Event("change"));
}