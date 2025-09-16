const app = document.getElementById("app");

    // --- поле ввода и кнопка ---
    const inputBox = document.createElement("div");

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Enter number";
    input.style.padding = "8px";
    input.style.borderRadius = "15px";
    input.style.border = "none";
    input.style.textAlign = "center";
    input.style.fontSize = "16px";

    const sendBtn = document.createElement("button");
    sendBtn.textContent = "Send";
    sendBtn.style.padding = "8px 20px";
    sendBtn.style.borderRadius = "15px";
    sendBtn.style.border = "none";
    sendBtn.style.background = "#333";
    sendBtn.style.color = "white";
    sendBtn.style.fontSize = "16px";
    sendBtn.style.cursor = "pointer";
    sendBtn.style.marginLeft = "5px";

    inputBox.appendChild(input);
    inputBox.appendChild(sendBtn);
    app.appendChild(inputBox);

    // --- блок счётчика ---
    const counterBox = document.createElement("div");
    counterBox.style.margin = "40px auto";
    counterBox.style.padding = "20px";
    counterBox.style.background = "#222";
    counterBox.style.borderRadius = "20px";
    counterBox.style.display = "inline-flex";
    counterBox.style.alignItems = "center";
    counterBox.style.gap = "20px";

    const minusBtn = document.createElement("button");
    minusBtn.textContent = "-";
    minusBtn.style.width = "40px";
    minusBtn.style.height = "40px";
    minusBtn.style.borderRadius = "50%";
    minusBtn.style.fontSize = "20px";
    minusBtn.style.cursor = "pointer";

    const number = document.createElement("div");
    number.textContent = "0";
    number.style.fontSize = "40px";
    number.style.minWidth = "50px";
    number.style.textAlign = "center";
    number.style.fontWeight = "bold";
    number.style.color = "white";

    const plusBtn = document.createElement("button");
    plusBtn.textContent = "+";
    plusBtn.style.width = "40px";
    plusBtn.style.height = "40px";
    plusBtn.style.borderRadius = "50%";
    plusBtn.style.fontSize = "20px";
    plusBtn.style.cursor = "pointer";

    counterBox.appendChild(minusBtn);
    counterBox.appendChild(number);
    counterBox.appendChild(plusBtn);
    app.appendChild(counterBox);

    // --- выбор цвета ---
    const colorBox = document.createElement("div");
    colorBox.style.marginTop = "20px";

    const label = document.createElement("label");
    label.textContent = "Select color ";
    label.style.fontSize = "20px";
    label.style.marginRight = "10px";

    const colorPicker = document.createElement("input");
    colorPicker.type = "color";
    colorPicker.style.width = "40px";
    colorPicker.style.height = "40px";
    colorPicker.style.border = "none";
    colorPicker.style.cursor = "pointer";

    colorBox.appendChild(label);
    colorBox.appendChild(colorPicker);
    app.appendChild(colorBox);

    // --- логика ---
    sendBtn.addEventListener("click", () => {
      const value = parseInt(input.value);
      if (!isNaN(value)) {
        number.textContent = value;
      }
    });

    plusBtn.addEventListener("click", () => {
      let value = parseInt(number.textContent);
      number.textContent = value + 1;
    });

    minusBtn.addEventListener("click", () => {
      let value = parseInt(number.textContent);
      number.textContent = value - 1;
    });

    colorPicker.addEventListener("input", () => {
      number.style.color = colorPicker.value;
    });

    // фон
    document.body.style.background = "black";
    document.body.style.color = "white";
    document.body.style.fontFamily = "Arial, sans-serif";
    document.body.style.textAlign = "center";
    document.body.style.marginTop = "80px";
    