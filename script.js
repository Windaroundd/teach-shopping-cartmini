const increase = Array.from(document.getElementsByClassName("increase"));

const decrease = Array.from(document.getElementsByClassName("decrease"));

const qualityInputs = Array.from(
  document.getElementsByClassName("quantity-input")
);

console.log(qualityInputs);

increase.forEach((item) => {
  item.addEventListener("click", () => {
    const id = item.dataset.id;
    const index = qualityInputs.findIndex((item) => item.dataset.id === id);
    let value = Number(qualityInputs[index].value);
    console.log(value);
    value++;
    qualityInputs[index].value = value;
  });
});

decrease.forEach((item) => {
  item.addEventListener("click", () => {
    const id = item.dataset.id;
    const index = qualityInputs.findIndex((item) => item.dataset.id === id);
    let value = Number(qualityInputs[index].value);
    console.log(value);
    if (value < 2) return;
    value--;

    qualityInputs[index].value = value;
  });
});
