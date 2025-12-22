/*สมมุติว่าเรามี Array ชื่อcrimeRecordNames เป็น Array ที่บรรจุชื่อบุคคลที่มีประวัติอาชญากรรม
ให้เขียน Function ที่ชื่อว่า searchCrimeRecord ซึ่งมีคุณสมบัติต่อไปนี้
รับ Parameter ชื่อ name ซึ่งเป็น String
ถ้าชื่อคนที่เข้าเมือง มีประวัติอาชญากรรม โปรแกรมควรจะแสดงผลลัพธ์ออกมาทางหน้าจอว่าเป็นข้อความว่า “<ชื่อ> has a crime record!!!”
ถ้าชื่อคนที่เข้าเมือง ไม่มีประวัติอาชญากรรม โปรแกรมควรจะแสดงผลลัพธ์ออกมาทางหน้าจอว่าเป็นข้อความว่า “<ชื่อ> has no crime record.”

Hint: ใช้ .includes() เพื่อตรวจสอบว่า Array crimeRecordNames มีชื่อที่รับเข้ามาหรือไม่ 
สร้างฟังก์ชัน searchCrimeRecord(name) ที่รับพารามิเตอร์เป็นชื่อ
ภายในฟังก์ชัน ให้ใช้เงื่อนไข if...else เพื่อแสดงข้อความต่างกันตามว่าชื่อนั้นอยู่ใน crimeRecordNames หรือไม่ ทบทวนวิธีการใช้งาน Template Literal (${})
*/

let crimeRecordNames = ["Theodora Milenko", "Tinashe Benigno", "Mahalia Priyanka", "Maisy Sudhir"];

function searchCrimeRecord(name) {
  // Start coding here
  if (crimeRecordNames.includes(name)) {
   return `${name} has crime record !!!` ;
  } else {
    return `${name} has no crime record` ; }

}

//test cases
//ผลลัพธ์ที่ควรได้จาก Example case
//ในกรณีที่ไม่เคยมีประวัติเกี่ยวกับอาชญากรรม
console.log(searchCrimeRecord("Dilan Sandra")); //"Dilan Sandra has no crime record"

//ในกรณีที่เคยมีประวัติเกี่ยวกับอาชญากรรม
console.log(searchCrimeRecord("Tinashe Benigno")); //"Tinashe Benigno has crime record !!!"