function calculate(){
    let name= document.getElementById("name").value;
    let m1= parseFloat(document.getElementById("m1").value) || 0;
    let m2= parseFloat(document.getElementById("m2").value) || 0;
    let m3= parseFloat(document.getElementById("m3").value) || 0;
    let m4= parseFloat(document.getElementById("m4").value) || 0;
    let m5= parseFloat(document.getElementById("m5").value) || 0;
     
    let total = m1+m2+m3+m4+m5;
    let percentage= (total/500)*100;
    
      let status;
      if(m1 >= 33 && m2 >= 33 && m3 >= 33 && m4 >= 33 && m5 >= 33){
        status = "Pass";
      } else {
        status = "Fail";
      }
     document.getElementById("result").innerHTML = "student name: " + name + "<br>Total marks: " + total + "<br>Percentage: " + percentage + "%<br>Status: " + status;
    }