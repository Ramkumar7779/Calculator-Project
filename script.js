function appendValue(value)
{
    document.getElementById("display").value += value;
}
function clearDisplay()
{
    document.getElementById("display").value = "";
}
function calculate() 
{
    let display = document.getElementById("display");
    try
    {
        display.value = eval(display.value);
    }
    catch 
    {
        display.value = "Error";
    }
}
function deleteLast()
{
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}
let openBracket = true;
function addBracket() 
{
    let display = document.getElementById("display");
    if (openBracket)
    {
        let last = display.value.slice(-1);
        if (last >= '0' && last <= '9')
        {
            display.value += "*(";
        }
        else
        {
            display.value += "(";
        }
    } 
    else
    {
        display.value += ")";
    }
    openBracket = !openBracket;
}