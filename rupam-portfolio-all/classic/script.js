const data={
developer:{name:"Rupam Biswas",role:"Java Full Stack Developer",graduated:2025,lookingFor:"Fresher role",location:"Bengaluru",interests:["REST API design","Cloud basics","Database optimization","Open source"]},
stack:{backend:["Java","Spring Boot","Spring MVC","Hibernate"],frontend:["React","JavaScript","Tailwind CSS"],database:["MySQL"]},
education:{degree:"B.E. Computer Science",college:"Coimbatore Institute of Technology",years:"2021 to 2025"}
};
const out=document.getElementById("out"),btns=document.querySelectorAll(".tabs button");
function show(k){out.textContent="200 OK\n\n"+JSON.stringify(data[k],null,2);btns.forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k))}
btns.forEach(b=>b.onclick=()=>show(b.dataset.k));
show("developer");