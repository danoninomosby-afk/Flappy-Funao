class Inicio extends Phaser.Scene{

constructor(){
super("Inicio");
}

preload(){
    this.load.image("fondo","Fonde.png");
    this.load.image("bird","chalamet1.png");
    this.load.image("bird2","chalamet2.png");
    this.load.image("bird3","chalamet3.png");
    this.load.image("pipe","Pipe.png");
}

create(){

// ACTIVIDAD:

// Cambiar estas posiciones fijas para que se adapten al tamaño del celular

// usando this.scale.width y this.scale.height

this.add.image(this.scale.width / 2,this.scale.height / 2 ,"fondo")
.setDisplaySize(this.scale.width,this.scale.height);

this.add.text(45,150," El mas",{
    fontSize:"30px",
    fill:"#ffffff",
        fontStyle: "bold",
        stroke: "#818311",
        strokeThickness: 6,
    backgroundColor: "rgba(19, 92, 175, 0.5)"
});
this.add.text(60,200," Funao 😬",{
    fontSize:"40px",
    fill:"#ffffff",
        fontStyle: "bold",
        stroke: "#818311",
        strokeThickness: 6,
    backgroundColor: "rgba(19, 92, 175, 0.5)"
});
    let boton = this.add.text(
        this.scale.width / 2,
        this.scale.height / 2 + 80,
        "Oportunidad?",
            {
                fontSize: "32px",
                color: "#e6eb45",
                backgroundColor: "#2b1984a6",
                stroke: "#ff5e23",
                fontStyle: "bold",
                strokeThickness: 3,
                padding: { x: 20, y: 10 }
            }
        ).setOrigin(0.5);

        boton.setInteractive();
        boton.on("pointerdown", () => {
            this.scene.start("Juego");
        });
    }
}