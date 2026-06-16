const SUPABASE_URL = "https://hnimbmkhilulemiguawm.supabase.co";
const SUPABASE_KEY = "sb_publishable_W5gdhWNAedOrzNZq4R-a2Q_2_tKidh2";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// AUTH

async function signUp(){

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    const { error } =
    await supabaseClient.auth.signUp({
        email,
        password
    });

    if(error){
        alert(error.message);
        return;
    }

    alert("Account Created");
}

async function login(){

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    const { error } =
    await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if(error){
        alert(error.message);
        return;
    }

    showApp();
}

async function logout(){

    await supabaseClient.auth.signOut();

    location.reload();
}

async function checkUser(){

    const {
        data:{session}
    } =
    await supabaseClient.auth.getSession();

    if(session){
        showApp();
    }
}

function showApp(){

    document.getElementById(
        "authPage"
    ).style.display = "none";

    document.getElementById(
        "app"
    ).style.display = "flex";

    dashboard();
    getPatients();
    getDoctors();
}

// SIDEBAR

function showSection(id){

    document
    .querySelectorAll("main section")
    .forEach(section=>{
        section.classList.add("hidden");
    });

    document
    .getElementById(id)
    .classList.remove("hidden");
}

// PATIENTS

async function addPatient(){

    const name =
    document.getElementById(
        "patientName"
    ).value;

    if(!name) return;

    await supabaseClient
    .from("patients")
    .insert({name});

    document.getElementById(
        "patientName"
    ).value = "";

    getPatients();
    dashboard();
}

async function getPatients(){

    const { data } =
    await supabaseClient
    .from("patients")
    .select("*")
    .order("id");

    const list =
    document.getElementById(
        "patientList"
    );

    list.innerHTML = "";

    data?.forEach(patient=>{

        list.innerHTML += `
            <div class="card">
                ${patient.name}
            </div>
        `;
    });
}

// DOCTORS

async function addDoctor(){

    const name =
    document.getElementById(
        "doctorName"
    ).value;

    const specialization =
    document.getElementById(
        "doctorSpecialization"
    ).value;

    if(!name) return;

    await supabaseClient
    .from("doctors")
    .insert({
        name,
        specialization
    });

    document.getElementById(
        "doctorName"
    ).value = "";

    document.getElementById(
        "doctorSpecialization"
    ).value = "";

    getDoctors();
}

async function getDoctors(){

    const { data } =
    await supabaseClient
    .from("doctors")
    .select("*")
    .order("id");

    const list =
    document.getElementById(
        "doctorList"
    );

    list.innerHTML = "";

    data?.forEach(doc=>{

        list.innerHTML += `
            <div class="card">
                <h3>${doc.name}</h3>
                <p>${doc.specialization || ""}</p>
            </div>
        `;
    });
}

// DASHBOARD

async function dashboard(){

    const { count } =
    await supabaseClient
    .from("patients")
    .select("*",{
        count:"exact",
        head:true
    });

    document.getElementById(
        "stats"
    ).innerHTML = `
        <div class="card">
            <h2>${count || 0}</h2>
            <p>Total Patients</p>
        </div>
    `;
}

window.onload = () => {
    checkUser();
};



async function addAppointment(){

    const patient_id =
    document.getElementById("patientId").value;

    const doctor_id =
    document.getElementById("doctorId").value;

    const appointment_date =
    document.getElementById("appointmentDate").value;

    const { error } =
    await supabaseClient
    .from("appointments")
    .insert({
        patient_id,
        doctor_id,
        appointment_date,
        status:"Scheduled"
    });

    if(error){
        alert(error.message);
        return;
    }

    getAppointments();
}



async function getAppointments(){

    const { data } =
    await supabaseClient
    .from("appointments")
    .select("*")
    .order("id");

    const list =
    document.getElementById(
        "appointmentList"
    );

    list.innerHTML = "";

    data?.forEach(app=>{

        list.innerHTML += `
            <div class="card">
                <h3>Appointment #${app.id}</h3>
                <p>Patient ID: ${app.patient_id}</p>
                <p>Doctor ID: ${app.doctor_id}</p>
                <p>Status: ${app.status}</p>
            </div>
        `;
    });
}