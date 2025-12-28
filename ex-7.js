function isPalindrome(string) {
  string = string.trim();
  // (ตัดช่องว่างหัว–ท้ายของ string เผื่อมีการพิมพ์เว้นวรรคเข้ามา)

  const original = string;
  // (เก็บค่า string เดิมไว้ เพื่อใช้เปรียบเทียบทีหลัง)

  const reversed = string
    .split("")       
    // (แปลง string ให้กลายเป็น array ของตัวอักษร)
    .reverse()       
    // (สลับลำดับตัวอักษรใน array จากหลังมาหน้า)
    .join("");       
    // (รวม array กลับมาเป็น string อีกครั้ง)

  return original === reversed;
  // (เปรียบเทียบ string เดิมกับ string ที่กลับด้าน
  //  ถ้าเหมือนกัน → true = Palindrome
  //  ถ้าไม่เหมือน → false)
}


//Example case
console.log(isPalindrome("reviver"));// true
console.log(isPalindrome("บวบ"));// true
console.log(isPalindrome("deliver"));// false