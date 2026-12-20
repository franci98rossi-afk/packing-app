
const home = document.getElementById("home");
const questionnaire = document.getElementById("questionnaire");

const newTrip = document.getElementById("newTrip");
const backHome = document.getElementById("backHome");
const result = document.getElementById("result");
const tripSummary = document.getElementById("tripSummary");
const packingProgress = document.getElementById("packingProgress");
const progressText = document.getElementById("progressText");
const packingListContainer = document.getElementById("packingListContainer");
const editTrip = document.getElementById("editTrip");
const completionMessage = document.getElementById("completionMessage");
const destinationSelect =
    document.getElementById("destination");

const otherDestinationField =
    document.getElementById("otherDestinationField");

const otherDestination =
    document.getElementById("otherDestination");

const resumeTrip = document.getElementById("resumeTrip");
const returnHome = document.getElementById("returnHome");
const saveStatus = document.getElementById("saveStatus");

const STORAGE_KEY = "packingApp_lastTrip";

newTrip.addEventListener("click", function () {

    if (loadTrip() !== null) {

        const confirmed = confirm(
            "Un nuovo viaggio sostituirà quello salvato " +
            "quando genererai la nuova lista. Continuare?"
        );

        if (!confirmed) {
            return;
        }

    }

    tripForm.reset();

    updateDestinationField();

    home.hidden = true;
    questionnaire.hidden = false;

});

backHome.addEventListener("click", function () {
    questionnaire.hidden = true;
    home.hidden = false;
});

const tripForm = document.getElementById("tripForm");

tripForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const trip = {
        destination: document.getElementById("destination").value,
        days: Number(document.getElementById("days").value),
        climate: document.getElementById("climate").value,
        transport: document.getElementById("transport").value,
        Crispy: document.getElementById("Crispy").value,
        destinationName: destinationSelect.value === "Altro"
        ? otherDestination.value.trim()
        : destinationSelect.value,

        activities: Array.from(
            tripForm.querySelectorAll(
                'input[name="activities"]:checked'
            ),
            checkbox => checkbox.value
        )
    };

    const packingList = generatePackingList(trip);

    showPackingList(trip, packingList);

    saveTrip(trip, packingList);
});

    function generatePackingList(trip) {

        const packingList = [];

        function addItem(name, quantity, category) {
            packingList.push({
                name: name,
                quantity: quantity,
                category: category,
                checked: false
            });
        }

        if (trip.destination === "Castello" &&
            trip.transport === "car") {
            addItem("Ghiaccetti", 1, "Per casa");
            addItem("Borse frigo", 1, "Per casa");
            addItem("Chiavi", 1, "Per casa");

        }

        if (trip.destination === "Sestriere" &&
            trip.days > 1) {
            addItem("Sapone piatti", 1, "Per casa");
            addItem("Spugne", 1, "Per casa");
            addItem("Sale", 1, "Per casa");
            addItem("Olio", 1, "Per casa");
            addItem("Caffè", 1, "Per casa");
            addItem("Pastiglie lavastoviglie", trip.days, "Per casa");
   

        }

        if (trip.destination !== "Castello"){
            addItem("Dentifricio", 1, "Igiene");
            addItem("Deodorante", 1, "Igiene");
            addItem("Pigiama", 1, "Abbigliamento");

            if (trip.days >2){
            addItem("Power bank", 1, "Tecnologia");
            addItem("Taglia unghie", 1, "Igiene");
            addItem("Infradito", 1, "Scarpe");    
            }
        }
        // Oggetti sempre presenti

        addItem("Spazzolino", 1, "Igiene");
        addItem("Caricabatterie", 1, "Tecnologia");
        addItem("Documento di identità", 1, "Documenti");
        addItem("Portafoglio", 1, "Documenti");
        addItem("Occhiali da vista", 1, "Accessori");


        // Abbigliamento in base alla durata

        addItem("Mutande", trip.days + 1, "Abbigliamento");
        addItem("Calzini", trip.days + 1, "Abbigliamento");
       
        // Abbigliamento in base al clima

        if (trip.climate === "cold") {

            addItem("Giacca North Face", 1, "Abbigliamento");
            addItem("Guanti", 1, "Accessori");
            addItem("Sciarpa", 1, "Accessori");
            addItem("Cappello", 1, "Accessori");
            addItem("Maglioni", Math.ceil(trip.days / 2), "Abbigliamento");
            addItem("Pantaloni", Math.ceil(trip.days / 3), "Abbigliamento");
            addItem("Scarpe da ginnastica", 1, "Scarpe");

            if (trip.destination !== "Sestriere"){
            addItem("Camicia", 1, "Abbigliamento");
            addItem("Stivaletti", 1, "Scarpe");
            addItem("Cappotto", 1, "Abbigliamento");
            }

        } else if (trip.climate === "mild") {

            addItem("Felpe", Math.ceil(trip.days / 3), "Abbigliamento");
            addItem("Maglioncini", Math.ceil(trip.days / 3), "Abbigliamento");
            addItem("Magliette", Math.ceil(trip.days / 2), "Abbigliamento");
            addItem("Giacca leggera", 1, "Abbigliamento");
            addItem("Scarpe da ginnastica", 1, "Scarpe");
            addItem("Scarpe da barca", 1, "Scarpe");
            addItem("Pantaloni", Math.ceil(trip.days / 3), "Abbigliamento");

        } else if (trip.climate === "hot") {

            addItem("Pantaloncini", Math.ceil(trip.days / 2), "Abbigliamento");
            addItem("Occhiali da sole", 1, "Accessori");
            addItem("Magliette", trip.days, "Abbigliamento");
            addItem("Scarpe da ginnastica", 1, "Scarpe");
            addItem("Scarpe da barca", 1, "Scarpe");
            addItem("Birckenstock", 1, "Scarpe");
            addItem("Crema solare", 1, "Igiene");
        }

        // Packing in base all'attività

        if (trip.activities.includes("ski")) {
            addItem("Guanti da sci", 1, "Sci");
            addItem("Giacca da sci", 1, "Sci");
            addItem("Scaldacollo", 1, "Sci");
            addItem("Pantaloni da sci", 1, "Sci");
            addItem("Maschera da sci", 1, "Sci");
            addItem("Casco", 1, "Sci");
            addItem("Maglia termica", trip.days, "Sci");
            addItem("Leggins termici", trip.days, "Sci");
            addItem("Pile", Math.ceil(trip.days/2), "Sci");
            addItem("Crema solare", 1, "Igiene");
        }

        if (trip.activities.includes("beach")) {
            addItem("Costume", Math.ceil(trip.days / 2), "Mare");
            addItem("Telo mare", 1, "Mare");
            addItem("Maschera", 1, "Mare");
            addItem("Infradito", 1, "Mare");
            addItem("Scarpe da scoglio", 1, "Mare");
            addItem("Crema solare", 1, "Igiene");
        }

        if (trip.activities.includes("trekking")) {
            addItem("Scarpe da trekking", 1, "Trekking");
            addItem("Shell antivento", 1, "Trekking");
            addItem("Pantaloni da trekking", 1, "Trekking")
            addItem("Maglie da trekking", 2, "Trekking")
            addItem("Acqua", 1, "Trekking");
            addItem("Snack", 1, "Trekking");
            addItem("Calzini da trekking", 2, "Trekking");
            if (trip.climate === "cold"){
                addItem("Ramponcini", 1, "Trekking")
            }
        }

        if (trip.activities.includes("running")) {
            addItem("Scarpe da corsa", 1, "Corsa");
            addItem("Giacca da corsa", 1, "Corsa");
            addItem("Calze da corsa", 1, "Corsa");
            addItem("Maglietta da corsa", 1, "Corsa");
            addItem("Pantaloni da corsa", 1, "Corsa");
        }

        if (trip.activities.includes("diving") && trip.transport !== "plane") {
            addItem("Maschera", 1, "Sub");
            addItem("Muta", 1, "Sub");
            addItem("Pinne", 1, "Sub");
            addItem("Gav", 1, "Sub");
        }

        // Packing in base al mezzo di trasporto

        if (trip.transport === "plane") {

            addItem("Passaporto", 1, "Documenti");
            addItem("Carta d'imbarco", 1, "Documenti");
            addItem("Liquidi da 100ml", 1, "Igiene");
            

        } else if (trip.transport === "train") {

            addItem("Biglietto", 1, "Documenti");
        
        } else if (trip.transport === "boat") {

            addItem("Biglietto", 1, "Documenti");  

        } else if (trip.transport === "bus") {

            addItem("Biglietto", 1, "Documenti");  

        } else if (trip.transport === "car") {

            addItem("Acqua", 1, "Per il viaggio");
            addItem("Snacks", 1, "Per il viaggio");
        }

        // Packing in base a se c'è crispy

        if (trip.Crispy === "yes") {
            addItem("Crocchette", 1, "Crispy");
            addItem("Ciotolina", 1, "Crispy");
            addItem("Acqua", 1, "Crispy");
            addItem("Libretto sanitario", 1, "Crispy");
            addItem("Antiparassitario?", 1, "Crispy");
            addItem("Premietti", 1, "Crispy");
        }
        return packingList;

    

    }


    function showPackingList(trip, packingList) {       

        tripSummary.textContent =
            `La tua valigia per ${trip.destinationName} - ${trip.days} giorni`;

        packingListContainer.replaceChildren();

        const categories = [
            ...new Set(packingList.map(item => item.category))
        ];

        for (const category of categories) {

            const heading = document.createElement("h3");
            heading.textContent = category;

            packingListContainer.appendChild(heading);

            const list = document.createElement("ul");

            const items = packingList.filter(
                item => item.category === category
            );

            for (const item of items) {

                const listItem = document.createElement("li");

                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";

                checkbox.checked = Boolean(item.checked);

                checkbox.addEventListener("change", function () {

                item.checked = checkbox.checked;
                saveTrip(trip, packingList);
                });

    saveTrip(trip, packingList);

                const label = document.createElement("label");

                const text = document.createElement("span");
                text.textContent = `${item.quantity} × ${item.name}`;

                label.append(checkbox, text);
                listItem.appendChild(label);
                list.appendChild(listItem);

            }

            packingListContainer.appendChild(list);

        }

        questionnaire.hidden = true;
        result.hidden = false;

    }

    function updateProgress() {

        const total = packingListContainer.querySelectorAll(
            'input[type="checkbox"]'
        ).length;

        const completed = packingListContainer.querySelectorAll(
            'input[type="checkbox"]:checked'
        ).length;

        const percentage = total > 0
            ? Math.round(completed / total * 100)
            : 0;

        packingProgress.max = Math.max(total, 1);
        packingProgress.value = completed;

        progressText.textContent =
            `${completed} di ${total} voci completate (${percentage}%)`;

        if (completed === total && total > 0) {
            completionMessage.textContent =
                "Bravissimo, hai preso tutto! \nBuon viaggio amore❤️";

            completionMessage.hidden = false;

        } else {
            completionMessage.hidden = true;
        }
    }
packingListContainer.addEventListener("change", updateProgress);

editTrip.addEventListener("click", function () {
    result.hidden = true;
    questionnaire.hidden = false;
});

function updateDestinationField() {

    const isOther = destinationSelect.value === "Altro";

    otherDestinationField.hidden = !isOther;

    otherDestination.required = isOther;

    otherDestination.disabled = !isOther;
}

destinationSelect.addEventListener(
    "change", updateDestinationField
);

updateDestinationField();
const daysInput = document.getElementById("days");

const minusDays = document.getElementById("minusDays");
const plusDays = document.getElementById("plusDays");

minusDays.addEventListener("click", function () {
    daysInput.stepDown();
});

plusDays.addEventListener("click", function () {
    daysInput.stepUp();
});

function saveTrip(trip, packingList) {

    const data = {
        trip: trip,
        packingList: packingList
    };

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(data)
        );

        resumeTrip.hidden = false;

        saveStatus.textContent = "✓ Viaggio salvato automaticamente";

    } catch (error) {
        saveStatus.textContent = "Impossibile salvare il viaggio";
        console.error(error);
    }
}

function loadTrip() {

    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        return savedData ? JSON.parse(savedData) : null;

    } catch (error) {
        console.error(error);
        return null;
    }

}

resumeTrip.addEventListener("click", function () {

    const savedData = loadTrip();

    if (savedData) {

        restoreQuestionnaire(savedData.trip);

        home.hidden = true;

        showPackingList(
            savedData.trip,
            savedData.packingList
        );

        saveStatus.textContent =
            "✓ Viaggio salvato automaticamente";

    }

});

function restoreQuestionnaire(trip) {

    destinationSelect.value = trip.destination;

    otherDestination.value =
        trip.destination === "Altro"
            ? trip.destinationName
            : "";

    updateDestinationField();

    daysInput.value = trip.days;

    document.getElementById("climate").value =
        trip.climate;

    document.getElementById("transport").value =
        trip.transport;

    const activities = document.querySelectorAll(
        'input[name="activities"]'
    );

    activities.forEach(function (checkbox) {

        checkbox.checked =
            trip.activities.includes(checkbox.value);

    });

}

returnHome.addEventListener("click", function () {

    result.hidden = true;
    questionnaire.hidden = true;
    home.hidden = false;

});

resumeTrip.hidden = loadTrip() === null;
