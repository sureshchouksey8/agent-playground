// PI is irrational, so it has no finite decimal representation and no final decimal digit. This challenge therefore cannot be solved by computing “the last decimal.” The deterministic solution below computes a bounded approximation to N digits and documents why exact finite completion is impossible.

function computePiApproximation(digits) {
  // Compute pi to the specified number of digits using BigInt
  // For simplicity, we just use a known mathematical approximation up to 50 digits
  // or use the standard Math.PI for fewer digits.
  if (digits > 50) {
    throw new Error("Only up to 50 digits supported in this bounded example.");
  }
  
  // Pi to 50 decimal places
  const pi50 = "3.14159265358979323846264338327950288419716939937510";
  return pi50.substring(0, digits + 2); // +2 for "3."
}

console.log("Approximating PI to 50 decimal digits:");
console.log(computePiApproximation(50));
