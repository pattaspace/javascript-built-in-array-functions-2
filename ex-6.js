const carCollection = ["toyota", "fiat", "honda", "bmw"]; // (Array เก็บรายชื่อยี่ห้อรถ เริ่มต้นมี 4 ยี่ห้อ)

function updateCarCollection(carBrand) {
  carBrand = carBrand.toLowerCase(); // (แปลงชื่อยี่ห้อที่รับเข้ามาให้เป็นตัวพิมพ์เล็ก เพื่อให้เทียบกับข้อมูลใน array ได้ตรงกัน)

  if (carCollection.includes(carBrand)) {  // (ตรวจสอบว่า carBrand มีอยู่ใน carCollection แล้วหรือยัง)
    const position = carCollection.indexOf(carBrand) + 1;  // (หา index ของยี่ห้อรถใน array และ +1 เพราะตำแหน่งของคนเริ่มนับจาก 1 ไม่ใช่ 0)
    return `${carBrand} has already existed in the ${position} position of car collection.`; // (ถ้ามีอยู่แล้ว ส่งข้อความบอกชื่อยี่ห้อและตำแหน่งที่อยู่)
  } else {
    carCollection.push(carBrand); // (ถ้ายังไม่มี เพิ่มยี่ห้อรถใหม่เข้าไปท้าย array)
    return `new car collection is : ${carCollection.join(",")}.`;  // (แสดงรายการรถทั้งหมด โดยแปลง array เป็น string คั่นด้วยเครื่องหมาย ,)
  }
}

//

//ผลลัพธ์ที่ควรได้จาก Example case
//ในกรณีที่ยังไม่มียี่ห้อรถใน carCollection
console.log(updateCarCollection("audi")); //new car collection is : toyota,fiat,honda,bmw,audi.

//ในกรณีที่มียี่ห้อรถใน carCollection
console.log(updateCarCollection("toyota")); //toyota has already existed in the 1 position of car collection.