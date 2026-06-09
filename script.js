function Register(event)
{
    event.preventDefault();  //stops Refresh Page
   let fname = document.getElementById("fname").value;
   let lname = document.getElementById("lname").value;
   let gender = document.getElementsByName("gender");
   let selectedGender = "";
   for(let i=0;i<gender.length;i++)
   {
    if(gender[i].checked)
    {
        selectedGender = gender[i].value;
    }
   }
   let course = document.getElementById("course").value;
  let loc= document.getElementsByName("Locations");
  let selectedloc = [];
  for(let i=0;i<loc.length;i++)
  {
     if(loc[i].checked)
     {
        selectedloc.push(loc[i].value);
     }
  }


   let data = {
        fname: fname,
        lname: lname,
        gender: selectedGender,
        course: course,
        locations: selectedloc
    };
    fetch("http://localhost:5051/student-api/save", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        localStorage.setItem("studentData", JSON.stringify(result));
        LastRegisterDetails(result);
       })
    .catch(error => console.log("Error:", error));
}

function LastRegisterDetails(user)
{
    let output = 
        `<p><b>First Name :</b> ${user.fname}</p>
         <p><b>Last Name :</b> ${user.lname}</p>
         <p><b>Gender :</b> ${user.gender}</p>
         <p><b>Course :</b> ${user.course}</p>
         <p><b>Locations :</b> ${user.locations}</p>`;

        document.getElementById("output").innerHTML = output;
}
window.onload = function ()
{
    let storedData = localStorage.getItem("studentData");

    if(storedData)
    {
        let user = JSON.parse(storedData);

        document.getElementById("fname").value = user.fname;
        document.getElementById("lname").value = user.lname;
        document.getElementById("course").value = user.course;

        let gender = document.getElementsByName("gender");
        gender.forEach(g => {
            if(g.value === user.gender)
            {
                g.checked = true;
            }
        });

        let loc = document.getElementsByName("Locations");
        loc.forEach(l => {
            if(user.locations.includes(l.value))
            {
                l.checked = true;
            }
        });

        LastRegisterDetails(user);
    }
}

function GetAllUsers()
{
    fetch("http://localhost:5051/student-api/all")
    .then(response => response.json())
    .then(users =>{
       let tablebody = document.getElementById("tablebody")
       tablebody.innerHTML="";

      users.forEach(user=>{
        let row =
           `<tr>
                    <td>${user.id}</td>
                    <td>${user.fname}</td>
                    <td>${user.lname}</td>
                    <td>${user.gender}</td>
                    <td>${user.course}</td>
                    <td>${user.locations.join(", ")}</td>
            </tr>
           `;
           tablebody.innerHTML += row;
      })
    })
    .catch(error => console.log("Error : ",error));
}

function GetUserById()
{
    let id = document.getElementById("userid").value;
    fetch(`http://localhost:5051/student-api/find/${id}`)
    .then(response => response.json())
    .then(user => 
        {
            document.getElementById("tablebody").innerHTML =
            `<tr>
                    <td>${user.id}</td>
                    <td>${user.fname}</td>
                    <td>${user.lname}</td>
                    <td>${user.gender}</td>
                    <td>${user.course}</td>
                    <td>${user.locations.join(", ")}</td>
            </tr>`;
       })
    .catch(error => console.log("Error : ",error));
}
