function uppercase(){
    let element = document.getElementById('fullname');
    element.value = element.value.toUpperCase();
}
function checkPhone(){
    let phone = document.getElementById('phone').value;
    let phonePattern = /^\d{10}$/;
    if(!phonePattern.test(phone)){
        alert("Please enter a valid 10-digit phone number.");
        document.getElementById('phone').value = '';
    }
}