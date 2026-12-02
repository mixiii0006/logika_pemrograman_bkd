function stringTransformation(str, operasi) {
  if (typeof str !== "string" || !Array.isArray(operasi)) return "invalid";

  let hasil = str;
  for (const o of operasi) {
    if (o === "U") hasil = hasil.toUpperCase();
    else if (o === "L") hasil = hasil.toLowerCase();
    else if (o === "R") hasil = hasil.split("").reverse().join("");
    else if (o === "D") hasil = hasil + hasil;
    else return "invalid";
  }
  return hasil;
}


console.log(stringTransformation("test", ["U"]));        
console.log(stringTransformation("test", ["L"]));    
console.log(stringTransformation("test", ["R"]));    
console.log(stringTransformation("test", ["D"]));    