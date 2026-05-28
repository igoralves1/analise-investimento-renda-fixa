<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">

    <!-- Titre -->
    <div>
      <h1 class="text-2xl font-bold text-white">Calculatrice — Côte d'Ivoire 🇨🇮</h1>
      <p class="text-gray-400 text-sm mt-1">Rendement net réel après IRVM. Devise : Franc CFA (XOF).</p>
    </div>

    <!-- Paramètres -->
    <div class="card space-y-4">
      <h2 class="font-semibold text-white">Paramètres de simulation</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label class="label">Montant investi (FCFA)</label>
          <input v-model.number="params.montant" type="number" step="100000" class="input" placeholder="10000000" />
        </div>
        <div>
          <label class="label">Date de début</label>
          <input v-model="params.dateDebut" type="date" class="input" />
        </div>
        <div>
          <label class="label">Date de fin souhaitée</label>
          <input v-model="params.dateFin" type="date" class="input" />
        </div>
        <div>
          <label class="label">Taux BCEAO (% p.a.)</label>
          <input v-model.number="params.bceao" type="number" step="0.25" class="input" placeholder="3.00" />
          <p class="text-xs text-gray-600 mt-1">Actuel : 3,00 % (mars 2026)</p>
        </div>
      </div>

      <div v-if="dureeJours > 0" class="text-xs text-gray-500">
        Durée : <strong class="text-gray-300">{{ dureeJours }} jours</strong>
        ({{ (dureeJours / 365).toFixed(2) }} an{{ dureeJours >= 730 ? 's' : '' }})
      </div>
    </div>

    <!-- Chargement / erreur -->
    <div v-if="chargement" class="text-gray-500 text-center py-8">Chargement des produits…</div>
    <div v-else-if="erreur" class="text-red-400 text-center py-8">{{ erreur }}</div>

    <!-- Tableau de comparaison -->
    <template v-else-if="resultats.length">
      <div class="card overflow-x-auto space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="font-semibold text-white">Comparatif des produits</h2>
          <span class="text-xs text-gray-500">{{ resultats.length }} produits · classés par rendement net</span>
        </div>
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-800 text-xs text-gray-500">
              <th class="text-left py-2 pr-3 font-medium">Produit</th>
              <th class="text-right py-2 px-2 font-medium">Taux brut</th>
              <th class="text-right py-2 px-2 font-medium">IRVM</th>
              <th class="text-right py-2 px-2 font-medium">Taux net</th>
              <th class="text-right py-2 px-2 font-medium">Gain net</th>
              <th class="text-right py-2 pl-2 font-medium">Montant final</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/40">
            <tr
              v-for="(r, i) in resultats"
              :key="r.produit.id"
              :class="i === 0 ? 'bg-green-900/10' : ''"
            >
              <td class="py-2.5 pr-3">
                <div class="flex flex-col gap-0.5">
                  <div class="flex items-center gap-2">
                    <span v-if="i === 0" class="text-[10px] bg-green-800 text-green-200 px-1.5 py-0.5 rounded-full font-semibold">Meilleur</span>
                    <span class="font-medium text-white text-xs">{{ r.produit.nom }}</span>
                  </div>
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="tag text-[10px]">{{ r.produit.type }}</span>
                    <span class="tag text-[10px]">{{ r.produit.institution }}</span>
                    <span v-if="r.calc.exonereIRVM" class="badge-green text-[10px]">Exonéré IRVM</span>
                    <span v-if="r.produit.fonds_garanti" class="badge-blue text-[10px]">FGDR</span>
                    <span v-if="r.calc.facteurLimitant === 'PRODUIT'" class="badge-yellow text-[10px]">Limité au {{ formatDateCIV(r.produit.echeance) }}</span>
                  </div>
                </div>
              </td>
              <td class="py-2.5 px-2 text-right text-white tabular-nums">
                {{ r.calc.tauxBrutAnnuelPct.toFixed(2).replace('.', ',') }} %
              </td>
              <td class="py-2.5 px-2 text-right tabular-nums" :class="r.calc.exonereIRVM ? 'text-green-400' : 'text-red-400'">
                {{ r.calc.exonereIRVM ? '0 %' : r.calc.tauxIRVMPct.toFixed(0) + ' %' }}
              </td>
              <td class="py-2.5 px-2 text-right font-semibold tabular-nums"
                :class="i === 0 ? 'text-green-400' : 'text-gray-200'">
                {{ r.calc.tLiqAnnuelPct.toFixed(2).replace('.', ',') }} %
              </td>
              <td class="py-2.5 px-2 text-right tabular-nums"
                :class="i === 0 ? 'text-green-400' : 'text-gray-300'">
                {{ r.calc.gainNet > 0 ? '+' : '' }}{{ formatXOF(r.calc.gainNet) }}
              </td>
              <td class="py-2.5 pl-2 text-right font-bold tabular-nums text-white">
                {{ formatXOF(r.calc.montantFinal) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Légende IRVM -->
      <div class="card space-y-2">
        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Fiscalité appliquée (IRVM — CGI CIV)</p>
        <div class="grid sm:grid-cols-3 gap-2 text-xs text-gray-400">
          <div class="flex items-center gap-2">
            <span class="badge-green">0 %</span>
            <span>BAT, OAT, Obligations d'État UEMOA — exonérés</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="badge-blue">2 %</span>
            <span>Obligations privées BRVM (≥ 5 ans)</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="badge-red">15 %</span>
            <span>DAT et comptes d'épargne bancaires</span>
          </div>
        </div>
        <p class="text-[10px] text-gray-600">Taux plat, non progressif. Retenu à la source par l'institution. Aucun équivalent à l'IOF.</p>
      </div>
    </template>

    <div v-else-if="!chargement" class="text-gray-500 text-center py-8">
      Aucun produit disponible. Ajoutez des produits dans la section « Produits ».
    </div>

  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import axios from 'axios'
import { calculerProduit, calcularDias, formatXOF, formatDateCIV } from '../utils/calculos_civ.js'

const params = ref({
  montant:   10_000_000,
  dateDebut: new Date().toISOString().slice(0, 10),
  dateFin:   (() => { const d = new Date(); d.setFullYear(d.getFullYear() + 1); return d.toISOString().slice(0, 10) })(),
  bceao:     3.00,
})

const produits    = ref([])
const chargement  = ref(true)
const erreur      = ref(null)

const dureeJours = computed(() => {
  if (!params.value.dateDebut || !params.value.dateFin) return 0
  return Math.max(0, calcularDias(params.value.dateDebut, params.value.dateFin))
})

const resultats = computed(() => {
  if (!params.value.montant || dureeJours.value <= 0) return []
  return produits.value
    .map(p => {
      const calc = calculerProduit(p, {
        dateDebut:        params.value.dateDebut,
        dateFinSouhaitee: params.value.dateFin,
        montantInvesti:   params.value.montant,
        bceao:            params.value.bceao,
      })
      return calc ? { produit: p, calc } : null
    })
    .filter(Boolean)
    .sort((a, b) => b.calc.tLiqAnnuelPct - a.calc.tLiqAnnuelPct)
})

async function charger() {
  try {
    chargement.value = true
    const res = await axios.get('/api/produtos?pais=CIV')
    produits.value = res.data
  } catch (e) {
    erreur.value = 'Erreur lors du chargement des produits.'
  } finally {
    chargement.value = false
  }
}

onMounted(charger)
</script>
