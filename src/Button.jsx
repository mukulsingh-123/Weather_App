function printHello(event){
    console.log("Hello!");
    console.log(event);
}

function printBye() {
    console.log("bye!");
}

function HanddbClick(){
    console.log("you double click")
}


export default function Button(){
    return <div>
        <button onClick={printHello}>click me!</button>
        <p onMouseOver={printBye}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores tempore illum cum ipsa aliquam. Obcaecati, cumque iste? Aliquid amet tenetur eligendi reprehenderit ipsa maxime, alias aspernatur facere. Minima, velit ex.</p>
            <button onDoubleClick={HanddbClick}>double click me</button>
        </div>
}