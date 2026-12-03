
const form = document.getElementById("idForm");

const fields = {
  name: document.getElementById("namePreview"),
  roll: document.getElementById("rollPreview"),
  college: document.getElementById("collegePreview"),
  course: document.getElementById("coursePreview"),
  valid: document.getElementById("validPreview")
};

form.addEventListener("submit", function(event) {
  event.preventDefault();

  fields.name.textContent =
    document.getElementById("name").value.trim();

  fields.roll.textContent =
    document.getElementById("roll").value.trim();

  fields.college.textContent =
    document.getElementById("college").value.trim();

  fields.course.textContent =
    document.getElementById("course").value.trim();

  fields.valid.textContent =
    document.getElementById("valid").value.trim();
});

document.getElementById("photoInput")
  .addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      this.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
      document.getElementById("photoPreview").src =
        event.target.result;
    };

    reader.readAsDataURL(file);
  });

document.getElementById("printBtn")
  .addEventListener("click", function() {
    window.print();
  });
