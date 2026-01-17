const eixoA = document.getElementById("a");
const eixoB = document.getElementById("b");
const eixoC = document.getElementById("c");
const eixoD = document.getElementById("d");

let a = 0, b = 0, c = 0, d = 0;

function animate() {
  a += Number(eixoA.value);
  b += Number(eixoB.value);
  c += Number(eixoC.value);
  d += Number(eixoD.value);

  document.querySelector(".eixoA").style.transform = `rotate(${a}deg)`;
  document.querySelector(".eixoB").style.transform = `rotate(${Math.sin(b * 0.02) * 45}deg)`;
  document.querySelector(".eixoC").style.transform = `rotate(${c}deg)`;

  document.querySelectorAll(".eixoD").forEach(seat => {
    seat.style.transform = `rotate(${d}deg) translateX(-50%)`;
  });

  requestAnimationFrame(animate);
}

animate();
