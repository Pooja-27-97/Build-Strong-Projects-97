function greet() {
    console.log("Hello!");
}

function sayBye() {
    console.log("Good Bye!");
}

function Button() {
    return(
        <div>
            <button onClick={greet}>Click me!</button>
            <p onMouseOver={sayBye}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem at, modi eum deleniti error corrupti ad? Veniam, recusandae iure voluptatem error maiores reiciendis. Corrupti, repellendus non? Soluta suscipit est odit?
            Libero, a! Facilis perspiciatis harum recusandae voluptates, culpa autem aliquam ut omnis, repellendus tempore numquam impedit praesentium sunt officiis reprehenderit sint doloribus veniam optio tempora quas odio consequatur, magnam quod.</p>
        </div>
    )
}

export default Button;