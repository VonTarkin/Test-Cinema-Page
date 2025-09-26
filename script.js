window.onload = function() {
    let leftSeats = document.getElementsByClassName("seats-left")[0];
    let centerSeats = document.getElementsByClassName("seats-center")[0];
    let rightSeats = document.getElementsByClassName("seats-right")[0];

    generateSeats(5, 10, leftSeats, 0);
    generateSeats(10, 10, centerSeats, 5);
    generateSeats(5, 10, rightSeats, 15);

    let seatButtons = this.document.getElementsByClassName('seat-button');
    let seatTallyButton = this.document.getElementsByClassName('selected-seats-button')[0];
    let selectedCount = 0;
    
    seatTallyButton.style.opacity = 0;
    seatTallyButton.style.visibility = 'hidden';

    Array.from(seatButtons).forEach(button => {
        button.addEventListener('click', () => {
            // Toggle dla klasy 'selected'
            button.classList.toggle('selected');

            // Zmieniamy liczbę wybranych miejsc
            if (button.classList.contains('selected')) {
                selectedCount++;
            } else {
                selectedCount--;
            }

            // Zmieniamy tekst przycisku
            seatTallyButton.textContent = `Pay for ${selectedCount} seats`;

            // Zmieniamy widoczność przycisku
            if (selectedCount === 0) {
                // Ukrywanie przycisku (płynnie)
                seatTallyButton.style.opacity = 0;
                seatTallyButton.style.visibility = 'hidden';
            } else {
                // Pokazywanie przycisku (płynnie)
                seatTallyButton.style.opacity = 1;
                seatTallyButton.style.visibility = 'visible';
            }
        });
    });
}  

function generateSeats(columns, rows, seatsDiv, offset = 0) {
    for (let j = 0; j < rows; j++) {
        for (let i = 1 + offset; i <= columns + offset; i++) {
            let seat = document.createElement("button");
            seat.classList.add('seat-button');
            let letter = String.fromCharCode(65 + j);
            seat.textContent = i + letter;
            seatsDiv.append(seat);
        }
    }
}