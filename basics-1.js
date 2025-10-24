//โปรแกรมตัดเกรด A B C คะแนนเต็ม 30
//คะแนนมากกว่า 25 ได้ A
//คะแนนมากกว่า 15 ได้ B
//คะแนนมากกว่า 5 ได้ C 
if (score > 25) {
  console.log("เกรด A");
} else if (score > 15) {
  console.log("เกรด B");
} else if (score > 5) {
  console.log("เกรด C");
} else {
  console.log("ตก (F)");
}