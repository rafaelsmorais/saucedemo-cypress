const dataTest = (valor) => `[data-test="${valor}"]`;

export const seletores = {
  login: {
    usuario: dataTest('username'),
    senha: dataTest('password'),
    entrar: dataTest('login-button'),
  },
  comum: {
    titulo: dataTest('title'),
    erro: dataTest('error'),
  },
  produto: {
    item: dataTest('inventory-item'),
    nome: dataTest('inventory-item-name'),
    preco: dataTest('inventory-item-price'),
    quantidade: dataTest('item-quantity'),
    adicionar: (id) => dataTest(`add-to-cart-${id}`),
    remover: (id) => dataTest(`remove-${id}`),
  },
  carrinho: {
    link: dataTest('shopping-cart-link'),
    contador: dataTest('shopping-cart-badge'),
    continuarComprando: dataTest('continue-shopping'),
    checkout: dataTest('checkout'),
  },
  checkout: {
    nome: dataTest('firstName'),
    sobrenome: dataTest('lastName'),
    cep: dataTest('postalCode'),
    continuar: dataTest('continue'),
    subtotal: dataTest('subtotal-label'),
    imposto: dataTest('tax-label'),
    total: dataTest('total-label'),
    finalizar: dataTest('finish'),
    confirmacao: dataTest('complete-header'),
    voltarAosProdutos: dataTest('back-to-products'),
  },
};
