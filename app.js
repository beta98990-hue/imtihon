// let ism = prompt("Ismingizni kiriting ")
// let yosh = prompt("Yoshingizni kiriting ")
// if (yosh === 18) {
//     console.log(yosh + " Sizga kirish mumkin");
// } else {
//     console.log(yosh + " Sizga kirish mumkin emas");

// }


let rang = 1
switch (rang) {
    case 1:
        console.log("Qizil");
        break;
    case 2:
        console.log("Sariq");
        break;
    case 3:
        console.log("Yashil");
        break;
    default:
        console.log("bunday rang yoq");
}




for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}



let telefon = {
    ism: "Samsung",
    narx: 2500000,
    rang: " qora",
}
console.log(telefon.ism + telefon.rang + " va " + telefon.narx + " so'mga turadi ");





const yigindi = [5, 10, 15, 20]
let sum = 0;
for (let i = 0; i < yigindi.length; i++) {
    sum += yigindi[i];

}
console.log(sum);


// const parol = prompt("parolni kiriting")
// if (parol == 1234) {
//     console.log(parol + " Parol to'g'ri");
// } else {
//     console.log(parol + " Parol noto'g'ri");
// }



// let baho = prompt("Bahonizni kiriting")
//     if (baho  <= 79  ){
//         console.log("C");
        
//     }else if(baho <= 89){
//         console.log("B");
        
//     }else if (baho <= 100){
//         console.log("A");
        
//     }else if (baho <= 69){
//         console.log("F");
        
//     }else{
//         console.log("Bunday baho yoq")
//     }




    let eng_kattasi = [1, 5, 3]
    if (eng_kattasi[1] > eng_kattasi[0] && eng_kattasi[1] > eng_kattasi[2]) {
        console.log(eng_kattasi[1]);
    }




let dokon = {
    nomi: "Uzum",
    narx: 1000,
    chegirma: 20,
}
console.log(dokon.narx * dokon.chegirma / 100);




let oy = 1.1
switch (oy){
    case 1.1:
        console.log("yanvar");
        break;
    case 1.2:
        console.log("fevral");
        break;
    case 2.1:
        console.log("mart");
        break;
    case 2.2:
        console.log("aprel");
        break;
    case 2.3:
        console.log("may");
        break;
    case 3.1:
        console.log("iyun");
        break;
    case 3.2:
        console.log("iyul");
        break;
    case 3.3:
        console.log("avgust");
        break;
    case 4.1:
        console.log("sentyabr");
        break;
    case 4.2:
        console.log("oktyabr");
        break;
    case 4.3:
        console.log("noyabr");
        break;
    case 1.1:
        console.log("dekabr");
        break;
    default:
        console.log("bunday oy yoq");
}