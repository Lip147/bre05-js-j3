/*
Codes couleurs

jaune: #efec4f;
orange: #eca45c;
rouge: #e85b69;
violet: #956caf;
bleu: #427cf5;
vert: #4cee7e;
noir: #020e13;

*/

const grids = document.querySelectorAll(".grid");

function grid1()
{
    const cells = grids[0].querySelectorAll("div");
    for (let i = 0; i < cells.length; i++) {
        cells[i].style.backgroundColor = "#020e13";
    }
}

function grid2()
{
    const cells = grids[1].querySelectorAll("div");
    for (let i = 0; i < cells.length; i++) {
        cells[i].style.backgroundColor = i % 2 === 0 ? "#4cee7e" : "#efec4f";
    }
}

function grid3()
{
    const colors = [
        "#e85b69", "#eca45c", "#efec4f",
        "#4cee7e", "#427cf5", "#956caf"
    ];
    const cells = grids[2].querySelectorAll("div");
    for (let i = 0; i < cells.length; i++) {
        if (colors[i]) cells[i].style.backgroundColor = colors[i];
    }
}

function grid4()
{
    const cells = grids[3].querySelectorAll("div");
    for (let i = 0; i < cells.length; i++) {
        cells[i].style.backgroundColor = "#020e13";
    }
    cells[4].style.backgroundColor = "#4cee7e";
}

function grid5()
{
    const colors = [
        "#427cf5", "#427cf5", "#427cf5",
        "#956caf", "#e85b69", "#956caf",
        "#eca45c", "#efec4f", "#eca45c"
    ];
    const cells = grids[4].querySelectorAll("div");
    for (let i = 0; i < cells.length; i++) {
        cells[i].style.backgroundColor = colors[i];
    }
}

function grid6()
{
    const cells = grids[5].querySelectorAll("div");
    for (let i = 0; i < cells.length; i++) {
        if (i < 3) cells[i].style.background = "linear-gradient(#956caf, #427cf5)";
        else if (i < 6) cells[i].style.background = "linear-gradient(#4cee7e, #efec4f)";
        else cells[i].style.background = "linear-gradient(#eca45c, #e85b69)";
    }
}

grid1();
grid2();
grid3();
grid4();
grid5();
grid6();
