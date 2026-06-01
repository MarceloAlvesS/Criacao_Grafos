let canva = document.querySelector('#drawArea')
let botao = document.querySelector('input#botao')

const graphs = {
    'non_graph': non_graph,
    'simple_graph': create_simple_graph,
    'multigraph': create_multigraph
}

function validate_graph(di) {
    let soma = di.reduce((a, c) => {return a + c}, 0)

    if (soma % 2 == 1) {
        return 'non_graph'
    } else if (validate_simple_graph(di)){
        return 'simple_graph'
    } else {
        return 'multigraph'
    }
}


function validate_simple_graph(di) {
    let v = true
    for (let k = 0; k < di.length & v; k++) {
        let soma_ant = di.slice(0, k + 1).reduce((a, c) => {return a+c}, 0)
        let soma_suc = di.slice(k+1, di.length).reduce((a, c) => {return a + Math.min(k+1, c)}, 0) 
        v = soma_ant <= (k+1) * k + soma_suc
    }

    return v
}


function non_graph() {
    console.log('Não é um grafo')
}


function create_simple_graph(di) {   
    console.log('Criando grafo simples')

}


function create_multigraph(di) {
    console.log('Criando multigrafo')
    let vertex = new vis.DataSet([])
    for (let index = 0; index < di.length; index++) {
        vertex.add({id: index})
    }

    let edges = new vis.DataSet([])
    let aux = Array(di.length).fill(0)




    let graph = {
        nodes: vertex,
        edges: edges
    }

    console.log(graph.edges.get())
    let canva = document.getElementById("drawArea")
    let options = {}
    let drawn = new vis.Network(canva, graph, options)
}

botao.addEventListener('click', (event) => {
    let di = document.querySelector('input#entradas').value.trim().split(' ').map(Number).sort((a, b) => b - a);
    graphs[validate_graph(di)](di)
})