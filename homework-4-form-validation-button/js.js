const form = document.getElementById("form");

const BtCreate = document.getElementById("BtCreate");
const TeacherCode = document.getElementById("TeacherCode");
const FullName = document.getElementById("FullName");
const Contact = document.getElementById("Contact");

BtCreate.addEventListener("click", e =>{
    if(validateInputs()===true){
        document.getElementById("Msg").innerHTML = "Teacher created successfully!";
    }
else{    document.getElementById("Msg").innerHTML = "Please fill in all fields correctly.";
}});

const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = message;
    inputControl.classList.add('error');
    inputControl.classList.remove('success');
}
const setSuccess = element => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');  

    errorDisplay.innerText = '';
    inputControl.classList.add('success');
    inputControl.classList.remove('error');
}

const validateInputs = () => {
    const TeacherCodeValue = TeacherCode.value.trim();
    const FullNameValue = FullName.value.trim();
    const ContactValue = Contact.value.trim();
    
    var Result = false;
    var V1=false;
    var V2=false;
    var V3=false;

    if(TeacherCodeValue === '' ){
        setError(TeacherCode, 'Teacher code is required');
    }
    else if(TeacherCodeValue.length < 8 ){
        setError(TeacherCode, 'Teacher code is must more than 8')
    } 
    else{
        setSuccess(TeacherCode);
        V1=true;
    }
    if(FullNameValue === ''){
        setError(FullName, 'Full name is required');
    }       
    else{
        setSuccess(FullName);
        V2=true;
    }   
    if(ContactValue === ''){
        setError(Contact, 'Contact is required');
    }   
    else{
        setSuccess(Contact);
        V3=true;
    }
    if(V1===true && V2===true && V3===true){
        Result=true;
    }
    return Result;
}
