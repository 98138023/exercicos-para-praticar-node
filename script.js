

/*const botaoConverter = document.querySelector(".botao-converter")
const selecionar = document.querySelector(".selecionar")
  async function converterValores(){
 const valorDigitado = Number(document.querySelector(".valor-digitado").value)
 const valorReal =  document.querySelector(".valor-real")
 const valorDolar = document.querySelector(".valor-dolar")
 const valorEuro = document.querySelector(".valor-euro")
 
 
const response = await fetch ("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL")
const data = await response.json()

const dolarHoje = Number (data.USDBRL.high)
const euroHoje = Number (data.EURBRL.high)
// console.log(data) para pegar as inofmaçoes no console no navagador ex: USDBRL e EURBRL
 if(selecionar.value==="Dolar"){
    valorDolar.innerHTML = new Intl.NumberFormat("en-US",{
        style:"currency",
        currency:"USD"
    }).format(valorDigitado/dolarHoje)
}
if(selecionar.value==="Euro"){
    valorEuro.innerHTML = new Intl.NumberFormat("de-DE",{
        style:"currency",
        currency:"EUR"
    }).format(valorDigitado/euroHoje)
}
    valorReal.innerHTML = new Intl.NumberFormat("pt-BR",{
        style:"currency",
        currency:"BRL"
    }).format(valorDigitado)
 }
 function mudarMoedas(){
     converterValores()
 }
   
 botaoConverter.addEventListener("click",converterValores)
 selecionar.addEventListener("change", mudarMoedas)*/

 const botaoConverter = document.querySelector(".botao-converter")
const selecionar = document.querySelector(".selecionar")

async function converterValores() {
  const valorDigitado = Number(document.querySelector(".valor-digitado").value)
  const valorReal = document.querySelector(".valor-real")
  const valorDolar = document.querySelector(".valor-dolar")
  const valorEuro = document.querySelector(".valor-euro")

  const response = await fetch(
    "https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL"
  )
  const data = await response.json()

  const dolarHoje = Number(data.USDBRL.high)
  const euroHoje = Number(data.EURBRL.high)

  if (selecionar.value === "Dolar") {
    valorDolar.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(valorDigitado / dolarHoje)
    valorEuro.innerHTML = ""
  }

  if (selecionar.value === "Euro") {
    valorEuro.innerHTML = new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR"
    }).format(valorDigitado / euroHoje)
    valorDolar.innerHTML = ""
  }

  valorReal.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(valorDigitado)
}

botaoConverter.addEventListener("click", converterValores)
selecionar.addEventListener("change", converterValores)
