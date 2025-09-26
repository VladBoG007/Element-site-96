let theColor = document.querySelector('.the-color');
let container = document.querySelector('.container');
let click = document.querySelector('#click');

let mainColor = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
				'A', 'B', 'C', 'D', 'E', 'F'];

let color = [];

for(let i = 0; i<6; i++){
	color.push(mainColor[Math.floor(
		Math.random() * mainColor.length)]);
}
let lastColor = `#${color.join("")}`;
theColor.innerHTML = lastColor;
container.style.backgroundColor = lastColor;
click.addEventListener("click", () =>{
	console.log('clicked');
	location.reload();
});