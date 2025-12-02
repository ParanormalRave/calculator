const toggle = document.querySelector("#btnToggle");
const body = document.body;
const lists = document.querySelectorAll('li');
const ac = document.querySelector('#ac')
const content = document.querySelector('#content');
const del = document.querySelector('#del');
const equal = document.querySelector('#equal')

toggle.addEventListener("click", () => {
    toggle.textContent === 
    body.classList.toggle("dark-mode");
});

lists.forEach(li => {
    li.addEventListener('click', () => {
        content.value += li.textContent;
});
});

ac.addEventListener('click', () => {
    content.value = ""
});

del.addEventListener('click', ()=> {
    content.value = content.value.slice(0 , -4)
});

equal.addEventListener('click', () =>{
    const answer = Number(content.value)
    try{
        content.value = eval(answer);
        alert(typeof answer);
    }catch(error){
        content.value = 'error'
    };
})
    

document.addEventListener('keydown', (e) =>{
    const isNumber = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9,].includes(Number(e.key));
    const isOperator = ['/', '*', '-', '+', '.'].includes(e.key);
    const equal = ['=','enter'].includes(e.key);
        if (isNumber){
            number = e.key;
            content.value += number;
        }else if (isOperator) {
            number = e.key;
            content.value += number;
        }else if(e.key === "Backspace"){
            number = e.key;
            content.value = content.value.slice(0 , -1)
        }else if(e.key === "Enter") {
            number = e.key;
            try{
                content.value = eval(content.value);
            }catch(error){
                content.value = 'error'
        }}
});





