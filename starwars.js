import { restartAnimation } from './restart-animation.js'
import { play } from './music.js'

const API_ENDPOINT = 'https://swapi.info/api'

// Converte número arábico para romano (1-7, suficiente para Star Wars)
function toRoman(num) {
  const valores = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1]
  const romanos = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I']
  let resultado = ''
  for (let i = 0; i < valores.length; i++) {
    while (num >= valores[i]) {
      resultado += romanos[i]
      num -= valores[i]
    }
  }
  return resultado
}

async function carregarFilmes() {
  const resposta = await fetch(`${API_ENDPOINT}/films`)
  // swapi.info retorna array direto, sem wrapper "results"
  const filmes = await resposta.json()

  // Ordenar por episode_id (API não garante ordem)
  filmes.sort((a, b) => a.episode_id - b.episode_id)

  const lista = document.querySelector('#filmes ul')
  lista.innerHTML = ''

  const introEl = document.querySelector('.introducao')

  filmes.forEach(filme => {
    const li = document.createElement('li')
    li.textContent = `Episode ${toRoman(filme.episode_id)}`

    li.addEventListener('click', () => {
      // 1. Atualizar texto ANTES de reiniciar animação (evita flash de conteúdo antigo)
      introEl.textContent = `Episode ${toRoman(filme.episode_id)}\n${filme.title.toUpperCase()}\n\n${filme.opening_crawl}`

      // 2. Reiniciar animação
      restartAnimation(introEl)

      // 3. Tocar música
      play({
        audioUrl: 'audio/tema-sw.mp3',
        coverImageUrl: 'imgs/favicon.png',
        title: filme.title,
        artist: 'John Williams'
      }, document.body)
    })

    lista.appendChild(li)
  })
}

carregarFilmes()
