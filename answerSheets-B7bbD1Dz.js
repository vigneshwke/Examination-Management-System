import{r as k,a as $,b as i,S as r,s as y,c as g,d as I,l as h,e as j}from"./app-BZRipta9.js";/* empty css                   */const w=k(["admin","faculty"]);let f=null;w&&($("answer-sheets"),A());function A(){const o=i(r.SUBJECTS),a=i(r.EXAMS);document.getElementById("asFilterSubject").innerHTML+=o.map(n=>`<option value="${n.code}">${n.code} - ${n.name}</option>`).join(""),document.getElementById("asFilterExam").innerHTML+=a.map(n=>`<option value="${n.id}">${n.name} (${n.subjectCode})</option>`).join(""),["asSearch","asFilterSubject","asFilterExam"].forEach(n=>{var e,s;(e=document.getElementById(n))==null||e.addEventListener("input",v),(s=document.getElementById(n))==null||s.addEventListener("change",v)}),document.getElementById("closeEvalModal").addEventListener("click",b),document.getElementById("cancelEvalModal").addEventListener("click",b),document.getElementById("evalForm").addEventListener("submit",N),v()}function v(){const o=(document.getElementById("asSearch").value||"").trim().toLowerCase(),a=document.getElementById("asFilterSubject").value,n=document.getElementById("asFilterExam").value,e=i(r.ANSWER_SHEETS).filter(t=>{const d=!o||t.studentName.toLowerCase().includes(o)||t.studentId.toLowerCase().includes(o)||t.id.toLowerCase().includes(o),c=!a||t.subjectCode===a,l=!n||t.examId===n;return d&&c&&l}),s=document.getElementById("answerSheetsBody");if(!e.length){s.innerHTML='<tr><td colspan="8" class="empty-state"><i class="fa-solid fa-file-signature"></i><div>No answer sheets found.</div></td></tr>';return}s.innerHTML=e.map(t=>`
    <tr>
      <td><strong>${t.id}</strong></td>
      <td><div class="fw-600">${t.studentName}</div><div class="text-muted" style="font-size:12px;">${t.studentId}</div></td>
      <td>${t.examName}</td>
      <td>${t.subjectCode} - ${t.subjectName}</td>
      <td>${t.submissionDate}</td>
      <td><strong>${t.marksObtained}</strong> / ${t.totalMarks}</td>
      <td><span class="badge ${y(t.status)}">${t.status}</span></td>
      <td>
        <button class="btn btn-sm btn-primary" data-eval-id="${t.id}"><i class="fa-solid fa-pen-to-square"></i> Evaluate</button>
      </td>
    </tr>
  `).join(""),s.querySelectorAll("[data-eval-id]").forEach(t=>t.addEventListener("click",()=>B(t.getAttribute("data-eval-id"))))}function B(o){f=o;const a=i(r.ANSWER_SHEETS).find(s=>s.id===o);if(!a)return;document.getElementById("evalModalTitle").textContent=`Evaluate ${a.id} – ${a.studentName} (${a.studentId})`;const n=document.getElementById("evalModalBody"),e=(a.responses||[]).length?a.responses.map((s,t)=>`
      <div style="border:1px solid var(--border); border-radius:8px; padding:14px; margin-bottom:12px; background:var(--surface-alt);">
        <div class="fw-700 mb-2">Q${t+1}: ${s.question} <span class="badge badge-info">Max: ${s.maxMarks}</span></div>
        <div style="font-size:13px; margin-bottom:6px;"><strong>Student Answer:</strong> ${s.studentAnswer}</div>
        <div style="font-size:13px; margin-bottom:10px; color:var(--success);"><strong>Model Answer Key:</strong> ${s.correctAnswer}</div>
        <div class="form-group" style="max-width:200px;">
          <label class="form-label">Awarded Marks (0–${s.maxMarks})</label>
          <input type="number" class="form-control desc-mark-input" data-idx="${t}" min="0" max="${s.maxMarks}" value="${s.awardedMarks||0}" required />
        </div>
      </div>
    `).join(""):'<p class="text-muted">Objective-only online submission. You can adjust descriptive bonus marks below if applicable.</p>';n.innerHTML=`
    <div class="form-grid mb-3">
      <div class="form-group">
        <label class="form-label">Objective / Auto-Graded Marks</label>
        <input type="number" id="evalObjMarks" class="form-control" value="${a.objectiveMarks}" min="0" max="100" />
      </div>
      <div class="form-group">
        <label class="form-label">Evaluation Status</label>
        <select id="evalStatus" class="form-control">
          <option value="Pending Evaluation" ${a.status==="Pending Evaluation"?"selected":""}>Pending Evaluation</option>
          <option value="Evaluated" ${a.status==="Evaluated"?"selected":""}>Evaluated</option>
        </select>
      </div>
    </div>
    ${e}
  `,document.getElementById("evalModalBackdrop").classList.add("open")}function b(){document.getElementById("evalModalBackdrop").classList.remove("open")}function N(o){o.preventDefault();const a=i(r.ANSWER_SHEETS),n=a.findIndex(d=>d.id===f);if(n===-1)return;const e=a[n],s=Number(document.getElementById("evalObjMarks").value)||0;let t=0;if(document.querySelectorAll(".desc-mark-input").forEach(d=>{const c=Number(d.getAttribute("data-idx")),l=Number(d.value)||0;e.responses[c]&&(e.responses[c].awardedMarks=l),t+=l}),e.objectiveMarks=s,e.descriptiveMarks=t,e.marksObtained=Math.min(e.totalMarks,s+t),e.status=document.getElementById("evalStatus").value,g(r.ANSWER_SHEETS,a),e.status==="Evaluated"){const d=i(r.RESULTS),l=i(r.STUDENTS).find(m=>m.id===e.studentId),p=Number(localStorage.getItem(r.PASS_THRESHOLD)||40),{percentage:S,grade:x,status:M}=I(e.marksObtained,e.totalMarks,p),u=d.findIndex(m=>m.studentId===e.studentId&&m.examId===e.examId),E={id:u>-1?d[u].id:`RES-${Date.now().toString().slice(-4)}`,studentId:e.studentId,studentName:e.studentName,examId:e.examId,examName:e.examName,subjectCode:e.subjectCode,subjectName:e.subjectName,department:(l==null?void 0:l.department)||"Computer Science",semester:(l==null?void 0:l.semester)||"4",internalMarks:Math.round(e.marksObtained*.25),externalMarks:Math.round(e.marksObtained*.75),totalMarks:e.totalMarks,marksObtained:e.marksObtained,passingMarks:p,percentage:S,grade:x,status:M,published:!1};u>-1?d[u]=E:d.unshift(E),g(r.RESULTS,d)}h(`Evaluated answer sheet ${e.id} (${e.studentName}: ${e.marksObtained}/${e.totalMarks})`,"success"),j("Answer sheet evaluation saved & synced with Results","success"),b(),v()}
