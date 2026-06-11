// Seu javascript aqui :)
// Use a Star Wars API: https://swapi.info/
// para fazer uma requisição assíncrona e:
//  - Pegar a lista de filmes (AJAX) e preencher no HTML
//  - Quando um filme for clicado, exibir sua introdução

import { restartAnimation } from './restart-animation.js'
import { play } from './music.js'

const API_ENDPOINT = 'https://swapi.info/api'

function toRoman(num) {
  const map = [
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ]
  let result = ''
  for (const [value, numeral] of map) {
    while (num >= value) {
      result += numeral
      num -= value
    }
  }
  return result
}

async function init() {
  const ulEl = document.querySelector('#filmes ul')
  const introEl = document.querySelector('.introducao')

  const response = await fetch(`${API_ENDPOINT}/films`)
  const films = await response.json()

  // swapi.info retorna array direto, sem wrapper "results"
  // Ordena por episode_id
  films.sort((a, b) => a.episode_id - b.episode_id)

  // Limpa os placeholders
  ulEl.innerHTML = ''

  films.forEach(film => {
    const li = document.createElement('li')
    li.textContent = `Episode ${toRoman(film.episode_id)}  ${film.title}`
    li.addEventListener('click', () => {
      const crawlText =
        `Episode ${toRoman(film.episode_id)}\n${film.title.toUpperCase()}\n\n${film.opening_crawl}`

      // Define o texto ANTES de reiniciar a animação
      introEl.textContent = crawlText
      restartAnimation(introEl)

      play(
        {
          audioUrl: 'O_muzak_d_starwars.mp3',
          coverImageUrl: 'imgs/cover.jpg',
          title: film.title,
          artist: 'John Williams'
        },
        document.body
      )
    })
    ulEl.appendChild(li)
  })
}

init()
