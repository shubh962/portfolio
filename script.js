const roles=[
 "IT Service Desk Professional",
 "Technical Support Engineer",
 "Customer Support Specialist"
];
let r=0,c=0;
const t=document.querySelector(".typing");

function type(){
 if(c<roles[r].length){
  t.textContent+=roles[r][c++];
  setTimeout(type,80);
 }else setTimeout(erase,1500);
}
function erase(){
 if(c>0){
  t.textContent=roles[r].substring(0,--c);
  setTimeout(erase,40);
 }else{
  r=(r+1)%roles.length;
  setTimeout(type,300);
 }
}
type();

function openResume(){document.getElementById("resumeModal").style.display="flex"}
function closeResume(){document.getElementById("resumeModal").style.display="none"}
