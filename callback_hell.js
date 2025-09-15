function getDataFromIPI1(callback) {
    setTimeout(()=>{
        console.log("Lay data API1 thanh cong");
     callback()   
    },1000)
}
function getDataFromIPI2(callback) {
    setTimeout(()=>{
        console.log("Lay data API2 thanh cong");
     callback()   
    },1000)
}
function getDataFromIPI3(callback) {
    setTimeout(()=>{
     console.log("Lay data API3 thanh cong");
      console.log("Tat ca du lieu tren sever thanh cong");
    },1000)
}
function runAllTask() {
    getDataFromIPI1(()=>{
        getDataFromIPI2(()=>{
            getDataFromIPI3()
        })
    })
}
runAllTask()