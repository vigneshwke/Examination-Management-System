import{r as $,a as b,b as m,S as u,I as x,s as E,e as h}from"./app-BZRipta9.js";/* empty css                   *//* empty css             */import{E as k}from"./jspdf.es.min-fVzC3BMh.js";const p=$(["admin","faculty","student"]);let g=null;p&&(b("marksheet"),M());function M(){const n=m(u.STUDENTS),i=m(u.EXAMS);document.getElementById("msStudentList").innerHTML=n.map(s=>`<option value="${s.id}">${s.id} - ${s.name}</option>`).join(""),document.getElementById("msExamSelect").innerHTML+=i.map(s=>`<option value="${s.id}">${s.name} (${s.subjectCode})</option>`).join("");const d=document.getElementById("msRegSearch");p.role==="student"?(d.value=p.regNo||"23CS101",d.readOnly=!0):d.value="23CS101",document.getElementById("viewMarksheetBtn").addEventListener("click",f),document.getElementById("printMarksheetBtn").addEventListener("click",()=>window.print()),document.getElementById("downloadMarksheetPdfBtn").addEventListener("click",T),f()}function f(){var S;const n=(document.getElementById("msRegSearch").value||"").trim().toUpperCase(),i=document.getElementById("msExamSelect").value,d=m(u.STUDENTS).find(e=>e.id.toUpperCase()===n);if(!d){document.getElementById("marksheetPreviewArea").innerHTML='<div class="card empty-state"><i class="fa-solid fa-user-xmark"></i><div>No student found with Register Number: '+n+"</div></div>",g=null;return}let s=m(u.RESULTS).filter(e=>e.studentId===d.id&&e.published);if(i&&(s=s.filter(e=>e.examId===i)),!s.length){document.getElementById("marksheetPreviewArea").innerHTML='<div class="card empty-state"><i class="fa-solid fa-file-circle-xmark"></i><div>No published results found for '+d.name+".</div></div>",g=null;return}const r=s.reduce((e,v)=>e+v.totalMarks,0),l=s.reduce((e,v)=>e+v.marksObtained,0),c=r>0?Math.round(l/r*1e3)/10:0,t=s.some(e=>e.status==="Failed"),a=t?"FAIL":c>=75?"PASS WITH DISTINCTION":"PASS",o=i?((S=m(u.EXAMS).find(e=>e.id===i))==null?void 0:S.name)||"Academic Examination":"Consolidated Statement of Marks";g={student:d,results:s,totalMax:r,totalObt:l,overallPct:c,finalResult:a,examTitle:o},document.getElementById("marksheetPreviewArea").innerHTML=`
    <div class="official-document">
      <div class="doc-header">
        <div class="doc-header-left">
          <img src="../assets/images/logo.svg" alt="Institution Logo" />
          <div>
            <h2 style="font-size:19px; color:#1A1A2E;">${x.name}</h2>
            <div style="font-size:12px; color:#475569;">${x.address}</div>
            <div style="font-size:12.5px; font-weight:700; color:#DC2626; margin-top:2px;">${o}</div>
          </div>
        </div>
        <div class="doc-title-badge">STATEMENT OF MARKS</div>
      </div>

      <table class="doc-meta-table" style="margin-bottom:18px;">
        <tr>
          <td class="label">Student Name</td><td><strong>${d.name}</strong></td>
          <td class="label">Register Number</td><td><strong>${d.id}</strong></td>
        </tr>
        <tr>
          <td class="label">Department</td><td>${d.department}</td>
          <td class="label">Semester</td><td>Semester ${d.semester} (Sec ${d.section})</td>
        </tr>
      </table>

      <table class="doc-table">
        <thead>
          <tr>
            <th>Subject Code</th>
            <th>Subject Name</th>
            <th>Internal</th>
            <th>External</th>
            <th>Total Marks</th>
            <th>Grade</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${s.map(e=>`
            <tr>
              <td><strong>${e.subjectCode}</strong></td>
              <td>${e.subjectName}</td>
              <td>${e.internalMarks}</td>
              <td>${e.externalMarks}</td>
              <td><strong>${e.marksObtained}</strong> / ${e.totalMarks}</td>
              <td><strong>${e.grade}</strong></td>
              <td><span class="badge ${E(e.status)}">${e.status}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; padding:14px 16px; background:#F8FAFC; border:1px solid #CBD5E1; border-radius:6px; flex-wrap:wrap; gap:12px;">
        <div><strong>Aggregate Marks:</strong> ${l} / ${r}</div>
        <div><strong>Overall Percentage:</strong> ${c}%</div>
        <div><strong>Final Result:</strong> <span class="badge ${t?"badge-danger":"badge-success"}">${a}</span></div>
      </div>

      <div class="doc-signatures">
        <div class="doc-sig-line">Verified By (Faculty Advisor)</div>
        <div class="doc-sig-line">Controller of Examinations</div>
      </div>
    </div>
  `}function T(){if(!g){h("No marksheet loaded to download","warning");return}const{student:n,results:i,totalMax:d,totalObt:s,overallPct:r,finalResult:l,examTitle:c}=g,t=new k({orientation:"portrait",unit:"mm",format:"a4"});t.setFillColor(26,26,46),t.rect(0,0,210,28,"F"),t.setTextColor(255,255,255),t.setFontSize(16),t.text(x.name,14,13),t.setFontSize(10),t.text(`STATEMENT OF MARKS • ${c}`,14,21),t.setTextColor(15,23,42),t.setFontSize(11),t.text(`Student Name: ${n.name}`,14,40),t.text(`Register No: ${n.id}`,130,40),t.text(`Department: ${n.department}`,14,47),t.text(`Semester: ${n.semester}`,130,47);let a=58;t.setFillColor(220,38,38),t.rect(14,a,182,8,"F"),t.setTextColor(255,255,255),t.setFontSize(9.5),t.text("Code",16,a+5.5),t.text("Subject Name",36,a+5.5),t.text("Int",112,a+5.5),t.text("Ext",128,a+5.5),t.text("Total",144,a+5.5),t.text("Grade",164,a+5.5),t.text("Status",180,a+5.5),a+=13,t.setTextColor(15,23,42),i.forEach(o=>{t.text(o.subjectCode,16,a),t.text(o.subjectName.slice(0,34),36,a),t.text(String(o.internalMarks),112,a),t.text(String(o.externalMarks),128,a),t.text(`${o.marksObtained}/${o.totalMarks}`,144,a),t.text(o.grade,164,a),t.text(o.status,180,a),a+=7}),a+=10,t.setFont(void 0,"bold"),t.text(`Aggregate: ${s} / ${d}   |   Overall Percentage: ${r}%   |   Final Result: ${l}`,14,a),t.save(`Marksheet_${n.id}.pdf`),h(`Downloaded Marksheet_${n.id}.pdf`,"success")}
