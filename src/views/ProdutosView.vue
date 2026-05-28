<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">

    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-white">
          {{ isCIV ? 'Produits enregistrés 🇨🇮' : 'Produtos cadastrados 🇧🇷' }}
        </h1>
        <p class="text-gray-400 text-sm mt-1">
          {{ isCIV
            ? 'Gérez les produits qui apparaissent dans la calculatrice.'
            : 'Gerencie os produtos que aparecem na calculadora.' }}
        </p>
      </div>
      <button class="btn-primary" @click="abrirNovo">
        {{ isCIV ? '+ Nouveau produit' : '+ Novo produto' }}
      </button>
    </div>

    <!-- Loading / erro -->
    <div v-if="carregando" class="text-gray-500 text-center py-12">
      {{ isCIV ? 'Chargement…' : 'Carregando…' }}
    </div>
    <div v-else-if="erro" class="text-red-400 text-center py-12">{{ erro }}</div>

    <!-- Grupos -->
    <template v-else>
      <div v-for="grupo in grupos" :key="grupo" class="space-y-3">
        <div class="flex items-center gap-3">
          <h2 class="text-sm font-semibold text-gray-400 uppercase tracking-wider">{{ grupo }}</h2>
          <div class="flex-1 h-px bg-gray-800"></div>
          <span class="text-xs text-gray-600">{{ produtosPorGrupo[grupo]?.length || 0 }}</span>
        </div>

        <div class="grid gap-3">
          <div
            v-for="p in produtosPorGrupo[grupo]"
            :key="p.id"
            class="card flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <div class="flex-1 min-w-0 space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-semibold text-white truncate">{{ p.nom || p.nome }}</span>
                <span class="tag">{{ p.type || p.tipo }}</span>
                <span v-if="isentoIR(p)" class="badge-green">{{ isCIV ? 'Exonéré IRVM' : 'Isento IR' }}</span>
                <span v-if="p.fgc || p.fonds_garanti" class="badge-blue">{{ isCIV ? 'FGDR' : 'FGC' }}</span>
              </div>
              <div class="text-sm text-gray-400 flex flex-wrap gap-x-4 gap-y-0.5">
                <span>{{ p.institution || p.instituicao }}</span>
                <span>{{ labelModalidade(p.modalite || p.modalidade) }} · <strong class="text-gray-200">{{ p.taux || p.taxa }}%</strong></span>
                <span v-if="p.echeance || p.vencimento">
                  {{ isCIV ? 'Échéance' : 'Vence' }} {{ fmtData(p.echeance || p.vencimento) }}
                </span>
                <span v-else class="text-green-400">{{ isCIV ? 'Liquidité quotidienne' : 'Liquidez diária' }}</span>
              </div>
              <p v-if="p.notes || p.notas" class="text-xs text-gray-600">{{ p.notes || p.notas }}</p>
            </div>
            <div class="flex gap-2 shrink-0">
              <button class="btn-secondary text-xs px-3 py-1.5" @click="editar(p)">
                {{ isCIV ? 'Modifier' : 'Editar' }}
              </button>
              <button
                class="btn-danger text-xs px-3 py-1.5 opacity-40 cursor-not-allowed"
                disabled
                :title="isCIV ? 'Suppression désactivée' : 'Exclusão desabilitada'"
              >{{ isCIV ? 'Supprimer' : 'Excluir' }}</button>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Modal -->
    <Teleport to="body">
      <div
        v-if="modal"
        class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
        @click.self="fecharModal"
      >
        <div class="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-lg space-y-5 overflow-y-auto max-h-[90vh]">
          <h2 class="text-lg font-bold text-white">
            {{ form.id
              ? (isCIV ? 'Modifier le produit' : 'Editar produto')
              : (isCIV ? 'Nouveau produit' : 'Novo produto') }}
          </h2>

          <div class="grid grid-cols-2 gap-4">
            <!-- Nome / Nom -->
            <div class="col-span-2">
              <label class="label">{{ isCIV ? 'Nom' : 'Nome' }}</label>
              <input v-if="isCIV" v-model="form.nom" class="input" placeholder="Ex: DAT NSIA 12 mois 5,25%" />
              <input v-else v-model="form.nome" class="input" placeholder="Ex: CDB Nubank 102,5% CDI" />
            </div>
            <!-- Instituição / Institution -->
            <div>
              <label class="label">{{ isCIV ? 'Institution' : 'Instituição' }}</label>
              <input v-if="isCIV" v-model="form.institution" class="input" placeholder="Ex: NSIA Banque" />
              <input v-else v-model="form.instituicao" class="input" placeholder="Ex: Nubank" />
            </div>
            <!-- Tipo / Type -->
            <div>
              <label class="label">{{ isCIV ? 'Type' : 'Tipo' }}</label>
              <select v-if="isCIV" v-model="form.type" class="input">
                <option v-for="t in TYPES_PRODUIT" :key="t.value" :value="t.value">{{ t.label }}</option>
              </select>
              <select v-else v-model="form.tipo" class="input">
                <option v-for="t in TIPOS_PRODUTO" :key="t.value" :value="t.value">{{ t.label }}</option>
              </select>
            </div>
            <!-- Modalidade / Modalité -->
            <div>
              <label class="label">{{ isCIV ? 'Modalité' : 'Modalidade' }}</label>
              <select v-if="isCIV" v-model="form.modalite" class="input">
                <option v-for="m in MODALITES" :key="m.value" :value="m.value">{{ m.label }}</option>
              </select>
              <select v-else v-model="form.modalidade" class="input">
                <option v-for="m in MODALIDADES" :key="m.value" :value="m.value">{{ m.label }}</option>
              </select>
            </div>
            <!-- Taxa -->
            <div>
              <label class="label">{{ isCIV ? 'Taux (% p.a.)' : 'Taxa (%)' }}</label>
              <input v-if="isCIV" v-model.number="form.taux" type="number" step="0.01" class="input" :placeholder="hintTaxa" />
              <input v-else v-model.number="form.taxa" type="number" step="0.01" class="input" :placeholder="hintTaxa" />
              <p class="text-xs text-gray-600 mt-1">{{ hintTaxa }}</p>
            </div>
            <!-- Vencimento / Échéance -->
            <div>
              <label class="label">{{ isCIV ? 'Échéance' : 'Vencimento' }}</label>
              <input v-if="isCIV" v-model="form.echeance" type="date" class="input" />
              <input v-else v-model="form.vencimento" type="date" class="input" />
              <p class="text-xs text-gray-600 mt-1">
                {{ isCIV ? 'Laissez vide pour liquidité quotidienne.' : 'Deixe vazio para liquidez diária.' }}
              </p>
            </div>
            <!-- Critério de resgate / Critère de rachat -->
            <div class="col-span-2">
              <label class="label">{{ isCIV ? 'Critère de rachat' : 'Critério de resgate' }}</label>
              <select v-if="isCIV" v-model="form.critere_rachat" class="input">
                <option value="">Non renseigné</option>
                <option value="liquidite_quotidienne">Liquidité quotidienne — rachat à taux contractuel (pro-rata)</option>
                <option value="echeance">À l'échéance uniquement</option>
                <option value="marche_secondaire">Marché secondaire BRVM (prix de marché — décote possible)</option>
              </select>
              <select v-else v-model="form.criterio_resgate" class="input">
                <option value="">Não informado</option>
                <option value="liquidez_diaria">Liquidez diária — banco recompra à taxa contratada (pro-rata)</option>
                <option value="carencia_6m">Carência 6 meses — LCI/LCA CDI ou prefixado (CMN Res. 5.215/2025)</option>
                <option value="carencia_12m">Carência 12 meses — LCA IPCA+ (CMN Res. 5.215/2025)</option>
                <option value="carencia_36m">Carência 36 meses — LCI IPCA+ (CMN Res. 5.215/2025)</option>
                <option value="vencimento">Somente no vencimento</option>
                <option value="mercado_secundario">Mercado secundário B3 (preço de mercado, com haircut)</option>
                <option value="mtm_diario">Liquidez diária mark-to-market — Tesouro Prefixado / IPCA+</option>
                <option value="tesouro_selic">Liquidez diária sem MTM — Tesouro Selic (D+1 via Pix)</option>
              </select>
            </div>
            <!-- Mínimo -->
            <div>
              <label class="label">{{ isCIV ? 'Minimum (FCFA)' : 'Mínimo (R$)' }}</label>
              <input v-if="isCIV" v-model.number="form.minimum_xof" type="number" step="10000" class="input" placeholder="100000" />
              <input v-else v-model.number="form.minimo_rs" type="number" step="1" class="input" placeholder="100" />
            </div>
            <!-- FGC / FGDR -->
            <div class="flex items-end gap-4">
              <label class="flex items-center gap-2 cursor-pointer">
                <input v-if="isCIV" v-model="form.fonds_garanti" type="checkbox" class="w-4 h-4 accent-green-500" />
                <input v-else v-model="form.fgc" type="checkbox" class="w-4 h-4 accent-green-500" />
                <span class="text-sm text-gray-300">{{ isCIV ? 'Couverture FGDR-UMOA' : 'Cobertura FGC' }}</span>
              </label>
            </div>
            <!-- Notas / Notes -->
            <div class="col-span-2">
              <label class="label">{{ isCIV ? 'Notes (facultatif)' : 'Notas (opcional)' }}</label>
              <input v-if="isCIV" v-model="form.notes" class="input" placeholder="Ex: Via SGBCI, taux négocié" />
              <input v-else v-model="form.notas" class="input" placeholder="Ex: Via BTG, rentabilidade negociada" />
            </div>
          </div>

          <div class="flex gap-3 justify-end pt-2">
            <button class="btn-secondary" @click="fecharModal">{{ isCIV ? 'Annuler' : 'Cancelar' }}</button>
            <button class="btn-primary" :disabled="salvando" @click="salvar">
              {{ salvando ? (isCIV ? 'Enregistrement…' : 'Salvando…') : (isCIV ? 'Enregistrer' : 'Salvar') }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Confirm delete -->
    <Teleport to="body">
      <div
        v-if="paraExcluir"
        class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
        @click.self="paraExcluir = null"
      >
        <div class="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-sm space-y-4">
          <h2 class="text-lg font-bold text-white">{{ isCIV ? 'Supprimer le produit ?' : 'Excluir produto?' }}</h2>
          <p class="text-gray-400 text-sm">
            <template v-if="isCIV">
              Êtes-vous sûr de vouloir supprimer <strong class="text-white">{{ paraExcluir.nom }}</strong> ?
              Cette action est irréversible.
            </template>
            <template v-else>
              Tem certeza que deseja excluir <strong class="text-white">{{ paraExcluir.nome }}</strong>?
              Esta ação não pode ser desfeita.
            </template>
          </p>
          <div class="flex gap-3 justify-end">
            <button class="btn-secondary" @click="paraExcluir = null">{{ isCIV ? 'Annuler' : 'Cancelar' }}</button>
            <button class="btn-danger" :disabled="excluindo" @click="excluir">
              {{ excluindo ? (isCIV ? 'Suppression…' : 'Excluindo…') : (isCIV ? 'Supprimer' : 'Excluir') }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import axios from 'axios'
import { TIPOS_PRODUTO, MODALIDADES, formatDate } from '../utils/calculos.js'
import { TYPES_PRODUIT, MODALITES, formatDateCIV } from '../utils/calculos_civ.js'
import { usePais } from '../composables/usePais.js'

const { pais, isCIV } = usePais()

// Helpers bilíngues
const tiposAtivos   = computed(() => isCIV.value ? TYPES_PRODUIT : TIPOS_PRODUTO)
const modalAtivas   = computed(() => isCIV.value ? MODALITES     : MODALIDADES)
const fmtData       = iso => isCIV.value ? formatDateCIV(iso) : formatDate(iso)

const produtos  = ref([])
const carregando = ref(true)
const erro      = ref(null)
const modal     = ref(false)
const salvando  = ref(false)
const paraExcluir = ref(null)
const excluindo = ref(false)

const formVazio = () => isCIV.value
  ? { id: null, nom: '', institution: '', type: 'DAT', modalite: 'taux_fixe',
      taux: '', echeance: '', fonds_garanti: true, minimum_xof: 100000, notes: '', critere_rachat: '' }
  : { id: null, nome: '', instituicao: '', tipo: 'CDB', modalidade: 'pos_fixado_cdi',
      taxa: '', vencimento: '', fgc: true, minimo_rs: 100, notas: '', criterio_resgate: '' }

const form = ref(formVazio())

// Campos dinâmicos segundo país
const campoNome        = computed(() => isCIV.value ? 'nom'         : 'nome')
const campoInstituicao = computed(() => isCIV.value ? 'institution' : 'instituicao')
const campoTipo        = computed(() => isCIV.value ? 'type'        : 'tipo')
const campoModalidade  = computed(() => isCIV.value ? 'modalite'    : 'modalidade')
const campoTaxa        = computed(() => isCIV.value ? 'taux'        : 'taxa')
const campoVencimento  = computed(() => isCIV.value ? 'echeance'    : 'vencimento')
const campoFGC         = computed(() => isCIV.value ? 'fonds_garanti' : 'fgc')
const campoMinimo      = computed(() => isCIV.value ? 'minimum_xof' : 'minimo_rs')
const campoNotas       = computed(() => isCIV.value ? 'notes'       : 'notas')

const TIPOS_ISENTOS_IR = ['LCI','LCA','CRI','CRA','DEBENTURE_INCENTIVADA']
const TIPOS_EXON_IRVM  = ['BON_TRESOR','OAT','OBLIGATION_TRESOR']
const isentoIR = p => isCIV.value
  ? TIPOS_EXON_IRVM.includes(p.type)
  : TIPOS_ISENTOS_IR.includes(p.tipo)

const grupos = computed(() => {
  const set = new Set()
  tiposAtivos.value.forEach(t => set.add(t.groupe || t.grupo))
  return [...set]
})

const produtosPorGrupo = computed(() => {
  const mapa = {}
  grupos.value.forEach(g => { mapa[g] = [] })
  produtos.value.forEach(p => {
    const tipoKey = isCIV.value ? p.type : p.tipo
    const tipo = tiposAtivos.value.find(t => t.value === tipoKey)
    const g = tipo?.groupe || tipo?.grupo || (isCIV.value ? 'Autres' : 'Outros')
    if (!mapa[g]) mapa[g] = []
    mapa[g].push(p)
  })
  return mapa
})

const labelModalidade = v => {
  const lista = isCIV.value ? MODALITES : MODALIDADES
  return lista.find(m => m.value === v)?.label || v
}

const hintTaxa = computed(() => {
  const v = isCIV.value ? form.value.modalite : form.value.modalidade
  const lista = isCIV.value ? MODALITES : MODALIDADES
  return lista.find(m => m.value === v)?.hint || ''
})

const apiParams = computed(() => `?pais=${pais.value}`)

async function carregar() {
  try {
    carregando.value = true
    erro.value = null
    const res = await axios.get(`/api/produtos${apiParams.value}`)
    produtos.value = res.data
  } catch (e) {
    erro.value = isCIV.value
      ? 'Erreur lors du chargement. Vérifiez que le serveur est en cours d\'exécution.'
      : 'Erro ao carregar produtos. Certifique-se de que o servidor está rodando.'
  } finally {
    carregando.value = false
  }
}

// Recarregar ao trocar país
watch(pais, () => {
  form.value = formVazio()
  carregar()
})

function abrirNovo() {
  form.value = formVazio()
  modal.value = true
}

function editar(p) {
  form.value = { ...p }
  modal.value = true
}

function fecharModal() {
  modal.value = false
}

async function salvar() {
  const n = isCIV.value ? form.value.nom  : form.value.nome
  const t = isCIV.value ? form.value.taux : form.value.taxa
  if (!n || !t) return
  salvando.value = true
  try {
    if (form.value.id) {
      await axios.put(`/api/produtos/${form.value.id}${apiParams.value}`, form.value)
      const idx = produtos.value.findIndex(p => p.id === form.value.id)
      if (idx !== -1) produtos.value[idx] = { ...form.value }
    } else {
      const res = await axios.post(`/api/produtos${apiParams.value}`, form.value)
      produtos.value.push(res.data)
    }
    fecharModal()
  } catch (e) {
    alert((isCIV.value ? 'Erreur : ' : 'Erro ao salvar: ') + (e.response?.data?.error || e.message))
  } finally {
    salvando.value = false
  }
}

function confirmarExcluir(p) {
  paraExcluir.value = p
}

async function excluir() {
  excluindo.value = true
  try {
    await axios.delete(`/api/produtos/${paraExcluir.value.id}${apiParams.value}`)
    produtos.value = produtos.value.filter(p => p.id !== paraExcluir.value.id)
    paraExcluir.value = null
  } catch (e) {
    alert('Erro ao excluir: ' + (e.response?.data?.error || e.message))
  } finally {
    excluindo.value = false
  }
}

onMounted(carregar)
</script>
