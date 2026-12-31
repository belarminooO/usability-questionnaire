// Junta as respostas do questionario num objeto { chave: resposta }
function convertLocalStorageToObject() {
    const responses = {};

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);

        try {
            const data = JSON.parse(localStorage.getItem(key));

            if (isResponse(data)) {
                responses[key] = data;
            }
        } catch (e) {
            // Chave de outra aplicacao, nao e uma resposta do questionario
        }
    }

    return responses;
}


function exportLocalStorageToJSON(filename) {
    const jsonData = JSON.stringify(convertLocalStorageToObject(), null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const link = document.createElement('a');

    link.href = URL.createObjectURL(blob);
    link.download = filename || 'questionnaire.json';
    link.click();
    URL.revokeObjectURL(link.href);
}


function importLocalStorageFromJSON(inputElement) {
    const file = inputElement.files[0];

    if (!file) {
        alert('Please select a JSON file.');
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        let entries = [];

        try {
            entries = Object.entries(JSON.parse(event.target.result));
        } catch (error) {
            alert('The selected file is not a valid JSON file. Nothing was changed.');
            return;
        }

        // So depois de validar o ficheiro e que os dados atuais sao substituidos
        if (entries.length === 0 || !entries.every(([key, data]) => isResponse(data))) {
            alert('The selected file has no questionnaire responses. Nothing was changed.');
            return;
        }

        Object.keys(convertLocalStorageToObject()).forEach((key) => localStorage.removeItem(key));
        entries.forEach(([key, data]) => localStorage.setItem(key, JSON.stringify(data)));

        alert(`${entries.length} responses imported successfully.`);
    };

    reader.readAsText(file);
}
