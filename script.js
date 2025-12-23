document.addEventListener("DOMContentLoaded", function () {
  // Form elements
  const registrationForm = document.getElementById("registrationForm");
  const donorsCount = document.getElementById("donorsCount");
  const requestsCount = document.getElementById("requestsCount");
  const completedCount = document.getElementById("completedCount");
  const pendingCount = document.getElementById("pendingCount");

  // Data arrays
  let donors = JSON.parse(localStorage.getItem("donors")) || [];
  let requests = JSON.parse(localStorage.getItem("requests")) || [];

  updateDashboard();

  // 🩸 Registration Form Submit
  registrationForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const college = document.getElementById("college").value.trim();
    const age = parseInt(document.getElementById("age").value);
    const bloodGroup = document.getElementById("bloodGroup").value;

    if (!name || !email || !college || !age || !bloodGroup) {
      alert("Please fill all fields correctly.");
      return;
    }

    const donor = {
      name,
      email,
      college,
      age,
      bloodGroup,
      approved: false, // default
      completed: false, // default
      timestamp: new Date().toISOString()
    };

    donors.push(donor);
    localStorage.setItem("donors", JSON.stringify(donors));
    registrationForm.reset();
    alert("Registration successful!");
    updateDashboard();
  });

  // 🧠 Dashboard Update Function
  function updateDashboard() {
    donorsCount.textContent = donors.length;
    requestsCount.textContent = requests.length;

    const completed = donors.filter(d => d.completed).length;
    const pending = donors.filter(d => !d.approved).length;

    completedCount.textContent = completed;
    pendingCount.textContent = pending;
  }

  // 🩸 Optional: Simulate Blood Requests (for demo)
  // You can replace this with a real form later
  document.body.addEventListener("keydown", function (e) {
    if (e.key === "r") {
      const request = {
        name: "Patient " + (requests.length + 1),
        bloodGroup: "O+",
        timestamp: new Date().toISOString()
      };
      requests.push(request);
      localStorage.setItem("requests", JSON.stringify(requests));
      updateDashboard();
      console.log("Blood request added");
    }
  });

  // 🧪 Optional: Admin actions (simulate approval/completion)
  document.body.addEventListener("keydown", function (e) {
    if (e.key === "a") {
      // Approve first unapproved donor
      const index = donors.findIndex(d => !d.approved);
      if (index !== -1) {
        donors[index].approved = true;
        localStorage.setItem("donors", JSON.stringify(donors));
        updateDashboard();
        console.log("Donor approved");
      }
    }

    if (e.key === "c") {
      // Mark first approved but not completed donor
      const index = donors.findIndex(d => d.approved && !d.completed);
      if (index !== -1) {
        donors[index].completed = true;
        localStorage.setItem("donors", JSON.stringify(donors));
        updateDashboard();
        console.log("Donation marked completed");
      }
    }
  });
});
