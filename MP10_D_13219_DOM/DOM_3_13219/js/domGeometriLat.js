var nodeLuas;
var nodeKeliling;
var nodePersegiPanjang;

function init() {
    nodeLuas = document.getElementById("hasilLuas").firstChild;
    nodeKeliling = document.getElementById("hasilKeliling").firstChild;
    nodePersegiPanjang = document.getElementById("kotakVisual");
    hitungGeometri();
}

function hitungGeometri() {
    var p = parseFloat(document.getElementById("panjang").value);
    var l = parseFloat(document.getElementById("lebar").value);
    
    var luas = p * l;
    var keliling = 2 * (p + l);

    nodeLuas.data = luas;
    nodeKeliling.data = keliling;
    nodePersegiPanjang.style.width = (p*10) + "px";
    nodePersegiPanjang.style.height = (l*10) + "px";
}