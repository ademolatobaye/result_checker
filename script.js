 function demo() {

            // Student's name and Subjects
            let studentName = document.getElementById("student1").value;
            document.getElementById("student2").value = studentName;

            let className = document.getElementById("class1").value;
            document.getElementById("class2").value = className;

            let subject2Name = document.getElementById("subject2").value;
            document.getElementById("subjectt2").innerHTML = subject2Name;

            let subject3Name =document.getElementById("subject3").value;
            document.getElementById("subjectt3").innerHTML = subject3Name;

            let subject4Name =document.getElementById("subject4").value;
            document.getElementById("subjectt4").innerHTML = subject4Name;

            let subject5Name =document.getElementById("subject5").value;
            document.getElementById("subjectt5").innerHTML = subject5Name;

            let subject6Name =document.getElementById("subject6").value;
            document.getElementById("subjectt6").innerHTML = subject6Name;

            let subject7Name =document.getElementById("subject7").value;
            document.getElementById("subjectt7").innerHTML = subject7Name;

            let subject8Name =document.getElementById("subject8").value;
            document.getElementById("subjectt8").innerHTML = subject8Name;

            let subject9Name =document.getElementById("subject9").value;
            document.getElementById("subjectt9").innerHTML = subject9Name;

            let subject10Name =document.getElementById("subject10").value;
            document.getElementById("subjectt10").innerHTML = subject10Name;



            // Total
            let test1 = document.getElementById("test1").value;
            let test2 = document.getElementById("test2").value;
            let exam1 = document.getElementById("exam1").value;
            document.getElementById ("total1").innerHTML = Number(test1) + Number(test2) + Number(exam1);
 
            let test3 = document.getElementById("test3").value;
            let test4 = document.getElementById("test4").value;
            let exam2 = document.getElementById("exam2").value;
            document.getElementById("total2").innerHTML = Number(test3) + Number(test4) + Number(exam2);

            let test5 = document.getElementById("test5").value;
            let test6 = document.getElementById("test6").value;
            let exam3 = document.getElementById("exam3").value;
            document.getElementById ("total3").innerHTML = Number(test5) + Number(test6) + Number(exam3);

            let test7 = document.getElementById("test7").value;
            let test8 = document.getElementById("test8").value;
            let exam4 = document.getElementById("exam4").value;
            document.getElementById("total4").innerHTML = Number(test7) + Number(test8) + Number(exam4);

            let test9 = document.getElementById("test9").value;
            let test10 = document.getElementById("test10").value;
            let exam5 = document.getElementById("exam5").value;
            document.getElementById ("total5").innerHTML = Number(test9) + Number(test10) + Number(exam5);

            let test11 = document.getElementById("test11").value;
            let test12 = document.getElementById("test12").value;
            let exam6 = document.getElementById("exam6").value;
            document.getElementById("total6").innerHTML = Number(test11) + Number(test12) + Number(exam6);

            let test13 = document.getElementById("test13").value;
            let test14 = document.getElementById("test14").value;
            let exam7 = document.getElementById("exam7").value;
            document.getElementById ("total7").innerHTML = Number(test13) + Number(test14) + Number(exam7);

            let test15 = document.getElementById("test15").value;
            let test16 = document.getElementById("test16").value;
            let exam8 = document.getElementById("exam8").value;
            document.getElementById("total8").innerHTML = Number(test15) + Number(test16) + Number(exam8);

            let test17 = document.getElementById("test17").value;
            let test18 = document.getElementById("test18").value;
            let exam9 = document.getElementById("exam9").value;
            document.getElementById ("total9").innerHTML = Number(test17) + Number(test18) + Number(exam9);

            

            // Grading and Remark
            let total1 = document.getElementById("total1").innerHTML;
                if (total1 <= 0){
                document.getElementById("grade1").innerHTML = "No Result";
                document.getElementById("remark1").innerHTML = "No Result";
            } else if (total1 <= 39){
                document.getElementById("grade1").innerHTML = "F";
                document.getElementById("remark1").innerHTML = "Very Poor!";
            } else if (total1 >= 39 && total1 <= 54){
                document.getElementById("grade1").innerHTML = "E";
                document.getElementById("remark1").innerHTML = "Poor!";
            } else if (total1 >= 55 && total1 <= 59){
                document.getElementById("grade1").innerHTML = "D";
                document.getElementById("remark1").innerHTML = "Average!";
            } else if (total1 >= 60 && total1 <= 69){
                document.getElementById("grade1").innerHTML = "C";
                document.getElementById("remark1").innerHTML = "Good!";
            } else if (total1 >= 70 && total1 <= 79){
                document.getElementById("grade1").innerHTML ="B";
                document.getElementById("remark1").innerHTML = "Very Good!";
            } else if (total1 >= 80){
                document.getElementById("grade1").innerHTML = "A";
                document.getElementById("remark1").innerHTML ="Excellent!";
            }


            let total2 = document.getElementById("total2").innerHTML;
                if (total2 <= 0){
                document.getElementById("grade2").innerHTML = "No Result";
                document.getElementById("remark2").innerHTML = "No Result";
            } else if (total2 <= 39){
                document.getElementById("grade2").innerHTML = "F";
                document.getElementById("remark2").innerHTML = "Very Poor!";
            } else if (total2 >= 39 && total2 <= 54){
                document.getElementById("grade2").innerHTML = "E";
                document.getElementById("remark2").innerHTML = "Poor!";
            } else if (total2 >= 55 && total2 <= 59){
                document.getElementById("grade2").innerHTML = "D";
                document.getElementById("remark2").innerHTML = "Average!";
            } else if (total2 >= 60 && total2 <= 69){
                document.getElementById("grade2").innerHTML = "C";
                document.getElementById("remark2").innerHTML = "Good!";
            } else if (total2 >= 70 && total2 <= 79){
                document.getElementById("grade2").innerHTML ="B";
                document.getElementById("remark2").innerHTML = "Very Good!";
            } else if (total2 >= 80){
                document.getElementById("grade2").innerHTML = "A";
                document.getElementById("remark2").innerHTML ="Excellent!";
            }


            let total3 = document.getElementById("total3").innerHTML;
                if (total3 <= 0){
                document.getElementById("grade3").innerHTML = "No Result";
                document.getElementById("remark3").innerHTML = "No Result";
            } else if (total3 <= 39){
                document.getElementById("grade3").innerHTML = "F";
                document.getElementById("remark3").innerHTML = "Very Poor!";
            } else if (total3 >= 39 && total3 <= 54){
                document.getElementById("grade3").innerHTML = "E";
                document.getElementById("remark3").innerHTML = "Poor!";
            } else if (total3 >= 55 && total3 <= 59){
                document.getElementById("grade3").innerHTML = "D";
                document.getElementById("remark3").innerHTML = "Average!";
            } else if (total3 >= 60 && total3 <= 69){
                document.getElementById("grade3").innerHTML = "C";
                document.getElementById("remark3").innerHTML = "Good!";
            } else if (total3 >= 70 && total3 <= 79){
                document.getElementById("grade3").innerHTML ="B";
                document.getElementById("remark3").innerHTML = "Very Good!";
            } else if (total3 >= 80){
                document.getElementById("grade3").innerHTML = "A";
                document.getElementById("remark2").innerHTML ="Excellent!";
            }


            let total4 = document.getElementById("total4").innerHTML;
                if (total4 <= 0){
                document.getElementById("grade4").innerHTML = "No Result";
                document.getElementById("remark4").innerHTML = "No Result";
            } else if (total4 <= 39){
                document.getElementById("grade4").innerHTML = "F";
                document.getElementById("remark4").innerHTML = "Very Poor!";
            } else if (total4 >= 39 && total4 <= 54){
                document.getElementById("grade4").innerHTML = "E";
                document.getElementById("remark4").innerHTML = "Poor!";
            } else if (total4 >= 55 && total4 <= 59){
                document.getElementById("grade1").innerHTML = "D";
                document.getElementById("remark4").innerHTML = "Average!";
            } else if (total4 >= 60 && total4 <= 69){
                document.getElementById("grade4").innerHTML = "C";
                document.getElementById("remark4").innerHTML = "Good!";
            } else if (total4 >= 70 && total4 <= 79){
                document.getElementById("grade4").innerHTML ="B";
                document.getElementById("remark4").innerHTML = "Very Good!";
            } else if (total4 >= 80){
                document.getElementById("grade4").innerHTML = "A";
                document.getElementById("remark4").innerHTML ="Excellent!";
            }


            let total5 = document.getElementById("total5").innerHTML;
                if (total5 <= 0){
                document.getElementById("grade5").innerHTML = "No Result";
                document.getElementById("remark5").innerHTML = "No Result";
            } else if (total5 <= 39){
                document.getElementById("grade5").innerHTML = "F";
                document.getElementById("remark5").innerHTML = "Very Poor!";
            } else if (total5 >= 39 && total5 <= 54){
                document.getElementById("grade5").innerHTML = "E";
                document.getElementById("remark5").innerHTML = "Poor!";
            } else if (total5 >= 55 && total5 <= 59){
                document.getElementById("grade5").innerHTML = "D";
                document.getElementById("remark5").innerHTML = "Average!";
            } else if (total5 >= 60 && total5 <= 69){
                document.getElementById("grade5").innerHTML = "C";
                document.getElementById("remark5").innerHTML = "Good!";
            } else if (total5 >= 70 && total5 <= 79){
                document.getElementById("grade5").innerHTML ="B";
                document.getElementById("remark5").innerHTML = "Very Good!";
            } else if (total5 >= 80){
                document.getElementById("grade5").innerHTML = "A";
                document.getElementById("remark5").innerHTML ="Excellent!";
            }


            let total6 = document.getElementById("total6").innerHTML;
                if (total6 <= 0){
                document.getElementById("grade6").innerHTML = "No Result";
                document.getElementById("remark6").innerHTML = "No Result";
            } else if (total6 <= 39){
                document.getElementById("grade6").innerHTML = "F";
                document.getElementById("remark6").innerHTML = "Very Poor!";
            } else if (total6 >= 39 && total6 <= 54){
                document.getElementById("grade6").innerHTML = "E";
                document.getElementById("remark6").innerHTML = "Poor!";
            } else if (total6 >= 55 && total6 <= 59){
                document.getElementById("grade6").innerHTML = "D";
                document.getElementById("remark6").innerHTML = "Average!";
            } else if (total6 >= 60 && total6 <= 69){
                document.getElementById("grade6").innerHTML = "C";
                document.getElementById("remark6").innerHTML = "Good!";
            } else if (total6 >= 70 && total6 <= 79){
                document.getElementById("grade6").innerHTML ="B";
                document.getElementById("remark6").innerHTML = "Very Good!";
            } else if (total6 >= 80){
                document.getElementById("grade6").innerHTML = "A";
                document.getElementById("remark6").innerHTML ="Excellent!";
            }


            let total7 = document.getElementById("total7").innerHTML;
                if (total7 <= 0){
                document.getElementById("grade7").innerHTML = "No Result";
                document.getElementById("remark7").innerHTML = "No Result";
            } else if (total7 <= 39){
                document.getElementById("grade7").innerHTML = "F";
                document.getElementById("remark7").innerHTML = "Very Poor!";
            } else if (total7 >= 39 && total7 <= 54){
                document.getElementById("grade7").innerHTML = "E";
                document.getElementById("remark7").innerHTML = "Poor!";
            } else if (total7 >= 55 && total7 <= 59){
                document.getElementById("grade7").innerHTML = "D";
                document.getElementById("remark7").innerHTML = "Average!";
            } else if (total7 >= 60 && total7 <= 69){
                document.getElementById("grade7").innerHTML = "C";
                document.getElementById("remark7").innerHTML = "Good!";
            } else if (total7 >= 70 && total7 <= 79){
                document.getElementById("grade7").innerHTML ="B";
                document.getElementById("remark7").innerHTML = "Very Good!";
            } else if (total7 >= 80){
                document.getElementById("grade7").innerHTML = "A";
                document.getElementById("remark7").innerHTML ="Excellent!";
            }


            let total8 = document.getElementById("total8").innerHTML;
              if (total8 <= 0){
                document.getElementById("grade8").innerHTML = "No Result";
                document.getElementById("remark8").innerHTML = "No Result";
            } else if (total8 <= 39){
                document.getElementById("grade8").innerHTML = "F";
                document.getElementById("remark8").innerHTML = "Very Poor!";
            } else if (total8 >= 39 && total8 <= 54){
                document.getElementById("grade8").innerHTML = "E";
                document.getElementById("remark8").innerHTML = "Poor!";
            } else if (total8 >= 55 & total8 <= 59){
                document.getElementById("grade8").innerHTML = "D";
                document.getElementById("remark8").innerHTML = "Average!";
            } else if (total8 >= 60 && total8 <= 69){
                document.getElementById("grade8").innerHTML = "C";
                document.getElementById("remark8").innerHTML = "Good!";
            } else if (total8 >= 70 && total8 <= 79){
                document.getElementById("grade8").innerHTML ="B";
                document.getElementById("remark8").innerHTML = "Very Good!";
            } else if (total8 >= 80){
                document.getElementById("grade8").innerHTML = "A";
                document.getElementById("remark8").innerHTML = "Excellent!";
            }


            let total9 = document.getElementById("total9").innerHTML;
            if (total9 <= 0){
                document.getElementById("grade9").innerHTML = "No Result";
                document.getElementById("remark9").innerHTML = "No Result";
            } else if (total9 <= 39){
                document.getElementById("grade9").innerHTML = "F";
                document.getElementById("remark9").innerHTML = "Very Poor!";
            } else if (total9 >= 39 && total9 <= 54){
                document.getElementById("grade9").innerHTML = "E";
                document.getElementById("remark9").innerHTML = "Poor!";
            } else if (total9 >= 55 && total9 <= 59){
                document.getElementById("grade9").innerHTML = "D";
                document.getElementById("remark9").innerHTML = "Average!";
            } else if (total9 >= 60 && total9 <= 69){
                document.getElementById("grade9").innerHTML = "C";
                document.getElementById("remark9").innerHTML = "Good!";
            } else if (total9 >= 70 && total9 <= 79){
                document.getElementById("grade9").innerHTML ="B";
                document.getElementById("remark9").innerHTML = "Very Good!";
            } else if (total9 >= 80){
                document.getElementById("grade9").innerHTML = "A";
                document.getElementById("remark9").innerHTML = "Excellent!";
            }

            // Teacher and Principal's Remark
            let teacher = document.getElementById("teacher").value;
            document.getElementById("teacher1").value = teacher;

            let principal = document.getElementById("principal").value;
            document.getElementById("principal1").value = principal;



        }


            // Greeting
            function time(){
            let greet = document.getElementById("greet");
            let today = new Date();
            let time = today.getHours();

            if (time >= 0 && time < 12){
               document.getElementById("greet").innerText = "Good Morning.";
            }else if (time >= 12 && time <= 16) {
               document.getElementById("greet").innerText =  "Good Afternoon.";
            } else {
                 document.getElementById("greet").innerText = "Good Evening."

            }

        }
