// ── Data ──────────────────────────────────────────────
    var dashboardData = {
      audits: 24,
      findings: 8,
      compliance: "92%",
      risks: 3
    };
 
    var auditRows = [
      { project: "IT General Controls Review", dept: "Finance",         status: "Completed",   statusClass: "completed", risk: "Low"    },
      { project: "Access Management Audit",    dept: "Human Resources", status: "In Progress", statusClass: "progress",  risk: "Medium" },
      { project: "Cybersecurity Assessment",   dept: "Infrastructure",  status: "High Risk",   statusClass: "high",      risk: "High"   },
      { project: "Vendor Due Diligence",       dept: "Procurement",     status: "Completed",   statusClass: "completed", risk: "Low"    },
      { project: "Data Privacy Compliance",    dept: "Legal",           status: "In Progress", statusClass: "progress",  risk: "Medium" }
    ];
    
   const dateElement = document.getElementById(currentDate);
   const today= new Date();
   
   const options ={weekdays: 'long', year : 'numeric', month : 'long', day :'numeric'};
   dateElement.textContent = today.toLocaleDateString('en-US,options')
    // ── Populate KPI cards ────────────────────────────────
    function updateDashboard() {
      document.getElementById("audits").innerText     = dashboardData.audits;
      document.getElementById("findings").innerText   = dashboardData.findings;
      document.getElementById("compliance").innerText = dashboardData.compliance;
      document.getElementById("risks").innerText      = dashboardData.risks;
    }
 
    // ── Render audit table from data array ────────────────
    function renderTable() {
      var tbody = document.getElementById("auditTable");
      tbody.innerHTML = "";
      auditRows.forEach(function(row) {
        var tr = document.createElement("tr");
        tr.innerHTML =
          "<td>" + row.project + "</td>" +
          "<td>" + row.dept + "</td>" +
          "<td><span class='status " + row.statusClass + "'>" + row.status + "</span></td>" +
          "<td>" + row.risk + "</td>";
        tbody.appendChild(tr);
      });
    }
 
    // ── Active nav item ───────────────────────────────────
    function setActive(el) {
      document.querySelectorAll("#navList li").forEach(function(li) {
        li.classList.remove("active");
      });
      el.classList.add("active");
    }
 
    // ── Live date in topbar ───────────────────────────────
    function setDate() {
      var now = new Date();
      document.getElementById("currentDate").innerText =
        now.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
    }
 
    // ── Init ──────────────────────────────────────────────
    updateDashboard();
    renderTable();
    setDate();
 
    console.log("ComplianceTech Dashboard Loaded Successfully");
