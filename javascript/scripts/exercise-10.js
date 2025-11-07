let button = document.querySelector('.js-button');
    let hasClass = button.classList.contains('js-button');
    console.log(hasClass);

function toggle(button){
    document.querySelectorAll('.toggle-button').forEach(btn => {
        btn.classList.remove('is-toggled');
    });
    if(!button.classList.contains('is-toggled')){
        button.classList.add('is-toggled');
    }else{
        button.classList.remove('is-toggled');
    }
}