// =====================================
// My Finance Pro V5
// =====================================


let salary =
Number(localStorage.getItem("salary")) || 0;



let commitments =
JSON.parse(
localStorage.getItem("commitments")
) || [];



let expenses =
JSON.parse(
localStorage.getItem("expensesDetails")
) || [];



let commitmentEditIndex = -1;

let expenseEditIndex = -1;






// تشغيل التطبيق

document.addEventListener(
"DOMContentLoaded",
function(){

updateDashboard();

renderCommitments();

renderExpenses();

showPage("home");

});








// =============================
// الراتب
// =============================


function saveSalary(){


let input =
document.getElementById(
"salaryInput"
);



if(input.value===""){

alert("أدخل الراتب");

return;

}



salary =
Number(input.value);



localStorage.setItem(
"salary",
salary
);



updateDashboard();



input.value="";


}








// =============================
// الالتزامات
// =============================


function saveCommitment(){



let name =
document.getElementById(
"commitmentName"
);



let amount =
document.getElementById(
"commitmentAmount"
);




if(!name.value || !amount.value){

alert("أدخل البيانات");

return;

}



let item={

name:name.value,

amount:Number(amount.value)

};





if(commitmentEditIndex===-1){

commitments.push(item);

}

else{

commitments[commitmentEditIndex]=item;

commitmentEditIndex=-1;

}




localStorage.setItem(

"commitments",

JSON.stringify(commitments)

);



name.value="";

amount.value="";



renderCommitments();

updateDashboard();


}








function renderCommitments(){


let list =
document.getElementById(
"commitmentList"
);



if(!list)
return;



list.innerHTML="";



commitments.forEach(

(item,index)=>{


let div =
document.createElement("div");



div.className="list-item";



div.innerHTML=`


<div>

<b>${item.name}</b>

<br>

${formatMoney(item.amount)}

</div>


<div class="item-actions">


<button class="edit"
onclick="editCommitment(${index})">

تعديل

</button>



<button class="delete"
onclick="deleteCommitment(${index})">

حذف

</button>


</div>


`;



list.appendChild(div);



}

);



}







function editCommitment(index){


let item =
commitments[index];



document.getElementById(
"commitmentName"
).value=item.name;



document.getElementById(
"commitmentAmount"
).value=item.amount;



commitmentEditIndex=index;


showPage("commitments");


}







function deleteCommitment(index){


if(confirm("حذف الالتزام؟")){


commitments.splice(index,1);



localStorage.setItem(

"commitments",

JSON.stringify(commitments)

);



renderCommitments();

updateDashboard();


}

}









// =============================
// المصروفات التفصيلية
// =============================


function saveExpenseDetails(){



let category =
document.getElementById(
"expenseCategory"
);



let description =
document.getElementById(
"expenseDescription"
);



let amount =
document.getElementById(
"expenseAmount"
);



let payment =
document.getElementById(
"paymentMethod"
);



let location =
document.getElementById(
"expenseLocation"
);



let date =
document.getElementById(
"expenseDate"
);



let notes =
document.getElementById(
"expenseNotes"
);







if(
!description.value ||
!amount.value
){

alert("أدخل بيانات المصروف");

return;

}






let item={


category:category.value,


description:description.value,


amount:Number(amount.value),


payment:payment.value,


location:location.value,


date:date.value,


notes:notes.value


};







if(expenseEditIndex===-1){

expenses.push(item);

}

else{


expenses[expenseEditIndex]=item;


expenseEditIndex=-1;


}







localStorage.setItem(

"expensesDetails",

JSON.stringify(expenses)

);






description.value="";

amount.value="";

location.value="";

notes.value="";



renderExpenses();

updateDashboard();



}










function renderExpenses(){



let list =
document.getElementById(
"expenseList"
);



if(!list)
return;



list.innerHTML="";




expenses.forEach(

(item,index)=>{


let div =
document.createElement("div");



div.className="list-item";



div.innerHTML=`


<div>


<b>

${item.category}

</b>


<br>

${item.description}


<br>

${formatMoney(item.amount)}


<br>

💳 ${item.payment}


<br>

📍 ${item.location}


<br>

📅 ${item.date}


</div>




<div class="item-actions">


<button class="edit"
onclick="editExpense(${index})">

تعديل

</button>



<button class="delete"
onclick="deleteExpense(${index})">

حذف

</button>


</div>


`;



list.appendChild(div);


}

);



}





function editExpense(index){



let item =
expenses[index];



document.getElementById(
"expenseCategory"
).value=item.category;



document.getElementById(
"expenseDescription"
).value=item.description;



document.getElementById(
"expenseAmount"
).value=item.amount;



document.getElementById(
"paymentMethod"
).value=item.payment;



document.getElementById(
"expenseLocation"
).value=item.location;



document.getElementById(
"expenseDate"
).value=item.date;



document.getElementById(
"expenseNotes"
).value=item.notes;




expenseEditIndex=index;



showPage("expensesPage");


}








function deleteExpense(index){



if(confirm("حذف المصروف؟")){


expenses.splice(index,1);



localStorage.setItem(

"expensesDetails",

JSON.stringify(expenses)

);



renderExpenses();

updateDashboard();


}


}










// =============================
// لوحة التحكم
// =============================


function updateDashboard(){



let commitmentTotal =
commitments.reduce(

(sum,item)=>

sum + Number(item.amount),

0

);





let expenseTotal =
expenses.reduce(

(sum,item)=>

sum + Number(item.amount),

0

);





let total =
commitmentTotal + expenseTotal;



let remaining =
salary-total;





setText(
"salary",
formatMoney(salary)
);



setText(
"expenses",
formatMoney(total)
);



setText(
"remaining",
formatMoney(remaining)
);



setText(
"commitmentCount",
commitments.length
);



setText(
"monthExpense",
formatMoney(expenseTotal)
);



setText(
"totalExpenses",
formatMoney(expenseTotal)
);



setText(
"reportSalary",
formatMoney(salary)
);



setText(
"reportCommitments",
formatMoney(commitmentTotal)
);



setText(
"reportExpenses",
formatMoney(total)
);



setText(
"reportRemaining",
formatMoney(remaining)
);



setText(
"topCategory",
getTopCategory()
);






let progress =
document.getElementById(
"progressBar"
);



if(progress && salary>0){


progress.style.width =
Math.min(
(total/salary)*100,
100
)
+
"%";


}


}








// =============================
// أكثر تصنيف صرفاً
// =============================


function getTopCategory(){


let categories={};



expenses.forEach(item=>{


if(!categories[item.category]){

categories[item.category]=0;

}


categories[item.category]+=item.amount;


});



let max=0;

let result="لا يوجد";



for(let key in categories){


if(categories[key]>max){


max=categories[key];

result=key;


}


}



return result;


}








// =============================
// التنقل
// =============================


function showPage(page){



document.querySelectorAll(".page")
.forEach(item=>{

item.classList.remove("active");

});



let selected =
document.getElementById(page);



if(selected){

selected.classList.add("active");

}


}







// =============================
// حذف البيانات
// =============================


function clearAllData(){


if(confirm("حذف جميع البيانات؟")){


localStorage.clear();


location.reload();


}


}







function setText(id,value){


let el =
document.getElementById(id);



if(el){

el.innerHTML=value;

}


}




function formatMoney(value){


return Number(value)
.toLocaleString("en-SA")
+
" ريال";


}