const cfg=window.ROZGARNOVA_CONFIG||{};const sb=(cfg.SUPABASE_URL&&cfg.SUPABASE_ANON_KEY&&window.supabase)?window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY):null;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let allJobs=[];
const LOCATIONS = {"Andhra Pradesh":["Visakhapatnam","Vijayawada","Guntur","Tirupati","Nellore","Kurnool","Rajahmundry","Kakinada","Kadapa","Anantapur","Eluru","Ongole","Srikakulam","Vizianagaram","Machilipatnam"],"Arunachal Pradesh":["Itanagar","Naharlagun","Tawang","Pasighat","Ziro","Bomdila","Namsai","Tezu"],"Assam":["Guwahati","Dibrugarh","Silchar","Jorhat","Tinsukia","Tezpur","Nagaon","Sivasagar","Dhubri","North Lakhimpur"],"Bihar":["Patna","Gaya","Muzaffarpur","Bhagalpur","Purnia","Darbhanga","Bihar Sharif","Arrah","Begusarai","Katihar","Munger","Chapra"],"Chhattisgarh":["Raipur","Bhilai","Bilaspur","Korba","Durg","Raigarh","Jagdalpur","Ambikapur","Rajnandgaon"],"Goa":["Panaji","Vasco da Gama","Margao","Mapusa","Ponda"],"Gujarat":["Ahmedabad","Surat","Vadodara","Rajkot","Gandhinagar","Bhavnagar","Jamnagar","Junagadh","Anand","Nadiad","Mehsana","Vapi","Navsari","Bharuch","Morbi","Gandhidham"],"Haryana":["Gurugram","Faridabad","Panipat","Ambala","Hisar","Karnal","Rohtak","Sonipat","Panchkula","Yamunanagar","Bhiwani","Rewari","Sirsa"],"Himachal Pradesh":["Shimla","Dharamshala","Solan","Mandi","Kullu","Manali","Baddi","Hamirpur","Una","Bilaspur"],"Jharkhand":["Ranchi","Jamshedpur","Dhanbad","Bokaro","Deoghar","Hazaribagh","Giridih","Ramgarh","Chaibasa"],"Karnataka":["Bengaluru","Mysuru","Mangaluru","Hubballi","Dharwad","Belagavi","Kalaburagi","Davangere","Shivamogga","Tumakuru","Udupi","Ballari","Vijayapura","Hassan","Manipal"],"Kerala":["Thiruvananthapuram","Kochi","Kozhikode","Thrissur","Kollam","Kannur","Alappuzha","Kottayam","Palakkad","Malappuram","Kasaragod"],"Madhya Pradesh":["Bhopal","Indore","Jabalpur","Gwalior","Ujjain","Sagar","Dewas","Satna","Ratlam","Rewa","Katni","Chhindwara","Burhanpur"],"Maharashtra":["Mumbai","Pune","Nagpur","Nashik","Thane","Navi Mumbai","Aurangabad","Chhatrapati Sambhajinagar","Kolhapur","Solapur","Amravati","Sangli","Satara","Jalgaon","Akola","Latur","Ahmednagar","Nanded"],"Manipur":["Imphal","Thoubal","Bishnupur","Churachandpur","Ukhrul"],"Meghalaya":["Shillong","Tura","Jowai","Nongpoh","Nongstoin"],"Mizoram":["Aizawl","Lunglei","Champhai","Kolasib","Serchhip"],"Nagaland":["Kohima","Dimapur","Mokokchung","Tuensang","Wokha","Mon"],"Odisha":["Bhubaneswar","Cuttack","Rourkela","Berhampur","Sambalpur","Puri","Balasore","Baripada","Jharsuguda","Angul","Dhenkanal"],"Punjab":["Ludhiana","Amritsar","Jalandhar","Patiala","Bathinda","Mohali","Pathankot","Hoshiarpur","Moga","Firozpur","Sangrur","Abohar"],"Rajasthan":["Jaipur","Jodhpur","Udaipur","Kota","Ajmer","Bikaner","Alwar","Bharatpur","Bhilwara","Sikar","Sri Ganganagar","Pali","Barmer","Chittorgarh"],"Sikkim":["Gangtok","Namchi","Gyalshing","Mangan","Singtam"],"Tamil Nadu":["Chennai","Coimbatore","Madurai","Tiruchirappalli","Salem","Tiruppur","Erode","Vellore","Thoothukudi","Tirunelveli","Thanjavur","Dindigul","Hosur","Nagercoil","Kanchipuram","Cuddalore"],"Telangana":["Hyderabad","Warangal","Nizamabad","Karimnagar","Khammam","Ramagundam","Mahbubnagar","Nalgonda","Adilabad","Siddipet"],"Tripura":["Agartala","Udaipur","Dharmanagar","Kailashahar","Ambassa"],"Uttar Pradesh":["Lucknow","Noida","Greater Noida","Ghaziabad","Kanpur","Agra","Varanasi","Prayagraj","Meerut","Gorakhpur","Bareilly","Moradabad","Aligarh","Mathura","Jhansi","Firozabad","Muzaffarnagar","Saharanpur","Ayodhya","Gautam Buddha Nagar"],"Uttarakhand":["Dehradun","Haridwar","Rishikesh","Haldwani","Roorkee","Nainital","Rudrapur","Kashipur","Almora","Mussoorie"],"West Bengal":["Kolkata","Howrah","Durgapur","Siliguri","Asansol","Bardhaman","Kharagpur","Haldia","Malda","Darjeeling","Jalpaiguri"],"Delhi":["New Delhi","Delhi"],"Jammu and Kashmir":["Srinagar","Jammu","Anantnag","Baramulla","Kathua","Udhampur","Kupwara","Pulwama"],"Ladakh":["Leh","Kargil"],"Chandigarh":["Chandigarh"],"Dadra and Nagar Haveli and Daman and Diu":["Daman","Diu","Silvassa"],"Lakshadweep":["Kavaratti","Agatti","Andrott","Amini"],"Puducherry":["Puducherry","Karaikal","Mahe","Yanam"],"Andaman and Nicobar Islands":["Port Blair","Sri Vijaya Puram","Diglipur","Mayabunder","Rangat"]};

function populateCities(){
 const state=$('#state').value;
 const city=$('#city');
 city.innerHTML='<option value="">All cities</option>'+((LOCATIONS[state]||[]).map(c=>`<option>${escapeHtml(c)}</option>`).join(''))+'<option>Other</option>';
 city.value='';
}
function formatSalary(min,max){
 if(min==null && max==null) return 'Salary not disclosed';
 if(min!=null && max!=null) return `₹${Number(min).toLocaleString('en-IN')}–₹${Number(max).toLocaleString('en-IN')} LPA`;
 if(min!=null) return `From ₹${Number(min).toLocaleString('en-IN')} LPA`;
 return `Up to ₹${Number(max).toLocaleString('en-IN')} LPA`;
}
function locationMatches(location,state,city){
 const text=String(location||'').toLowerCase();
 if(state && !text.includes(state.toLowerCase())) return false;
 if(city && city!=='Other' && !text.includes(city.toLowerCase())) return false;
 if(city==='Other' && state && (LOCATIONS[state]||[]).some(c=>text.includes(c.toLowerCase()))) return false;
 return true;
}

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
 const q=($('#jobQ').value||$('#q').value||'').toLowerCase();
 const mode=$('#jobMode').value||$('#mode').value;
 const exp=$('#jobExp').value;
 const state=$('#state').value;
 const city=$('#city').value;
 const minSalary=Number($('#minSalary')?.value||0);
 const list=allJobs.filter(j=>
   (!q||`${j.title} ${j.category} ${j.location} ${j.employers?.company_name||''}`.toLowerCase().includes(q))&&
   (!mode||j.work_mode===mode)&&
   (!exp||j.experience===exp)&&
   locationMatches(j.location,state,city)&&
   (!minSalary||Number(j.salary_max||0)>=minSalary)
 );
 $('#jobsGrid').innerHTML=list.map(j=>`<article class="job"><div class="eyebrow">APPROVED EMPLOYER</div><h3>${escapeHtml(j.title)}</h3><div class="company">${escapeHtml(j.employers?.company_name||'Employer')}</div><span class="badge verified">✓ Employer approved</span><span class="badge">${escapeHtml(j.work_mode)}</span><span class="badge">${escapeHtml(j.experience)}</span><p>📍 ${escapeHtml(j.location)}</p><div class="job-foot"><span class="salary">💰 ${formatSalary(j.salary_min,j.salary_max)}</span><button class="btn primary" data-apply="${j.id}">View & Apply</button></div></article>`).join('');
 $('#empty').hidden=list.length>0;
 $$('[data-apply]').forEach(b=>b.onclick=()=>apply(b.dataset.apply));
}
function escapeHtml(s){return String(s||'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
async function apply(id){
 if(!sb){openModal('<h2>Live applications are not connected yet.</h2><p>Add the Supabase URL and anon key in <b>config.js</b>, then publish again.</p>');return}
 const {data:{user}}=await sb.auth.getUser();if(!user){openModal('<h2>Log in to apply</h2><p>You need a candidate account before submitting an application.</p><button class="btn primary" onclick="openSignup()">Create account</button>');return}
 openModal(`<h2>Apply for this job</h2><label>Cover note</label><textarea id="cover" rows="5" placeholder="Tell the employer why you are a good fit"></textarea><button class="btn primary" id="sendApp">Submit application</button>`);
 $('#sendApp').onclick=async()=>{const {error}=await sb.from('applications').insert({job_id:id,candidate_id:user.id,cover_note:$('#cover').value});if(error)toast(error.message);else{toast('Application submitted');closeModal()}}
}
function openLogin(){openModal('<h2>Candidate / Employer login</h2><label>Email</label><input id="email" type="email"><label>Password</label><input id="pass" type="password"><button class="btn primary" id="loginBtn">Log in</button><p>New here? <button class="btn outline" onclick="openSignup()">Create account</button></p>');$('#loginBtn').onclick=async()=>{if(!sb)return toast('Connect Supabase first');const {error}=await sb.auth.signInWithPassword({email:$('#email').value,password:$('#pass').value});if(error)toast(error.message);else{toast('Logged in');closeModal()}}}
function openSignup(){openModal('<h2>Create your candidate account</h2><label>Full name</label><input id="name"><label>Email</label><input id="email" type="email"><label>Password</label><input id="pass" type="password" minlength="6"><button class="btn primary" id="signupBtn">Create account</button>');$('#signupBtn').onclick=async()=>{if(!sb)return toast('Connect Supabase first');const {data,error}=await sb.auth.signUp({email:$('#email').value,password:$('#pass').value});if(error)return toast(error.message);await sb.from('profiles').upsert({id:data.user.id,full_name:$('#name').value,role:'candidate'},{onConflict:'id'});toast('Account created. Check email if confirmation is enabled.');closeModal()}}
function openEmployer(){openModal('<h2>Employer registration</h2><p>Company verification is required before publishing any job.</p><label>Company name</label><input id="company"><label>Work email</label><input id="workemail" type="email"><label>Website</label><input id="website" placeholder="https://"><button class="btn primary" id="empBtn">Submit verification request</button>');$('#empBtn').onclick=async()=>{if(!sb)return toast('Connect Supabase first');const {data:{user}}=await sb.auth.getUser();if(!user)return toast('Log in first');const {error}=await sb.from('employers').upsert({owner_id:user.id,company_name:$('#company').value.trim(),work_email:$('#workemail').value.trim(),website:$('#website').value.trim()},{onConflict:'owner_id'});if(error)toast(error.message);else{toast('Verification request submitted');closeModal()}}}
function openPostJob(){
 if(!sb)return openModal('<h2>Supabase not connected</h2><p>Connect the live database before posting a job.</p>');
 openModal(`<h2>Post a job</h2><p>Your job will remain pending until an approved employer publishes it.</p>
 <label>Job title</label><input id="jobTitle" placeholder="e.g. Frontend Developer">
 <label>Description</label><textarea id="jobDescription" rows="4" placeholder="Job responsibilities and requirements"></textarea>
 <label>Category</label><input id="jobCategory" placeholder="e.g. IT & Software">
 <label>State / Union Territory</label><select id="postState"><option value="">Select state/UT</option>${Object.keys(LOCATIONS).map(s=>`<option>${escapeHtml(s)}</option>`).join('')}</select>
 <label>City</label><select id="postCity"><option value="">Select city</option></select>
 <label>Or enter location</label><input id="postOtherLocation" placeholder="City / locality if not listed">
 <label>Work mode</label><select id="postMode"><option>Remote</option><option>Hybrid</option><option>On-site</option></select>
 <label>Experience</label><select id="postExp"><option>Fresher</option><option>1–3 years</option><option>3–5 years</option></select>
 <label>Minimum salary (LPA)</label><input id="salaryMin" type="number" min="0" step="0.1" placeholder="e.g. 4">
 <label>Maximum salary (LPA)</label><input id="salaryMax" type="number" min="0" step="0.1" placeholder="e.g. 8">
 <button class="btn primary" id="postBtn">Submit job for review</button>`);
 $('#postState').onchange=()=>{const s=$('#postState').value;$('#postCity').innerHTML='<option value="">Select city</option>'+((LOCATIONS[s]||[]).map(c=>`<option>${escapeHtml(c)}</option>`).join(''))+'<option>Other</option>'};
 $('#postBtn').onclick=async()=>{
   const {data:{user}}=await sb.auth.getUser(); if(!user)return toast('Log in first');
   const {data:emp,error:empErr}=await sb.from('employers').select('id,verification_status').eq('owner_id',user.id).maybeSingle();
   if(empErr)return toast(empErr.message);
   if(!emp)return toast('Register your employer profile first');
   if(emp.verification_status!=='approved')return toast('Employer approval is required before publishing jobs');
   const state=$('#postState').value, city=$('#postCity').value, other=$('#postOtherLocation').value.trim();
   const location=[city&&city!=='Other'?city:'',other,state].filter(Boolean).join(', ');
   const min=$('#salaryMin').value===''?null:Number($('#salaryMin').value);
   const max=$('#salaryMax').value===''?null:Number($('#salaryMax').value);
   if(min!==null&&max!==null&&max<min)return toast('Maximum salary cannot be lower than minimum salary');
   const {error}=await sb.from('jobs').insert({employer_id:emp.id,title:$('#jobTitle').value.trim(),description:$('#jobDescription').value.trim(),category:$('#jobCategory').value.trim(),location,work_mode:$('#postMode').value,experience:$('#postExp').value,salary_min:min,salary_max:max,status:'pending_review'});
   if(error)toast(error.message);else{toast('Job submitted for review');closeModal()}
 };
}
function openReport(){openModal('<h2>Report suspicious job</h2><label>Job / company</label><input id="reportName"><label>Reason</label><textarea id="reason" rows="5"></textarea><button class="btn primary" id="reportBtn">Submit report</button>');$('#reportBtn').onclick=async()=>{if(!sb)return toast('Connect Supabase first');const {data:{user}}=await sb.auth.getUser();const {error}=await sb.from('reports').insert({reporter_id:user?.id||null,company_or_job:$('#reportName').value,reason:$('#reason').value});if(error)toast(error.message);else{toast('Report submitted');closeModal()}}}
function openContact(){openModal('<h2>Contact RozgarNova</h2><p>For production, connect this form to your support inbox or ticketing system.</p><label>Email</label><input type="email"><label>Message</label><textarea rows="5"></textarea><button class="btn primary" onclick="toast(\'Message form ready for support integration\');closeModal()">Send</button>')}
function openLegal(){openModal('<h2>Privacy & Terms</h2><p>This starter includes the safety rule that candidates should never pay recruiters to apply. Before public launch, add your legally reviewed Privacy Policy, Terms, refund policy (if any employer payments are introduced), grievance contact and data-retention policy.</p>')}
$$('[data-open]').forEach(b=>b.onclick=()=>({login:openLogin,signup:openSignup,employer:openEmployer,postjob:openPostJob,report:openReport,contact:openContact,legal:openLegal}[b.dataset.open])());
$('#searchForm').onsubmit=e=>{e.preventDefault();$('#jobQ').value=$('#q').value;$('#jobMode').value=$('#mode').value;render();$('#jobs').scrollIntoView({behavior:'smooth'})}
$('#clear').onclick=()=>{$('#jobQ').value='';$('#jobMode').value='';$('#jobExp').value='';$('#minSalary').value='';$('#q').value='';$('#state').value='';populateCities();render()}
['jobQ','jobMode','jobExp','minSalary'].forEach(id=>$('#'+id).addEventListener('input',render));
$('#state').addEventListener('change',()=>{populateCities();render()});
$('#city').addEventListener('change',render)
$$('[data-cat]').forEach(b=>b.onclick=()=>{$('#jobQ').value=b.dataset.cat;render();$('#jobs').scrollIntoView({behavior:'smooth'})})
populateCities();
loadJobs();
