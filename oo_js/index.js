// 🔹 Classe abstrata (abstração)
class Veiculo {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
  }

  // Método comum a todos os veículos
  ligar() {
    console.log(`${this.marca} ${this.modelo} está ligado(a).`);
  }
}

// 🔹 Classe herdeira 1
class Carro extends Veiculo {
  constructor(marca, modelo, portas) {
    super(marca, modelo); // herda atributos do pai
    this.portas = portas;
  }

  buzinar() {
    console.log(`${this.marca} ${this.modelo} buzina: BEEP BEEP!`);
  }
}

// 🔹 Classe herdeira 2
class Moto extends Veiculo {
  constructor(marca, modelo, cilindradas) {
    super(marca, modelo);
    this.cilindradas = cilindradas;
  }

  empinar() {
    console.log(`${this.marca} ${this.modelo} está empinando!`);
  }
}

// 🔹 Instâncias de objetos
const carro1 = new Carro("Toyota", "Corolla", 4);
const carro2 = new Carro("Honda", "Civic", 4);
const moto1 = new Moto("Yamaha", "MT-07", 689);

// 🔹 Testando métodos
carro1.ligar();  // herdado
carro1.buzinar(); // específico do Carro

carro2.ligar();
carro2.buzinar();

moto1.ligar();
moto1.empinar();
