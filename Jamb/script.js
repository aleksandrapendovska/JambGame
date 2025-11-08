document.body.style.backgroundImage = "url('images/bg.jpg')";
function sumColumns() {
    const sums = Array(6).fill(0);
    const sums1 = Array(6).fill(0);
    const sums2 = Array(6).fill(0);
    let totalSum = 0;
    let totalSum1 = 0;
    let totalSum2 = 0;
    let celosnaSuma = 0;
    let konecnaSuma = 0;

    for (let i = 1; i <= 6; i++) {
        for (let j = 1; j <= 6; j++) {
            const input = document.getElementById(`input${j}-${i}`);
            const value = parseFloat(input.value) || 0;
            sums[j - 1] += value;
        }
    }

    for (let j = 1; j <= 6; j++) {
        const sumCell = document.getElementById(`sum-${j}`);
        if (sums[j - 1] >= 60) {
            sums[j - 1] += 30;
        }
        sumCell.textContent = sums[j - 1];
    }

    for (let i = 1; i <= 6; i++) {
        const valueOfOne = parseFloat(document.getElementById(`input${i}-1`).value);
        const plusValue = parseFloat(document.getElementById(`plus-${i}`).value) || 0;
        const minusValue = parseFloat(document.getElementById(`minus-${i}`).value) || 0;
        const diff = plusValue - minusValue;
        sums1[i - 1] = diff * valueOfOne;
    }

    for (let j = 1; j <= 6; j++) {
        const sumCell1 = document.getElementById(`sum1-${j}`);
        if (sums1[j - 1] >= 60) {
            sums1[j - 1] += 30;
        }
        sumCell1.textContent = sums1[j - 1];
    }

    for (let j = 1; j <= 6; j++) {
        for (let i = 1; i <= 5; i++) {
            const input = document.getElementById(`b${j}-${i}`);
            const value = parseFloat(input.value) || 0;
            sums2[j - 1] += value;
        }
    }

    for (let j = 1; j <= 6; j++) {
        const sumCell2 = document.getElementById(`sum2-${j}`);
        sumCell2.textContent = sums2[j - 1];
    }

    for (let i = 1; i <= 6; i++) {
        const input = document.getElementById(`sum-${i}`);
        const value = parseFloat(input.innerText) || 0;
        totalSum += value;
    }

    document.getElementById('Suma').innerText = totalSum;

    for (let i = 1; i <= 6; i++) {
        const input = document.getElementById(`sum1-${i}`);
        const value = parseFloat(input.innerText) || 0;
        totalSum1 += value;
    }

    document.getElementById('Suma1').innerText = totalSum1;

    for (let i = 1; i <= 6; i++) {
        const input = document.getElementById(`sum2-${i}`);
        const value = parseFloat(input.innerText) || 0;
        totalSum2 += value;
    }

    document.getElementById('Suma2').innerText = totalSum2;


    celosnaSuma = totalSum + totalSum1 + totalSum2;
    document.getElementById('celosnaSuma').innerText = celosnaSuma;


    const zvezdaInput = document.querySelector('#inputZvezda input');
    const vkupnoZvezdiElement = document.getElementById('vkupnoZvezdi');

    const value = parseFloat(zvezdaInput.value);
    var result = value * 50;

    vkupnoZvezdiElement.textContent = isNaN(result) ? 0 : result;

    konecnaSuma = celosnaSuma + result;
    document.getElementById('finalResult').innerText = konecnaSuma;
}

const heldDice = [false, false, false, false, false, false];

const diceValues = [1, 1, 1, 1, 1, 1];

function toggleHold(index) {
    heldDice[index] = !heldDice[index]; 
    const diceImg = document.getElementById(`dice-img${index+1}`);
    diceImg.style.border = heldDice[index] ? "2px solid red" : "none";
}

function rollDice() {
    for (let i = 0; i < 6; i++) {
        if (!heldDice[i]) { 
            diceValues[i] = Math.floor(Math.random() * 6) + 1; 
            document.getElementById(`dice-img${i+1}`).src = `images/dice-${diceValues[i]}.png`;
        }
    }
}