// Clase para cada nodo
class Nodo {
    constructor(dato) {
        this.dato = dato; // dato que guarda
        this.sig = null;  // siguiente nodo
        this.ant = null;  // nodo anterior
    }
}

class ListaDoble {
    constructor() {
        this.inicio = null; // primer nodo
        this.fin = null;    // último nodo
        this.tam = 0;       // cantidad de nodos
    }

    // agregar al inicio
    agregarInicio(dato) {
        let nuevo = new Nodo(dato);
        if (this.inicio === null) { // lista vacía
            this.inicio = nuevo;
            this.fin = nuevo;
        } else {
            nuevo.sig = this.inicio;
            this.inicio.ant = nuevo;
            this.inicio = nuevo;
        }
        this.tam++;
    }

    // agregar al final
    agregarFinal(dato) {
        let nuevo = new Nodo(dato);
        if (this.fin === null) { // lista vacía
            this.inicio = nuevo;
            this.fin = nuevo;
        } else {
            nuevo.ant = this.fin;
            this.fin.sig = nuevo;
            this.fin = nuevo;
        }
        this.tam++;
    }

    // agregar en posición específica
    agregarEn(dato, pos) {
        if (pos < 0 || pos > this.tam) {
            console.log("Uy no, posición no sirve");
            return;
        }
        if (pos === 0) {
            this.agregarInicio(dato);
            return;
        }
        if (pos === this.tam) {
            this.agregarFinal(dato);
            return;
        }
        let nuevo = new Nodo(dato);
        let aux = this.inicio;
        for (let i = 0; i < pos; i++) {
            aux = aux.sig;
        }
        nuevo.ant = aux.ant;
        nuevo.sig = aux;
        aux.ant.sig = nuevo;
        aux.ant = nuevo;
        this.tam++;
    }

    // quitar el primero
    quitarPrimero() {
        if (this.inicio === null) return null;
        let valor = this.inicio.dato;
        if (this.inicio === this.fin) {
            this.inicio = null;
            this.fin = null;
        } else {
            this.inicio = this.inicio.sig;
            this.inicio.ant = null;
        }
        this.tam--;
        return valor;
    }

    // quitar el último
    quitarUltimo() {
        if (this.fin === null) return null;
        let valor = this.fin.dato;
        if (this.inicio === this.fin) {
            this.inicio = null;
            this.fin = null;
        } else {
            this.fin = this.fin.ant;
            this.fin.sig = null;
        }
        this.tam--;
        return valor;
    }

    // quitar en posición específica
    quitarEn(pos) {
        if (pos < 0 || pos >= this.tam) {
            console.log("Uy no, posición no sirve");
            return null;
        }
        if (pos === 0) return this.quitarPrimero();
        if (pos === this.tam - 1) return this.quitarUltimo();

        let aux = this.inicio;
        for (let i = 0; i < pos; i++) {
            aux = aux.sig;
        }
        aux.ant.sig = aux.sig;
        aux.sig.ant = aux.ant;
        this.tam--;
        return aux.dato;
    }

    // mostrar lista
    mostrar() {
        let aux = this.inicio;
        let texto = "";
        while (aux !== null) {
            texto += aux.dato + " <-> ";
            aux = aux.sig;
        }
        console.log(texto + "null");
    }
}

// Ejemplo de uso:
let lista = new ListaDoble();
lista.agregarInicio(5);
lista.agregarFinal(10);
lista.agregarEn(7, 1);
lista.mostrar(); // 5 <-> 7 <-> 10 <-> null
lista.quitarPrimero();
lista.mostrar(); // 7 <-> 10 <-> null
lista.quitarUltimo();
lista.mostrar(); // 7 <-> null

//borrar alguno si es necesario para que funcione el codigo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            