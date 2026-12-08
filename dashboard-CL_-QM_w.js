import{r as A,a as I,b as m,S as g,s as x}from"./app-BZRipta9.js";/* empty css                   */import{C as b}from"./auto-CxXgFFqH.js";const C=A(["admin","faculty","student"]);C&&(I("dashboard"),T(C));function T(a){const d=m(g.STUDENTS),n=m(g.EXAMS),f=m(g.RESULTS),c=m(g.ACTIVITIES),l=document.getElementById("dashboardGreeting"),o=document.getElementById("dashboardSubtitle"),r=document.getElementById("dashboardQuickActions");a.role==="student"?(l.textContent=`Welcome, ${a.name}`,o.textContent=`Student Examination Portal • ${a.department} (${a.regNo||"23CS101"})`,r.innerHTML=`
      <a href="hall-tickets.html" class="btn btn-secondary"><i class="fa-solid fa-id-card"></i> My Hall Ticket</a>
      <a href="online-exam.html" class="btn btn-primary"><i class="fa-solid fa-laptop-code"></i> Take Online Exam</a>
    `):(l.textContent=`${a.role==="admin"?"Administrator":"Faculty"} Dashboard`,o.textContent=`Welcome back, ${a.name} • Live Examination & Results Analytics`,r.innerHTML=`
      <a href="examinations.html" class="btn btn-secondary"><i class="fa-solid fa-plus"></i> Schedule Exam</a>
      <a href="results.html" class="btn btn-primary"><i class="fa-solid fa-square-poll-vertical"></i> Process Results</a>
    `);const h=d.length,v=n.length,e=n.filter(t=>t.status==="Scheduled"||t.status==="In Progress").length,i=n.filter(t=>t.status==="Completed").length,s=f.filter(t=>t.published),u=s.filter(t=>t.status!=="Failed").length,E=s.length?Math.round(u/s.length*1e3)/10:0,S=[{label:"Total Students",value:h,sub:"Enrolled candidates",icon:"fa-user-graduate",color:"navy"},{label:"Total Examinations",value:v,sub:"Across all semesters",icon:"fa-file-lines",color:"red"},{label:"Upcoming Exams",value:e,sub:"Scheduled & active",icon:"fa-calendar-check",color:"orange"},{label:"Completed Exams",value:i,sub:"Concluded sessions",icon:"fa-circle-check",color:"green"},{label:"Results Published",value:s.length,sub:"Verified records",icon:"fa-award",color:"blue"},{label:"Avg Pass Rate",value:`${E}%`,sub:`${u}/${s.length} passed`,icon:"fa-chart-line",color:"green"}];document.getElementById("dashboardStats").innerHTML=S.map(t=>`
    <div class="stat-card">
      <div class="stat-top">
        <span class="stat-label">${t.label}</span>
        <div class="stat-icon ${t.color}"><i class="fa-solid ${t.icon}"></i></div>
      </div>
      <div class="stat-value">${t.value}</div>
      <div class="stat-sub">${t.sub}</div>
    </div>
  `).join("");const y=n.filter(t=>t.status==="Scheduled"||t.status==="In Progress").slice(0,5);document.getElementById("upcomingExamsBody").innerHTML=y.length?y.map(t=>`
      <tr>
        <td><strong>${t.subjectCode}</strong><br/><span class="text-muted" style="font-size:12px;">${t.subjectName}</span></td>
        <td>${t.examType}</td>
        <td>${t.date}<br/><span class="text-muted" style="font-size:12px;">${t.startTime} - ${t.endTime}</span></td>
        <td>${t.hall}</td>
        <td><span class="badge ${x(t.status)}">${t.status}</span></td>
      </tr>
    `).join(""):'<tr><td colspan="5" class="text-muted" style="text-align:center;">No upcoming examinations scheduled.</td></tr>';const $=[...s].sort((t,p)=>p.percentage-t.percentage).slice(0,4);document.getElementById("topStudentsList").innerHTML=$.length?$.map((t,p)=>`
      <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 12px; border:1px solid var(--border); border-radius:8px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="badge ${p===0?"badge-danger":"badge-info"}">#${p+1}</span>
          <div>
            <div class="fw-600">${t.studentName}</div>
            <div class="text-muted" style="font-size:12px;">${t.studentId} • ${t.subjectName}</div>
          </div>
        </div>
        <div style="text-align:right;">
          <div class="fw-700 text-success">${t.percentage}%</div>
          <span class="badge badge-success">${t.grade}</span>
        </div>
      </div>
    `).join(""):'<div class="text-muted">No published results yet.</div>',document.getElementById("recentResultsBody").innerHTML=s.slice(0,5).length?s.slice(0,5).map(t=>`
      <tr>
        <td><strong>${t.studentName}</strong><br/><span class="text-muted" style="font-size:12px;">${t.studentId}</span></td>
        <td>${t.subjectCode} - ${t.subjectName}</td>
        <td>${t.marksObtained}/${t.totalMarks} (${t.percentage}%)</td>
        <td><strong>${t.grade}</strong></td>
        <td><span class="badge ${x(t.status)}">${t.status}</span></td>
      </tr>
    `).join(""):'<tr><td colspan="5" class="text-muted" style="text-align:center;">No recent results.</td></tr>',document.getElementById("recentActivitiesList").innerHTML=c.slice(0,5).map(t=>`
    <div style="display:flex; gap:10px; align-items:flex-start; padding-bottom:10px; border-bottom:1px solid var(--border);">
      <span class="badge ${x(t.type==="success"?"Completed":t.type==="warning"?"In Progress":"Scheduled")}" style="margin-top:2px;">
        <i class="fa-solid fa-circle" style="font-size:7px;"></i>
      </span>
      <div>
        <div style="font-size:13px;">${t.text}</div>
        <div class="text-muted" style="font-size:11.5px;">${t.time}</div>
      </div>
    </div>
  `).join(""),j(n,s)}function j(a,d){const n=["Scheduled","In Progress","Completed","Results Pending","Cancelled"],f=n.map(e=>a.filter(i=>i.status===e).length);new b(document.getElementById("examStatsChart"),{type:"bar",data:{labels:n,datasets:[{label:"Examinations",data:f,backgroundColor:["#2563EB","#F97316","#16A34A","#F59E0B","#DC2626"],borderRadius:6}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}},scales:{y:{beginAtZero:!0,ticks:{stepSize:1}}}}});const c=d.slice(0,6);new b(document.getElementById("studentPerfChart"),{type:"line",data:{labels:c.map(e=>e.studentName.split(" ")[0]),datasets:[{label:"Percentage (%)",data:c.map(e=>e.percentage),borderColor:"#DC2626",backgroundColor:"rgba(220, 38, 38, 0.12)",fill:!0,tension:.35,pointRadius:4}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{y:{beginAtZero:!0,max:100}}}});const l={};d.forEach(e=>{l[e.subjectCode]||(l[e.subjectCode]=[]),l[e.subjectCode].push(e.percentage)});const o=Object.keys(l),r=o.map(e=>{const i=l[e];return Math.round(i.reduce((s,u)=>s+u,0)/i.length*10)/10});new b(document.getElementById("subjectPerfChart"),{type:"bar",data:{labels:o,datasets:[{label:"Average %",data:r,backgroundColor:"#1A1A2E",borderRadius:6}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{y:{beginAtZero:!0,max:100}}}});const h=d.filter(e=>e.status!=="Failed").length,v=d.filter(e=>e.status==="Failed").length;new b(document.getElementById("passFailChart"),{type:"doughnut",data:{labels:["Passed / Merit / Distinction","Failed"],datasets:[{data:[h,v],backgroundColor:["#16A34A","#DC2626"],borderWidth:0}]},options:{responsive:!0,maintainAspectRatio:!1,cutout:"64%"}})}
