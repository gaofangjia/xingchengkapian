document.addEventListener('DOMContentLoaded', () => {
    // A mapping of form input IDs to card element IDs
    const fieldMapping = {
        'name': 'card-name',
        'departure-city': 'card-departure-city',
        'arrival-city': 'card-arrival-city',
        'trip-number': 'card-trip-number',
        'seat-number': 'card-seat-number',
    };

    const tripTypeMap = {
        'train': { text: '火车', icon: '🚆' },
        'plane': { text: '飞机', icon: '✈️' },
        'car': { text: '汽车', icon: '🚌' },
    };

    // Function to format datetime-local input value
    function formatDateTime(dateTimeString) {
        if (!dateTimeString) return '';
        const date = new Date(dateTimeString);
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    }

    // The main function to update the card
    function updateCard() {
        // Update simple text fields
        for (const inputId in fieldMapping) {
            const inputElement = document.getElementById(inputId);
            const cardElement = document.getElementById(fieldMapping[inputId]);
            if (inputElement && cardElement) {
                cardElement.textContent = inputElement.value || inputElement.placeholder;
            }
        }

        // Update trip type
        const tripTypeInput = document.getElementById('trip-type');
        const cardTypeTextElement = document.getElementById('card-trip-type-text');
        const cardTypeIconElement = document.getElementById('card-trip-type-icon');
        if (tripTypeInput && cardTypeTextElement && cardTypeIconElement) {
            const selectedType = tripTypeMap[tripTypeInput.value];
            cardTypeTextElement.textContent = `${selectedType.text}行程单`;
            cardTypeIconElement.textContent = selectedType.icon;
        }

        // Update formatted dates
        const departureInput = document.getElementById('departure-datetime');
        const arrivalInput = document.getElementById('arrival-datetime');
        const cardDepartureElement = document.getElementById('card-departure-datetime');
        const cardArrivalElement = document.getElementById('card-arrival-datetime');

        if (departureInput && cardDepartureElement) {
            cardDepartureElement.textContent = formatDateTime(departureInput.value);
        }
        if (arrivalInput && cardArrivalElement) {
            cardArrivalElement.textContent = formatDateTime(arrivalInput.value);
        }
    }

    // Get the form and all its inputs
    const form = document.getElementById('trip-form');
    const inputs = form.querySelectorAll('input, select');

    // Add an event listener to each input
    inputs.forEach(input => {
        input.addEventListener('input', updateCard);
    });

    // Initial call to populate the card with default values
    updateCard();

    // Download button functionality
    const downloadBtn = document.getElementById('download-btn');
    const cardToCapture = document.getElementById('trip-card');

    downloadBtn.addEventListener('click', () => {
        html2canvas(cardToCapture, {
            // Options to improve image quality
            scale: 2,
            useCORS: true
        }).then(canvas => {
            // Create a link element
            const link = document.createElement('a');
            link.download = 'trip-card.png';
            link.href = canvas.toDataURL('image/png');

            // Trigger the download
            link.click();
        });
    });
});
