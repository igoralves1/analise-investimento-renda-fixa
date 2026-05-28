// Fiscalité CIV — IRVM (Impôt sur le Revenu des Valeurs Mobilières)
// Source: CGI Côte d'Ivoire art. 179 / DGI
export const IRVM_TAUX = {
  DAT:              0.15,   // 15% flat sur intérêts bancaires
  COMPTE_EPARGNE:   0.15,
  OBLIGATION_CORP:  0.02,   // 2% sur coupons BRVM (obligations privées ≥ 5 ans)
  BON_TRESOR:       0.00,   // Exonéré (titres d'État UEMOA)
  OAT:              0.00,   // Exonéré
  OBLIGATION_TRESOR:0.00,   // Exonéré
}

export const TYPES_PRODUIT = [
  { value: 'DAT',                label: 'DAT — Dépôt à Terme',                    groupe: 'Bancaire',        irvmPct: 15 },
  { value: 'COMPTE_EPARGNE',     label: "Compte d'épargne réglementé",            groupe: 'Bancaire',        irvmPct: 15 },
  { value: 'BON_TRESOR',         label: 'Bon du Trésor (BAT) — court terme',      groupe: "Titres d'État",   irvmPct:  0 },
  { value: 'OAT',                label: 'OAT — Obligation Assimilable du Trésor', groupe: "Titres d'État",   irvmPct:  0 },
  { value: 'OBLIGATION_TRESOR',  label: 'Obligation du Trésor (moyen/long terme)',groupe: "Titres d'État",   irvmPct:  0 },
  { value: 'OBLIGATION_CORP',    label: "Obligation d'entreprise (BRVM)",         groupe: 'Marché obligataire', irvmPct: 2 },
]

export const MODALITES = [
  { value: 'taux_fixe',         label: 'Taux fixe (% p.a.)',             hint: 'Taux annuel fixe. Ex : 6,44 %' },
  { value: 'taux_bceao_spread', label: 'Taux BCEAO + spread (% p.a.)',  hint: 'Spread au-dessus du taux BCEAO. Ex : 2,50 %' },
]

export function getIRVM(type) {
  return IRVM_TAUX[type] ?? 0.15
}

export function taxeBruteAnnuelle(produit, { bceao = 3.0 } = {}) {
  const t = produit.taux / 100
  if (produit.modalite === 'taux_bceao_spread') return (bceao / 100) + t
  return t
}

export function calculerProduit(produit, { dateDebut, dateFinSouhaitee, montantInvesti, bceao = 3.0 }) {
  let dateEffective = dateFinSouhaitee
  let facteurLimitant = 'INVESTISSEUR'
  if (produit.echeance) {
    const ech = new Date(produit.echeance)
    const fin = new Date(dateFinSouhaitee)
    if (ech < fin) { dateEffective = produit.echeance; facteurLimitant = 'PRODUIT' }
  }

  const j = calcularDias(dateDebut, dateEffective)
  if (j <= 0) return null

  const taux    = taxeBruteAnnuelle(produit, { bceao })
  const rBrut   = Math.pow(1 + taux, j / 365) - 1
  const tauxIRVM = getIRVM(produit.type)
  const rNet    = rBrut * (1 - tauxIRVM)
  const tLiqAnnuel = j > 0 ? Math.pow(1 + rNet, 365 / j) - 1 : 0

  const M = montantInvesti || 0
  const gainBrut    = M * rBrut
  const irvm        = gainBrut * tauxIRVM
  const gainNet     = gainBrut - irvm
  const montantFinal = M + gainNet

  return {
    dureeEffectiveJours: j,
    dateEffective,
    facteurLimitant,
    tauxBrutAnnuelPct: taux * 100,
    tauxIRVMPct: tauxIRVM * 100,
    exonereIRVM: tauxIRVM === 0,
    rBrut,
    rNet,
    tLiqAnnuelPct: tLiqAnnuel * 100,
    gainBrut,
    irvm,
    gainNet,
    montantFinal,
  }
}

export function calcularDias(d1, d2) {
  return Math.round((new Date(d2) - new Date(d1)) / 86400000)
}

export function formatXOF(v) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency', currency: 'XOF', maximumFractionDigits: 0,
  }).format(v)
}

export function formatPctCIV(v, dec = 2) {
  return (v * 100).toFixed(dec).replace('.', ',') + ' %'
}

export function formatDateCIV(iso) {
  if (!iso) return '—'
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}
