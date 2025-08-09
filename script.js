const button = document.getElementById('button-locked');
const secretInfos = document.getElementById('secret-infos');

const buttonTools = document.getElementById('button-tools');
const outilsSecrets = document.getElementById('outils-secrets');
const iconeBtnTools = document.querySelector('#button-tools i');

console.log(iconeBtnTools);


function toggleSecretMessage() {
    if (secretInfos.style.display === 'none') {
        secretInfos.style.display = 'block';
        button.style.backgroundColor = 'gold';
        button.innerHTML = '<i class="fa-solid fa-key"></i>';
    }
    else {
        secretInfos.style.display = 'none';
        button.innerHTML = '<i class="fa-solid fa-lock"></i>';
        button.style.backgroundColor = 'pink';
    }
}

    button.addEventListener('click', toggleSecretMessage);

    buttonTools.addEventListener('click', function() {
    outilsSecrets.classList.toggle('hidden');

    if (outilsSecrets.classList.contains('hidden')) {
        // Qd c'est caché, on veut l'icône 'oeil'
        iconeBtnTools.classList.replace('fa-face-grin-beam', 'fa-eye');
      } else {
        // Qd c'est visible, on veut l'icône 'smiley funny'
        iconeBtnTools.classList.replace('fa-eye', 'fa-face-grin-beam');
      }

    });



//<i class="fa-solid fa-key"></i>
//<i class="fa-solid fa-face-grin-beam"></i>
