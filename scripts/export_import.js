document.getElementById('exportButton').addEventListener('click', () => {
    exportLocalStorageToJSON('questionnaire.json');
});


const inputElement = document.getElementById('fileImport');
inputElement.accept = '.json';

inputElement.addEventListener('change', () => {
    importLocalStorageFromJSON(inputElement);
    inputElement.value = ''; // Permite escolher o mesmo ficheiro outra vez
});
