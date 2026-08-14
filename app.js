const cfg=window.ROZGARNOVA_CONFIG||{};const sb=(cfg.SUPABASE_URL&&cfg.SUPABASE_ANON_KEY&&window.supabase)?window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY):null;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let allJobs=[];
function toast(x){const t=$('#toast');t.textContent=x;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2500)}
function openModal(html){$('#modal').innerHTML=html;$('#backdrop').hidden=false}
function closeModal(){$('#backdrop').hidden=true}
$('#close').onclick=closeModal;$('#backdrop').onclick=e=>{if(e.target===$('#backdrop'))closeModal()}
$('#menu').onclick=()=>$('#mobileNav').style.display=$('#mobileNav').style.display==='block'?'none':'block';

async function loadJobs(){
 if(!sb){$('#dbStatus').textContent='Demo/setup mode: connect Supabase to load real approved jobs.';allJobs=[];render();return}
 const {data,error}=await sb.from('jobs')
   .select('id,title,description,category,location,work_mode,experience,salary_min,salary_max,employer_id,employers!inner(company_name,verification_status)')
   .eq('status','published')
   .eq('employers.verification_status','approved');
 if(error){
   console.error('RozgarNova jobs query failed:',error);
   $('#dbStatus').textContent='Could not load live jobs. Please try again.';
   allJobs=[];render();return
 }
 allJobs=data||[];
 $('#dbStatus').textContent=`${allJobs.length} approved published job(s) available.`;
 render()
}
function render(){
 const q=($('#jobQ').value||$('#q').value||'').toLowerCase(),mode=$('#jobMode').value||$('#mode').value,exp=$('#jobExp').value,state=$('#state').value;
 const list=allJobs.filter(j=>(!q||`${j.title} ${j.category} ${j.location} ${j.employers?.company_name||''}`.toLowerCase().includes(q))&&(!mode||j.work_mode===mode)&&(!exp||j.experience===exp)&&(!state||String(j.location||'').toLowerCase().includes(state.toLowerCase())));
 $('#jobsGrid').innerHTML=list.map(j=>`<article class="job"><div class="eyebrow">APPROVED EMPLOYER</div><h3>${escapeHtml(j.title)}</h3><div class="company">${escapeHtml(j.employers?.company_name||'Employer')}</div><span class="badge verified">✓ Employer approved</span><span class="badge">${escapeHtml(j.work_mode)}</span><span class="badge">${escapeHtml(j.experience)}</span><p>${escapeHtml(j.location)} · ${j.salary_min||''}${j.salary_max?'–'+j.salary_max:''} LPA</p><div class="job-foot"><span class="salary">${j.salary_min?'₹'+j.salary_min+'–₹'+j.salary_max+' LPA':'Salary not disclosed'}</span><button class="btn primary" data-apply="${j.id}">View & Apply</button></div></article>`).join('');
 $('#empty').hidden=list.length>0
 $$('[data-apply]').forEach(b=>b.onclick=()=>apply(b.dataset.apply))
}
function escapeHtml(s){return String(s||'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
async function apply(id){
 if(!sb){openModal('<h2>Live applications are not connected yet.</h2><p>Add the Supabase URL and anon key in <b>config.js</b>, then publish again.</p>');return}
 const {data:{user}}=await sb.auth.getUser();if(!user){openModal('<h2>Log in to apply</h2><p>You need a candidate account before submitting an application.</p><button class="btn primary" onclick="openSignup()">Create account</button>');return}
 openModal(`<h2>Apply for this job</h2><label>Cover note</label><textarea id="cover" rows="5" placeholder="Tell the employer why you are a good fit"></textarea><button class="btn primary" id="sendApp">Submit application</button>`);
 $('#sendApp').onclick=async()=>{const {error}=await sb.from('applications').insert({job_id:id,candidate_id:user.id,cover_note:$('#cover').value});if(error)toast(error.message);else{toast('Application submitted');closeModal()}}
}
function openLogin(){openModal('<h2>Candidate / Employer login</h2><label>Email</label><input id="email" type="email"><label>Password</label><input id="pass" type="password"><button class="btn primary" id="loginBtn">Log in</button><p>New here? <button class="btn outline" onclick="openSignup()">Create account</button></p>');$('#loginBtn').onclick=async()=>{if(!sb)return toast('Connect Supabase first');const {error}=await sb.auth.signInWithPassword({email:$('#email').value,password:$('#pass').value});if(error)toast(error.message);else{toast('Logged in');closeModal()}}}
function openSignup(){openModal('<h2>Create your candidate account</h2><label>Full name</label><input id="name"><label>Email</label><input id="email" type="email"><label>Password</label><input id="pass" type="password" minlength="6"><button class="btn primary" id="signupBtn">Create account</button>');$('#signupBtn').onclick=async()=>{if(!sb)return toast('Connect Supabase first');const {data,error}=await sb.auth.signUp({email:$('#email').value,password:$('#pass').value});if(error)return toast(error.message);await sb.from('profiles').insert({id:data.user.id,full_name:$('#name').value,role:'candidate'});toast('Account created. Check email if confirmation is enabled.');closeModal()}}
function openEmployer(){openModal('<h2>Employer registration</h2><p>Company verification is required before publishing any job.</p><label>Company name</label><input id="company"><label>Work email</label><input id="workemail" type="email"><label>Website</label><input id="website" placeholder="https://"><button class="btn primary" id="empBtn">Submit verification request</button>');$('#empBtn').onclick=async()=>{if(!sb)return toast('Connect Supabase first');const {data:{user}}=await sb.auth.getUser();if(!user)return toast('Log in first');const {error}=await sb.from('employers').insert({owner_id:user.id,company_name:$('#company').value,work_email:$('#workemail').value,website:$('#website').value});if(error)toast(error.message);else{toast('Verification request submitted');closeModal()}}}
function openReport(){openModal('<h2>Report suspicious job</h2><label>Job / company</label><input id="reportName"><label>Reason</label><textarea id="reason" rows="5"></textarea><button class="btn primary" id="reportBtn">Submit report</button>');$('#reportBtn').onclick=async()=>{if(!sb)return toast('Connect Supabase first');const {data:{user}}=await sb.auth.getUser();const {error}=await sb.from('reports').insert({reporter_id:user?.id||null,company_or_job:$('#reportName').value,reason:$('#reason').value});if(error)toast(error.message);else{toast('Report submitted');closeModal()}}}
function openContact(){openModal('<h2>Contact RozgarNova</h2><p>For production, connect this form to your support inbox or ticketing system.</p><label>Email</label><input type="email"><label>Message</label><textarea rows="5"></textarea><button class="btn primary" onclick="toast(\'Message form ready for support integration\');closeModal()">Send</button>')}
function openLegal(){openModal('<h2>Privacy & Terms</h2><p>This starter includes the safety rule that candidates should never pay recruiters to apply. Before public launch, add your legally reviewed Privacy Policy, Terms, refund policy (if any employer payments are introduced), grievance contact and data-retention policy.</p>')}
$$('[data-open]').forEach(b=>b.onclick=()=>({login:openLogin,signup:openSignup,employer:openEmployer,report:openReport,contact:openContact,legal:openLegal}[b.dataset.open])());
$('#searchForm').onsubmit=e=>{e.preventDefault();$('#jobQ').value=$('#q').value;$('#jobMode').value=$('#mode').value;render();$('#jobs').scrollIntoView({behavior:'smooth'})}
$('#clear').onclick=()=>{$('#jobQ').value='';$('#jobMode').value='';$('#jobExp').value='';$('#q').value='';render()}
['jobQ','jobMode','jobExp'].forEach(id=>$('#'+id).addEventListener('input',render))
$$('[data-cat]').forEach(b=>b.onclick=()=>{$('#jobQ').value=b.dataset.cat;render();$('#jobs').scrollIntoView({behavior:'smooth'})})
loadJobs();
