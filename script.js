const salvar = JSON.parse(localStorage.getItem("salvar")) || []

const InputTarefa = document.getElementById("tarefa")
const BtnAdicionar = document.getElementById("adicionar")
const exibirTarefa = document.getElementById("exibir")

let indiceParaExcluir = null


  /* Estatisticas*/

const totalTarefa = document.getElementById("tas")
const activo = document.getElementById("active")
const completado = document.getElementById("complet")

//botão

const Confirmar = document.getElementById('confirmar')
const cancelar = document.getElementById('cancelar')

const dlete = document.getElementById("deletes")
const list = document.getElementById('lista')

  /*uma função para atualizar a lista no programa*/ 

  function AtualizarLista(){
    exibirTarefa.innerHTML = ""

    salvar.forEach((save,index) =>{

    const item = document.createElement("li")
    item.textContent = save.texto
    item.classList.add("item")
    item.style.color = "grey"

      if (save.resolvida) {
            item.style.color = "#047857"
            }
    

    
    /*Botão para apagar tarefa*/
    const botaoX = document.createElement('span')
    

    item.appendChild(botaoX)
    exibirTarefa.appendChild(item)

    item.addEventListener("mouseenter",() =>{
      botaoX.classList.add('x')
      botaoX.textContent = "Apagar"
      botaoX.style.cursor = "pointer"
      botaoX.style.display = "flex"
    })

    item.addEventListener("mouseleave", () =>{
        botaoX.style.display = "none"
    })


      botaoX.addEventListener('click', () => {
        indiceParaExcluir = index;
        dlete.style.display = "flex"
      
        });

    if (save.resolvida) {
    item.style.color = "#047857"
    item.style.backgroundColor = "#10B98118"
    item.style.border = "2px solid #10B981"
} else {
    item.style.color = "grey"
    item.style.backgroundColor = ""
    item.style.border = ""
}

      
    item.addEventListener("dblclick", () => {
      save.resolvida = !save.resolvida
      
    
      localStorage.setItem("salvar", JSON.stringify(salvar));

      AtualizarLista()
    
     })

    });
    const quantidade = salvar.filter(tarefa => tarefa.resolvida).length
     completado.innerHTML = quantidade

     const pendentes = salvar.filter(tarefa => !tarefa.resolvida).length
     activo.innerHTML = pendentes

  
     totalTarefa.innerHTML = salvar.length
        if(salvar.length === 0){

          list.style.display = "none"
          
        } else{
           list.style.display = "flex"
          
        }
    
  } /*FIM DA FUNÇÃO QUE ATULIZA A LISTA */
  
    
    Confirmar.addEventListener("click", () =>{
       if (indiceParaExcluir !== null) {
          salvar.splice(indiceParaExcluir, 1);
          localStorage.setItem("salvar", JSON.stringify(salvar));
          indiceParaExcluir = null;
          AtualizarLista();
        }

        dlete.style.display = "none"
    })
      
    
    
  

  cancelar.addEventListener("click", () =>{
     dlete.style.display = "none"
  })
    

  function AdicionarTarefa() {

    const texto = InputTarefa.value.trim()
    if (!texto){
        alert("Digite uma tarefa nates de Adicionar!")
        InputTarefa.focus()
        return
    
    }

    

    //salvar.push(texto)

    salvar.push({
       texto: texto,
       resolvida: false
    })

    localStorage.setItem("salvar", JSON.stringify(salvar))
    AtualizarLista()

    InputTarefa.value = ""
    InputTarefa.focus()

  

  }
   

    BtnAdicionar.addEventListener("click", () =>{
    AdicionarTarefa()
  })

  InputTarefa.addEventListener("keypress", function(event){
    if(event.key === "Enter")
    AdicionarTarefa()
  })

  

  AtualizarLista()

 

 
  




