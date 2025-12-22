/*
ให้เขียน Function ที่ชื่อว่า isPalindrome ซึ่งมีคุณสมบัติดังต่อไปนี้
รับ Parameter string เป็น String ที่เป็นคำหรือ ประโยคอะไรก็ได้
โดย Function นี้จะทำการตรวจสอบ string ที่ได้รับเข้ามาว่าเป็นคำที่สามารถอ่านจากหลังไปหน้า
หรือหน้าไปหลังแล้วมีความหมายเหมือนกันหรือไม่ คำแบบนี้เรียกว่า Palindrome

***ในกรณีที่ string เป็น Palindrome ตัว Function นี้ จะ Return ผลลัพธ์เป็น true
***ในกรณีที่ string ไม่เป็น Palindrome ตัว Function นี้ จะ Return ผลลัพธ์เป็น false
ให้เขียนโปรแกรมที่สามารถตรวจสอบ String ว่าเป็น Palindrome หรือไม่

็Hint: 1.ใช้ .split('') เพื่อแปลง String ให้กลายเป็น Array ของตัวอักษร 
2.ใช้ .reverse() เพื่อกลับลำดับของตัวอักษรใน Array 
3.ใช้ .join('') เพื่อแปลง Array กลับมาเป็น String อีกครั้ง 
4.เปรียบเทียบ String ดั้งเดิมกับ String ที่ถูก Reverse แล้ว ถ้าเหมือนกันให้ Return true ถ้าไม่เหมือนกันให้ Return false
5.ก่อนเปรียบเทียบ ควรใช้ .trim() กับค่าที่รับเข้ามา (word) เพื่อตัดช่องว่างหน้าหลังออก 

เมื่อโปรแกรมทำงานสำเร็จ ควรจะได้ผลลัพธ์แบบนี้
reviver //true
บวบ //true
deliver //false

*/


function isPalindrome(string) {
  // Start coding here
   // ตัดช่องว่างหน้าหลังออกก่อน
  const trimmedString = string.trim();

  // กลับลำดับตัวอักษร
  const reversedString = trimmedString
    .split("")
    .reverse()
    .join("");

  // เปรียบเทียบค่าเดิมกับค่าที่กลับแล้ว
  return trimmedString === reversedString;
}


//Example case
console.log(isPalindrome("reviver"));// true
console.log(isPalindrome("บวบ"));// true
console.log(isPalindrome("deliver"));// false