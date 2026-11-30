let warmap = document.querySelector('.warmap');
let login = document.querySelector('.login-link');
let regester = document.querySelector('.regester-link');

login.addEventListener('click',()=> {
    warmap.classList.add(`active`);
});
regester.addEventListener('click',()=> {
    warmap.classList.remove(`active`);
});

// buttoms

let btn = document.querySelector('.btn-pop');

btn.addEventListener('click',()=> {
    warmap.classList.add(`active-pop`);
});

// close

let btnClose = document.querySelector('.closeICON');

btnClose.addEventListener('click',()=> {
    warmap.classList.remove(`active-pop`);
});