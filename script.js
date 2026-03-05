const names = ["Garfield", "Odie", "Nermal", "Pooky", "Jon"];
const selectBox = document.getElementById('charSelect');
const imageTag = document.getElementById('displayImg');

names.forEach(name => {
    let option = document.createElement('option');
    option.value = name.toLowerCase();
    option.textContent = name;
    selectBox.appendChild(option);
});

selectBox.addEventListener('change', function() {
    const selectedValue = this.value;
    if (selectedValue) {
        imageTag.src = `images/${selectedValue}.jpg`;
        imageTag.style.display = 'block';
    } else {
        imageTag.style.display = 'none';
    }
});