class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque = "";

        if (this.tipo === "ninja") {
            ataque = "usou shuriken";
        }

        console.log(`${this.tipo} atacou usando ${ataque}`);
    }
}

// Instância da classe Ninja
const ninja = new Heroi("Hanzo", 25, "ninja");

// Executa o ataque
ninja.atacar();
