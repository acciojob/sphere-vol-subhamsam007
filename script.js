function volume_sphere(event) {
  if (event) {
    event.preventDefault();
  }

  const radiusInput = document.getElementById("radius");
  const volumeInput = document.getElementById("volume");

  const rawValue = radiusInput.value.trim();
  const radius = Number(rawValue);

  if (rawValue === "" || Number.isNaN(radius) || radius < 0) {
    volumeInput.value = "NaN";
    return false;
  }

  const volume = (4 / 3) * Math.PI * Math.pow(radius, 3);
  volumeInput.value = volume.toFixed(4);
  return false;
}

window.onload = function () {
  const form = document.getElementById("MyForm");
  if (form) {
    form.onsubmit = volume_sphere;
  }
};

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
