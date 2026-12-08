import{r as x,a as T,b as g,S as u,s as D,m as L,l as E,e as f,c as I}from"./app-BZRipta9.js";/* empty css                   */const w=x(["admin","faculty"]);let S=null;w&&(T("students"),k());function k(){var s,d,e,a,n,o,c,r;m(),(s=document.getElementById("studentSearch"))==null||s.addEventListener("input",m),(d=document.getElementById("filterStudentDept"))==null||d.addEventListener("change",m),(e=document.getElementById("filterStudentSem"))==null||e.addEventListener("change",m),(a=document.getElementById("addStudentBtn"))==null||a.addEventListener("click",()=>b()),(n=document.getElementById("closeStudentModal"))==null||n.addEventListener("click",h),(o=document.getElementById("cancelStudentModal"))==null||o.addEventListener("click",h),(c=document.getElementById("closeProfileBackdrop"))==null||c.addEventListener("click",()=>{document.getElementById("studentProfileBackdrop").classList.remove("open")}),(r=document.getElementById("studentForm"))==null||r.addEventListener("submit",M)}function m(){var o,c,r;const s=(((o=document.getElementById("studentSearch"))==null?void 0:o.value)||"").trim().toLowerCase(),d=((c=document.getElementById("filterStudentDept"))==null?void 0:c.value)||"",e=((r=document.getElementById("filterStudentSem"))==null?void 0:r.value)||"",a=g(u.STUDENTS).filter(t=>{const p=!s||t.id.toLowerCase().includes(s)||t.name.toLowerCase().includes(s)||t.email.toLowerCase().includes(s),v=!d||t.department===d,l=!e||t.semester===e;return p&&v&&l}),n=document.getElementById("studentsTableBody");if(!a.length){n.innerHTML='<tr><td colspan="7" class="empty-state"><i class="fa-solid fa-user-graduate"></i><div>No students found.</div></td></tr>';return}n.innerHTML=a.map(t=>`
    <tr>
      <td>
        <div class="flex items-center gap-3">
          <img src="${t.photo}" alt="${t.name}" style="width:36px; height:36px; border-radius:50%; object-fit:cover;" />
          <div>
            <div class="fw-600">${t.name}</div>
            <div class="text-muted" style="font-size:12px;">DOB: ${t.dob}</div>
          </div>
        </div>
      </td>
      <td><strong>${t.id}</strong></td>
      <td>${t.department}</td>
      <td>Sem ${t.semester} • Sec ${t.section}</td>
      <td>${t.email}<br/><span class="text-muted" style="font-size:12px;">${t.phone}</span></td>
      <td>${t.academicYear}</td>
      <td>
        <div class="flex gap-2">
          <button class="btn-icon" data-view-stu="${t.id}" title="View Profile & History"><i class="fa-solid fa-eye"></i></button>
          <button class="btn-icon" data-edit-stu="${t.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-icon" data-del-stu="${t.id}" title="Delete"><i class="fa-solid fa-trash text-danger"></i></button>
        </div>
      </td>
    </tr>
  `).join(""),n.querySelectorAll("[data-view-stu]").forEach(t=>t.addEventListener("click",()=>A(t.getAttribute("data-view-stu")))),n.querySelectorAll("[data-edit-stu]").forEach(t=>t.addEventListener("click",()=>b(t.getAttribute("data-edit-stu")))),n.querySelectorAll("[data-del-stu]").forEach(t=>t.addEventListener("click",()=>C(t.getAttribute("data-del-stu"))))}function A(s){const d=g(u.STUDENTS).find(n=>n.id===s);if(!d)return;const e=g(u.RESULTS).filter(n=>n.studentId===s),a=e.length?Math.round(e.reduce((n,o)=>n+o.percentage,0)/e.length*10)/10:0;document.getElementById("profileModalTitle").textContent=`Academic Profile – ${d.name}`,document.getElementById("studentProfileBody").innerHTML=`
    <div style="display:flex; gap:18px; align-items:center; flex-wrap:wrap; padding-bottom:16px; border-bottom:1px solid var(--border);">
      <img src="${d.photo}" alt="${d.name}" style="width:72px; height:84px; border-radius:8px; object-fit:cover; border:1px solid var(--border);" />
      <div>
        <h3 style="margin-bottom:4px;">${d.name}</h3>
        <div class="text-muted">${d.id} • ${d.department} • Semester ${d.semester} (Sec ${d.section})</div>
        <div class="text-muted" style="font-size:12.5px; margin-top:4px;">${d.email} • ${d.phone}</div>
      </div>
      <div style="margin-left:auto; text-align:right;">
        <div class="text-muted" style="font-size:12px;">Overall Average</div>
        <div style="font-size:24px; font-weight:800; color:var(--primary);">${a}%</div>
      </div>
    </div>

    <h4 class="mt-4 mb-3">Examination History &amp; Performance</h4>
    ${e.length?`<div class="table-wrapper">
            <table class="data-table">
              <thead><tr><th>Exam</th><th>Subject</th><th>Marks</th><th>Grade</th><th>Status</th></tr></thead>
              <tbody>
                ${e.map(n=>`<tr>
                    <td>${n.examName}</td>
                    <td>${n.subjectCode} - ${n.subjectName}</td>
                    <td>${n.marksObtained}/${n.totalMarks} (${n.percentage}%)</td>
                    <td><strong>${n.grade}</strong></td>
                    <td><span class="badge ${D(n.status)}">${n.status}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:'<div class="empty-state">No examination records found for this student yet.</div>'}
  `,document.getElementById("studentProfileBackdrop").classList.add("open")}function b(s=null){S=s,document.getElementById("studentFormError").textContent="";const d=g(u.STUDENTS);if(s){const e=d.find(a=>a.id===s);if(!e)return;document.getElementById("studentModalTitle").textContent=`Edit Student (${e.id})`,document.getElementById("stuId").value=e.id,document.getElementById("stuId").readOnly=!0,document.getElementById("stuName").value=e.name,document.getElementById("stuEmail").value=e.email,document.getElementById("stuPhone").value=e.phone,document.getElementById("stuDept").value=e.department,document.getElementById("stuSem").value=e.semester,document.getElementById("stuSection").value=e.section,document.getElementById("stuDob").value=e.dob,document.getElementById("stuYear").value=e.academicYear}else document.getElementById("studentModalTitle").textContent="Add New Student",document.getElementById("studentForm").reset(),document.getElementById("stuId").readOnly=!1;document.getElementById("studentModalBackdrop").classList.add("open")}function h(){document.getElementById("studentModalBackdrop").classList.remove("open")}function M(s){s.preventDefault();const d=document.getElementById("stuId").value.trim().toUpperCase(),e=document.getElementById("stuName").value.trim(),a=document.getElementById("stuEmail").value.trim(),n=document.getElementById("stuPhone").value.trim(),o=document.getElementById("stuDept").value,c=document.getElementById("stuSem").value,r=document.getElementById("stuSection").value,t=document.getElementById("stuDob").value,p=document.getElementById("stuYear").value.trim(),v=e.split(" ").map(i=>i[0]).join("").slice(0,2).toUpperCase(),l=g(u.STUDENTS),y=l.find(i=>i.id===d),B={id:d,name:e,email:a,phone:n,department:o,semester:c,section:r,dob:t,academicYear:p,photo:(y==null?void 0:y.photo)||L(v,"#DC2626")};if(S){const i=l.findIndex($=>$.id===S);i>-1&&(l[i]=B),E(`Updated student profile ${d} (${e})`,"info"),f("Student updated successfully","success")}else{if(l.some(i=>i.id===d)){document.getElementById("studentFormError").textContent="Student ID already exists.";return}l.unshift(B),E(`Added new student ${d} (${e})`,"success"),f("Student added successfully","success")}I(u.STUDENTS,l),h(),m()}function C(s){if(!confirm(`Delete student ${s}?`))return;const d=g(u.STUDENTS).filter(e=>e.id!==s);I(u.STUDENTS,d),E(`Deleted student ${s}`,"danger"),f("Student deleted","warning"),m()}
