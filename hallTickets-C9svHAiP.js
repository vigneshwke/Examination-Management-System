import{r as b,a as T,b as s,S as c,e as g,I as m,l as v}from"./app-BZRipta9.js";/* empty css                   *//* empty css             */import{E as p}from"./jspdf.es.min-fVzC3BMh.js";const u=b(["admin","faculty","student"]);let r=null;u&&(T("hall-tickets"),S());function S(){const o=s(c.EXAMS),n=s(c.STUDENTS),d=document.getElementById("htExamSelect");d.innerHTML=o.map(e=>`<option value="${e.id}">${e.subjectCode} - ${e.subjectName} (${e.date})</option>`).join("");const a=document.getElementById("htStudentList");a.innerHTML=n.map(e=>`<option value="${e.id} - ${e.name}"></option>`).join("");const t=document.getElementById("htStudentSearch");if(u.role==="student"){const e=n.find(l=>l.id===(u.regNo||"23CS101"))||n[0];e&&(t.value=`${e.id} - ${e.name}`,t.readOnly=!0),document.getElementById("bulkGenerateBtn").style.display="none"}else n[0]&&(t.value=`${n[0].id} - ${n[0].name}`);document.getElementById("generateHtBtn").addEventListener("click",h),document.getElementById("printHallTicketBtn").addEventListener("click",()=>window.print()),document.getElementById("downloadHallTicketPdfBtn").addEventListener("click",E),document.getElementById("bulkGenerateBtn").addEventListener("click",y),h()}function f(o){const n=o.trim().toLowerCase(),d=s(c.STUDENTS);return d.find(a=>`${a.id} - ${a.name}`.toLowerCase()===n)||d.find(a=>a.id.toLowerCase().includes(n)||a.name.toLowerCase().includes(n))}function h(){const o=document.getElementById("htExamSelect").value,n=document.getElementById("htStudentSearch").value,d=s(c.EXAMS),a=d.find(i=>i.id===o)||d[0],t=f(n);if(!a||!t){g("Please select a valid examination and student.","warning");return}const e=d.filter(i=>i.department===t.department||i.id===a.id);r={htNumber:`HT-${a.id.slice(-3)}-${t.id}`,student:t,exam:a,schedule:e},x(r)}function x({htNumber:o,student:n,exam:d,schedule:a}){document.getElementById("hallTicketPreviewArea").innerHTML=`
    <div class="official-document" id="hallTicketDoc">
      <div class="doc-header">
        <div class="doc-header-left">
          <img src="../assets/images/logo.svg" alt="Institution Logo" />
          <div>
            <h2 style="font-size:19px; color:#1A1A2E;">${m.name}</h2>
            <div style="font-size:12px; color:#475569;">${m.address}</div>
            <div style="font-size:12.5px; font-weight:700; color:#DC2626; margin-top:2px;">${d.name}</div>
          </div>
        </div>
        <div class="doc-title-badge">ADMIT CARD / HALL TICKET</div>
      </div>

      <div class="doc-student-grid">
        <table class="doc-meta-table">
          <tr><td class="label">Hall Ticket No</td><td><strong>${o}</strong></td></tr>
          <tr><td class="label">Student Name</td><td><strong>${n.name}</strong></td></tr>
          <tr><td class="label">Register Number</td><td><strong>${n.id}</strong></td></tr>
          <tr><td class="label">Department</td><td>${n.department}</td></tr>
          <tr><td class="label">Semester / Section</td><td>Semester ${n.semester} (Section ${n.section})</td></tr>
          <tr><td class="label">Academic Year</td><td>${n.academicYear}</td></tr>
        </table>
        <div class="doc-photo-box">
          <img src="${n.photo}" alt="${n.name}" />
        </div>
      </div>

      <h4 style="margin-bottom:6px; color:#1A1A2E;">Examination Timetable</h4>
      <table class="doc-table">
        <thead>
          <tr>
            <th>Subject Code</th>
            <th>Subject Name</th>
            <th>Exam Date</th>
            <th>Timings</th>
            <th>Examination Hall</th>
          </tr>
        </thead>
        <tbody>
          ${a.map(t=>`
            <tr>
              <td><strong>${t.subjectCode}</strong></td>
              <td>${t.subjectName}</td>
              <td>${t.date}</td>
              <td>${t.startTime} – ${t.endTime}</td>
              <td>${t.hall}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <div class="doc-instructions">
        <strong>Important Instructions to Candidates:</strong>
        <ul style="margin:6px 0 0 18px; line-height:1.5;">
          <li>Candidates must carry this Hall Ticket and valid College ID card to the examination hall.</li>
          <li>Report to the allotted examination hall at least 15 minutes before the scheduled start time.</li>
          <li>Electronic gadgets, smartwatches, and programmable calculators are strictly prohibited.</li>
        </ul>
      </div>

      <div class="doc-signatures">
        <div class="doc-sig-line">Signature of Candidate</div>
        <div class="doc-sig-line">Controller of Examinations</div>
      </div>
    </div>
  `}function E(){if(!r)return;const{htNumber:o,student:n,exam:d,schedule:a}=r,t=new p({orientation:"portrait",unit:"mm",format:"a4"});t.setFillColor(26,26,46),t.rect(0,0,210,28,"F"),t.setTextColor(255,255,255),t.setFontSize(16),t.text(m.name,14,13),t.setFontSize(10),t.text(`EXAMINATION HALL TICKET • ${d.name}`,14,21),t.setTextColor(15,23,42),t.setFontSize(11);let e=40;[["Hall Ticket No:",o],["Student Name:",n.name],["Register Number:",n.id],["Department:",n.department],["Semester / Sec:",`Semester ${n.semester} / Section ${n.section}`],["Primary Exam:",`${d.subjectCode} - ${d.subjectName}`]].forEach(([i,$])=>{t.setFont(void 0,"bold"),t.text(i,14,e),t.setFont(void 0,"normal"),t.text(String($),58,e),e+=7}),e+=6,t.setFillColor(220,38,38),t.rect(14,e,182,8,"F"),t.setTextColor(255,255,255),t.setFontSize(9.5),t.text("Code",16,e+5.5),t.text("Subject",38,e+5.5),t.text("Date",105,e+5.5),t.text("Time",132,e+5.5),t.text("Hall",162,e+5.5),e+=13,t.setTextColor(15,23,42),a.forEach(i=>{t.text(i.subjectCode,16,e),t.text(i.subjectName.slice(0,32),38,e),t.text(i.date,105,e),t.text(`${i.startTime}-${i.endTime}`,132,e),t.text(i.hall.slice(0,20),162,e),e+=7}),e+=14,t.setFontSize(9),t.text("Instructions: Carry College ID card. Report 15 mins before exam. No electronic gadgets allowed.",14,e),t.save(`HallTicket_${n.id}.pdf`),g(`Downloaded HallTicket_${n.id}.pdf`,"success")}function y(){const o=document.getElementById("htExamSelect").value,n=s(c.EXAMS).find(e=>e.id===o),d=s(c.STUDENTS);if(!n)return;const a=document.getElementById("bulkHallTicketCard"),t=document.getElementById("bulkHallTicketBody");a.style.display="block",t.innerHTML=d.map(e=>`
      <tr>
        <td><strong>${`HT-${n.id.slice(-3)}-${e.id}`}</strong></td>
        <td>${e.id}</td>
        <td>${e.name}</td>
        <td>${e.department}</td>
        <td>${n.subjectCode} - ${n.subjectName}</td>
        <td><button class="btn btn-sm btn-secondary" data-preview-ht="${e.id}">Preview</button></td>
      </tr>
    `).join(""),t.querySelectorAll("[data-preview-ht]").forEach(e=>{e.addEventListener("click",()=>{const l=d.find(i=>i.id===e.getAttribute("data-preview-ht"));l&&(document.getElementById("htStudentSearch").value=`${l.id} - ${l.name}`,h(),window.scrollTo({top:0,behavior:"smooth"}))})}),v(`Bulk generated ${d.length} hall tickets for ${n.subjectCode}`,"info"),g(`Generated ${d.length} hall tickets for ${n.subjectCode}`,"success")}
