import { ref, computed } from 'vue'

export const PAISES = {
  BR: {
    code:    'BR',
    flag:    '🇧🇷',
    nome:    'Brasil',
    moeda:   'BRL',
    simbolo: 'R$',
    locale:  'pt-BR',
    lang:    'pt',
    subtitle: '/ sem enganos',
    nav: { home: 'Início', calc: 'Calculadora', prod: 'Produtos' },
    footer: 'Dados educacionais. Não constitui recomendação de investimento. Verifique sempre as condições atuais.',
  },
  CIV: {
    code:    'CIV',
    flag:    '🇨🇮',
    nome:    "Côte d'Ivoire",
    moeda:   'XOF',
    simbolo: 'FCFA',
    locale:  'fr-CI',
    lang:    'fr',
    subtitle: '/ sans surprise',
    nav: { home: 'Accueil', calc: 'Calculatrice', prod: 'Produits' },
    footer: "Données éducatives. Ne constitue pas un conseil en investissement. Vérifiez toujours les conditions actuelles auprès de votre banque ou du Trésor public.",
  },
}

// Singleton — partagé entre tous les composants
const _pais = ref(
  typeof localStorage !== 'undefined'
    ? (localStorage.getItem('rentareal_pais') || 'BR')
    : 'BR'
)

export function usePais() {
  function setPais(code) {
    if (!PAISES[code]) return
    _pais.value = code
    localStorage.setItem('rentareal_pais', code)
  }

  return {
    pais:      _pais,
    paisAtual: computed(() => PAISES[_pais.value]),
    setPais,
    isBR:      computed(() => _pais.value === 'BR'),
    isCIV:     computed(() => _pais.value === 'CIV'),
  }
}
