// Control Flow - Control Statement
//1. Selection/Condition/Decision เลือกทํา คือ พิสูจน์ก่อนทํา
//พิสูจน์ครั้งเดียว จริงทํา เท็จไม่ทํา if
let data1 = 10;
if(data1 > 20 || data1 < 50) {
    console.log('Wow...')
}

//พิสูจน์ครั้งเดียว จริงทํา เท็จก็ทํา if-else
let data2 = 55
if(data2 % 10 >= 5){
    console.log('Wow...')
}else{
    console.log('Not Wow...')
}

//พิสูจน์หลายครั้ง if-else-if, switch-case
let score = 15
if(score >= 80){
    console.log('A')
}else if(score >= 70){
    console.log('B')
}else if(score >= 60){
    console.log('C')
}else if(score >= 50){
    console.log('D')
}else{
    console.log('F')
}

let data4 = 1115
switch(data4) {
    case 191:
        console.log('โทรหาตํารวจ');
        break;
    case 1112:
        console.log('โทรสั่งพิซซ่า');
        break;
    case 1115:
        console.log('โทรสั่งเคเอฟซี');
        break;
    case 1170:
        console.log('โทรหา จส.100');
        break;
    default:
        console.log('ไม่รู้จักเบอร์นี้');
}
//------------------------------------------------------------
//2. Repetition/Looping
//รู้จํานวนครั้งในการทําซํ้า หรือ ไม่รู้จํานวน for, while, do-while

let i = 1
while(i <= 10) {
    //console.log(`SAU...`)
    //console.log(i + i + ' SAU...')
    console.log(`SAU... ${i}`) //` backtick Alt + 9 + 6
    i++ //++i, i++, i += 1
}
//-------------------------------------------------------------
console.log('+++++++++++++++++++++++++++++++++++++')
let j = 1
do {
    console.log(`SAU... ${j}`)
    j++
}while(j <= 5)
//-------------------------------------------------------------
console.log('+++++++++++++++++++++++++++++++++++++')
for(let k = 1; k <= 5; k = k + 1) {
    console.log(`${k} SAU`) //backtick Alt + 9 + 6
}