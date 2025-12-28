let crimeRecordNames = ["Theodora Milenko", "Tinashe Benigno", "Mahalia Priyanka", "Maisy Sudhir"];

//function searchCrimeRecord(name) {
//    if (crimeRecordNames.includes(name)){
//      return `${name} has a crime record!!!`;
//    } else {
//      return `${name} has no crime record`;
//    }
//}


function searchCrimeRecord(name) {
  const hasCrime = crimeRecordNames.includes(name); // ตัว .includes(name) มันคือค่าเป็น บูลีนอยุ่แล้ว คือ จริงและไม่จริง เพราะงั้นมันสามารถยัดเข้าไปได้เลย 

  if (hasCrime) {
    return `${name} has a crime record!!!`;
  } else {
    return `${name} has no crime record`;
  }
}


//ผลลัพธ์ที่ควรได้จาก Example case
//ในกรณีที่ไม่เคยมีประวัติเกี่ยวกับอาชญากรรม
console.log(searchCrimeRecord("Dilan Sandra")); //"Dilan Sandra has no crime record"

//ในกรณีที่เคยมีประวัติเกี่ยวกับอาชญากรรม
console.log(searchCrimeRecord("Tinashe Benigno")); //"Tinashe Benigno has crime record !!!"