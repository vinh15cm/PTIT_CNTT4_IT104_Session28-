function askForPhoneNumber(callback){
    let phoneNumber
    console.log("Anh goi cho Duy xin so dien thoai cua Nhung");
    console.log("Anh doi minh ti , minh tim so");
    setTimeout(()=>{
        console.log("Tim thay so roi");
        phoneNumber=12345678
        callback(phoneNumber)
    },3000)
    
}
function proccessPhoneNumber(sdt) {
    console.log(`anh goi cho Nhung theo so :${sdt}`);
    
}
askForPhoneNumber(proccessPhoneNumber)