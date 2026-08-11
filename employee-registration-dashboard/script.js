const totalEmployeesN=document.getElementById("totalEmployees");
const averageSalaryN=document.getElementById("averageSalary");
const highestSalaryN=document.getElementById("highestSalary");
const lowestSalaryN=document.getElementById("lowestSalary");
const employeeForm=document.getElementById("employeeForm");
const formMessage=document.getElementById("formMessage");
const employeeId=document.getElementById("employeeId");
const employeeName=document.getElementById("employeeName");
const employeeEmail=document.getElementById("employeeEmail");
const employeeDepartment=document.getElementById("employeeDepartment");
const employeeSalary=document.getElementById("employeeSalary");
const joiningDate=document.getElementById("joiningDate");
const submitButton = document.getElementById("submitButton");
const searchEmployee=document.getElementById("searchEmployee");
const sortEmployees=document.getElementById("sortEmployees");
let employees = JSON.parse(localStorage.getItem("employees")) || [];
const table=document.getElementById("tableBody");
let nextEmployeeId=Number(localStorage.getItem("nextEmployeeId")) || 1;
const editModal=document.getElementById("editModal");
const closeEditModal=document.getElementById("closeEditModal");
const editEmployeeId=document.getElementById("editEmployeeId");
const editEmployeeName=document.getElementById("editEmployeeName");
const editEmployeeEmail=document.getElementById("editEmployeeEmail");
const editEmployeeDepartment=document.getElementById("editEmployeeDepartment");
const editEmployeeSalary=document.getElementById("editEmployeeSalary");
const editJoiningDate=document.getElementById("editJoiningDate");
const updateEmployeeButton=document.getElementById("updateEmployeeButton");
const editMessage=document.getElementById("editMessage");
function deleteEmployee(id){
   employees=employees.filter((employee)=>{
       return employee.ID != id ;
    });
    employeesSave(employees);

    tableEmployee(employees);

    updateStatistics();
}
function displayEmployees(){
const searchValue=searchEmployee.value.trim().toLowerCase();
const allemployee=employees.filter((employee)=>{
   return(
   employee.Name.toLowerCase().includes(searchValue) ||
   employee.Email.toLowerCase().includes(searchValue) ||
   employee.Department.toLowerCase().includes(searchValue)

   );
});
    const sortValue=sortEmployees.value;
    if(sortValue === "name-asc"){
        allemployee.sort((a,b)=>{
            return a.Name.localeCompare(b.Name);
        });
    } else if(sortValue === "name-desc"){
        allemployee.sort((a,b)=>{
            return b.Name.localeCompare(a.Name);
        });
    }else if(sortValue === "salary-low"){
        allemployee.sort((a,b)=>{
            return a.Salary - b.Salary;
        });
    }else if(sortValue==="salary-high"){
        allemployee.sort((a,b)=>{
            return b.Salary-a.Salary;
        });
    }else if(sortValue==="date-old"){
        allemployee.sort((a,b)=>{
            return new Date(a.JoiningDate)-new Date(b.JoiningDate);
        });
    }else if (sortValue === "date-new") {
        allemployee.sort((a, b) => {
            return new Date(b.JoiningDate) - new Date(a.JoiningDate);
        });
    }
    tableEmployee(allemployee);
}
searchEmployee.addEventListener("input",()=>{
   displayEmployees();
});

sortEmployees.addEventListener("change",()=>{
    displayEmployees();
});
function editEmployee(id) {
    const employee = employees.find((employee) => {
        return employee.ID === id;
    });
    if (!employee) {
        return;
    }
    editEmployeeId.value = employee.ID;
    editEmployeeName.value = employee.Name;
    editEmployeeEmail.value = employee.Email;
    editEmployeeDepartment.value = employee.Department;
    editEmployeeSalary.value = employee.Salary;
    editJoiningDate.value = employee.JoiningDate;
    editModal.style.display = "flex";
}
function tableEmployee(employees){
  table.innerHTML="";
  employees.forEach((employee)=>{
     const row=document.createElement("tr");
     row.innerHTML=`<td>${employee.ID}</td>
                     <td>${employee.Name}</td>
                     <td>${employee.Email}</td>
                     <td>${employee.Department}</td>
                     <td>${employee.Salary}</td>
                     <td>${employee.JoiningDate}</td>
                     <td><button class="edit-btn" onclick="editEmployee(${employee.ID})"> Edit </button></td>
                     <td><button class="delete-btn" onclick="deleteEmployee(${employee.ID})">Delete</button></td>`;
                     table.appendChild(row);

  });
}

function totalEmployee(employees){
    if (employees.length === 0) {
        return 0;
    }
  return employees.length;
}
function averageSalary(employees){
    if (employees.length === 0) {
        return 0;
    }
   const totalSalary= employees.reduce((total,employee)=>{
       return  total+employee.Salary;

  },0);
    return totalSalary/employees.length;

}
function highestSalary(employees){
    if (employees.length === 0) {
        return 0;
    }
    return employees.reduce((highest,employee)=>{
        return employee.Salary > highest ? employee.Salary:highest;
    },employees[0].Salary);
}
function lowestSalary(employees){
    if (employees.length === 0) {
        return 0;
    }
    return employees.reduce((lowest,employee)=>{
        return employee.Salary < lowest ? employee.Salary:lowest;
    },employees[0].Salary);
}
updateEmployeeButton.addEventListener("click", () => {
    const id=Number(editEmployeeId.value);
    const employee = employees.find((employee) => {
        return employee.ID === id;
    });
    if (!employee) {
        return;
    }
    const name=editEmployeeName.value.trim();
    const email=editEmployeeEmail.value.trim();
    const department=editEmployeeDepartment.value.trim();
    const salary=Number(editEmployeeSalary.value);
    const date=editJoiningDate.value;
    if(name === "" ||
        email === "" ||
        department === "" ||
        editEmployeeSalary.value.trim() === "" ||
        date === ""
    ){
        editMessage.textContent = "Please fill all fields";
        editMessage.className = "error";
        return;
    }


    if (Number.isNaN(salary) || salary <= 0
    ){
        editMessage.textContent = "Please enter a valid salary";
        editMessage.className = "error";
        return;
    }
    const emailExists = employees.find((item) => {
        return (
            item.Email.toLowerCase() === email.toLowerCase() &&
            item.ID !== id
        );
    });

    if (emailExists) {
        editMessage.textContent = "This email already exists";
        editMessage.className = "error";
        return;
    }

    employee.Name = name;
    employee.Email = email;
    employee.Department = department;
    employee.Salary = salary;
    employee.JoiningDate = date;
    employeesSave(employees);
    updateStatistics();
    displayEmployees();
    editModal.style.display = "none";
    editMessage.textContent = "";
});
closeEditModal.addEventListener("click", () => {
    editModal.style.display = "none";
});
function updateStatistics() {
    totalEmployeesN.textContent =
        totalEmployee(employees);

    averageSalaryN.textContent =
        averageSalary(employees).toFixed(2);

    highestSalaryN.textContent =
        highestSalary(employees);

    lowestSalaryN.textContent =
        lowestSalary(employees);
}
function object(employees,employeeName,employeeEmail,employeeDepartment,employeeSalary,joiningDate){
return{
        ID: nextEmployeeId,
        Name:employeeName,
        Email:employeeEmail,
        Department:employeeDepartment,
        Salary:employeeSalary,
        JoiningDate:joiningDate
};
}

function employeesSave(employee){
    localStorage.setItem("employees", JSON.stringify(employee));
}

function isExists(employees,employeeEmail,currentEmployeeId){
   return employees.find((employee)=>{
        return (
            employee.Email.toLowerCase() === employeeEmail.toLowerCase() &&
            employee.ID !== currentEmployeeId
        );
    });
}


employeeForm.addEventListener("submit",(event)=>{
  event.preventDefault();
  const employeeNameValue=employeeName.value.trim();
  const employeeEmailValue=employeeEmail.value.trim();
  const employeeDepartmentValue=employeeDepartment.value.trim();
  const employeeSalaryValueTrim=employeeSalary.value.trim();
  const joiningDateValue=joiningDate.value.trim();
  if(employeeNameValue === "" || employeeEmailValue === "" || employeeDepartmentValue === "" || employeeSalaryValueTrim === "" || joiningDateValue === ""){
      formMessage.textContent="Please Enter First all the required data";
      formMessage.classList.remove("success");
      formMessage.classList.add("error");
      return;
  }

  const employeeSalaryValue=Number(employeeSalaryValueTrim);
  if(Number.isNaN(employeeSalaryValue)){
      formMessage.textContent="Please Enter the Numeric Value of Salary";
      formMessage.classList.remove("success");
      formMessage.classList.add("error");
      return;
  }
    const currentEmployeeId = employeeId.value === "" ? null : Number(employeeId.value);
    if(isExists(employees,employeeEmailValue,currentEmployeeId)){
      formMessage.textContent="This Email is already exist , please try another Email";
      formMessage.classList.remove("success");
      formMessage.classList.add("error");
      return;
  }
if(employeeId.value === ""){
    const employeeObject= object(employees,employeeNameValue,employeeEmailValue,employeeDepartmentValue,employeeSalaryValue,joiningDateValue);
    employees.push(employeeObject);
    nextEmployeeId++
    localStorage.setItem("nextEmployeeId", nextEmployeeId);
}else{

    const id = Number(employeeId.value);

    const employee = employees.find((employee) => {
        return employee.ID === id;
    });
    if (!employee) {
        return;
    }

    employee.Name = employeeNameValue;
    employee.Email = employeeEmailValue;
    employee.Department = employeeDepartmentValue;
    employee.Salary = employeeSalaryValue;
    employee.JoiningDate = joiningDateValue;

}

    employeesSave(employees);
    formMessage.textContent="Your data is submit successfully";
    formMessage.classList.add("success");
    formMessage.classList.remove("error");
    updateStatistics();
    tableEmployee(employees);
    employeeForm.reset();
    employeeId.value="";
    submitButton.textContent="Add Employee";
    document.getElementById("employeeListSection").scrollIntoView({
        behavior: "smooth"
    });

});
updateStatistics();
tableEmployee(employees);



