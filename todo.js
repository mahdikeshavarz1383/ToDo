import psp from "prompt-sync-plus";
const prompt = psp();
import fs from "fs";
import json from "json";
//var work = [];
function ToDo() {
    let work = [];

    while (true) {
        const title = prompt("enter your task (or press Enter to finish): ");

        if (title === "") break;

        const id = Number(prompt("enter id: "));
        const doneInput = prompt("done? (true/false): ");
        const done = doneInput.toLowerCase() === "true";

        const task = {
            id: id,
            title: title,
            done: done
        };

        work.push(task);
    }
    const output=JSON.stringify(work,null,2);
fs.writeFileSync("data.json", output);

    return work;

}
console.log(ToDo());