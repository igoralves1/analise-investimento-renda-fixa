<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">

    <!-- Hero -->
    <section class="space-y-3">
      <div class="flex items-center gap-3">
        <span class="text-4xl">🇨🇮</span>
        <div>
          <h1 class="text-3xl font-black text-white">Revenu fixe en Côte d'Ivoire</h1>
          <p class="text-gray-400 text-sm mt-1">
            Comparez DAT, Bons du Trésor et OAT avec le rendement <strong class="text-white">net d'IRVM réel</strong> —
            pas seulement le taux affiché par votre banque.
          </p>
        </div>
      </div>

      <!-- Stats rapides -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
        <div class="card text-center space-y-1">
          <p class="text-xs text-gray-500 uppercase tracking-wider">Taux BCEAO</p>
          <p class="text-2xl font-black text-green-400">3,00 %</p>
          <p class="text-xs text-gray-600">depuis mars 2026</p>
        </div>
        <div class="card text-center space-y-1">
          <p class="text-xs text-gray-500 uppercase tracking-wider">IRVM sur DAT</p>
          <p class="text-2xl font-black text-red-400">15 %</p>
          <p class="text-xs text-gray-600">retenu à la source</p>
        </div>
        <div class="card text-center space-y-1">
          <p class="text-xs text-gray-500 uppercase tracking-wider">IRVM — Titres d'État</p>
          <p class="text-2xl font-black text-green-400">0 %</p>
          <p class="text-xs text-gray-600">BAT & OAT exonérés</p>
        </div>
        <div class="card text-center space-y-1">
          <p class="text-xs text-gray-500 uppercase tracking-wider">Garantie FGDR</p>
          <p class="text-2xl font-black text-blue-400">5 M</p>
          <p class="text-xs text-gray-600">FCFA par déposant</p>
        </div>
      </div>
    </section>

    <!-- Les produits disponibles -->
    <section class="card space-y-5">
      <h2 class="text-xl font-bold text-white">Les produits de placement en renda fixa</h2>
      <p class="text-gray-400 text-sm">
        En Côte d'Ivoire, les placements à revenu fixe se répartissent en trois grandes familles,
        avec des règles fiscales très différentes.
      </p>

      <div class="space-y-4">

        <!-- Bancaire -->
        <div class="border border-gray-700 rounded-xl p-4 space-y-3">
          <div class="flex items-center gap-2">
            <span class="tag">Bancaire</span>
            <span class="badge-red">IRVM 15 %</span>
          </div>
          <div class="grid sm:grid-cols-2 gap-3 text-sm">
            <div class="bg-gray-800/50 rounded-xl p-3 space-y-1">
              <p class="font-semibold text-white">DAT — Dépôt à Terme</p>
              <p class="text-gray-400 text-xs leading-relaxed">
                Équivalent du CDB brésilien. Vous immobilisez un capital pendant une durée fixe
                (3, 6, 12 ou 24 mois) en échange d'un taux convenu. L'IRVM de 15 % est retenu
                à la source sur les intérêts au moment du versement.
              </p>
              <p class="text-yellow-400 text-xs font-semibold">Taux typiques 2026 : 3,5 % – 7,5 % bruts</p>
            </div>
            <div class="bg-gray-800/50 rounded-xl p-3 space-y-1">
              <p class="font-semibold text-white">Compte d'épargne réglementé</p>
              <p class="text-gray-400 text-xs leading-relaxed">
                Compte liquide avec taux généralement bas (autour du taux BCEAO).
                Accessible sans blocage. IRVM 15 % sur les intérêts.
              </p>
              <p class="text-yellow-400 text-xs font-semibold">Taux typiques 2026 : 3,0 % – 3,5 %</p>
            </div>
          </div>
        </div>

        <!-- Titres d'État -->
        <div class="border border-green-800/50 rounded-xl p-4 space-y-3">
          <div class="flex items-center gap-2">
            <span class="tag">Titres d'État UEMOA</span>
            <span class="badge-green">Exonéré IRVM</span>
          </div>
          <div class="grid sm:grid-cols-3 gap-3 text-sm">
            <div class="bg-gray-800/50 rounded-xl p-3 space-y-1">
              <p class="font-semibold text-white">BAT — Bon Assimilable du Trésor</p>
              <p class="text-gray-400 text-xs leading-relaxed">
                Titre à court terme (91, 182, 364 jours). Émis par adjudication via UMOA-Titres.
                Accessible au grand public via la Banque du Trésor (plateforme Baobab) dès 10 000 FCFA.
                <strong class="text-green-400">Aucun IRVM</strong>.
              </p>
              <p class="text-green-400 text-xs font-semibold">Taux retail mai 2026 : 3,75 % – 5,00 %</p>
            </div>
            <div class="bg-gray-800/50 rounded-xl p-3 space-y-1">
              <p class="font-semibold text-white">OAT — Obligation Assimilable du Trésor</p>
              <p class="text-gray-400 text-xs leading-relaxed">
                Obligation d'État à moyen terme (2, 3, 5 ans). Coupon annuel fixe.
                <strong class="text-green-400">Aucun IRVM</strong>. Marché secondaire via BRVM.
              </p>
              <p class="text-green-400 text-xs font-semibold">Rendements mai 2026 : 6,44 % (3 ans) — 7,16 % (5 ans)</p>
            </div>
            <div class="bg-gray-800/50 rounded-xl p-3 space-y-1">
              <p class="font-semibold text-white">Obligation du Trésor (long terme)</p>
              <p class="text-gray-400 text-xs leading-relaxed">
                Titres de maturité 7 à 10 ans. Généralement réservés aux investisseurs institutionnels
                sur le marché primaire UMOA-Titres. Retail possible via BRVM.
              </p>
              <p class="text-green-400 text-xs font-semibold">Taux : 7,40 %+ (7 ans)</p>
            </div>
          </div>
        </div>

        <!-- Marché obligataire privé -->
        <div class="border border-blue-800/50 rounded-xl p-4 space-y-3">
          <div class="flex items-center gap-2">
            <span class="tag">Marché obligataire BRVM</span>
            <span class="badge-blue">IRVM 2 %</span>
          </div>
          <div class="bg-gray-800/50 rounded-xl p-3 space-y-1 text-sm">
            <p class="font-semibold text-white">Obligations d'entreprises</p>
            <p class="text-gray-400 text-xs leading-relaxed">
              Obligations émises par des sociétés cotées sur la BRVM (Bourse Régionale des Valeurs Mobilières).
              Taux supérieur aux titres d'État mais risque émetteur. IRVM de 2 % seulement sur les coupons
              (taux préférentiel pour obligations privées de maturité ≥ 5 ans).
            </p>
            <p class="text-blue-400 text-xs font-semibold">Rendements typiques : 7 % – 9,5 %</p>
          </div>
        </div>

      </div>
    </section>

    <!-- Fiscalité IRVM — tableau comparatif -->
    <section class="card space-y-4">
      <h2 class="text-xl font-bold text-white">Fiscalité : l'IRVM expliqué</h2>
      <p class="text-gray-400 text-sm">
        L'IRVM (Impôt sur le Revenu des Valeurs Mobilières) est un prélèvement <strong class="text-white">forfaitaire et non progressif</strong>.
        Contrairement au Brésil (IR régressif selon la durée), le taux ivoirien dépend du <strong class="text-white">type de produit</strong>,
        pas de la durée de détention.
      </p>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-800">
              <th class="text-left text-gray-500 font-medium py-2 pr-4">Produit</th>
              <th class="text-center text-gray-500 font-medium py-2 px-3">IRVM</th>
              <th class="text-left text-gray-500 font-medium py-2 pl-3">Note</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/50">
            <tr>
              <td class="py-2.5 pr-4 text-white">BAT / OAT / Obligations du Trésor CI</td>
              <td class="py-2.5 px-3 text-center"><span class="badge-green">0 %</span></td>
              <td class="py-2.5 pl-3 text-gray-400 text-xs">Exonéré — titres d'État UEMOA (CGI art. 242)</td>
            </tr>
            <tr>
              <td class="py-2.5 pr-4 text-white">Obligations d'entreprises BRVM (≥ 5 ans)</td>
              <td class="py-2.5 px-3 text-center"><span class="badge-blue">2 %</span></td>
              <td class="py-2.5 pl-3 text-gray-400 text-xs">Taux réduit — obligations privées long terme</td>
            </tr>
            <tr>
              <td class="py-2.5 pr-4 text-white">DAT — Dépôt à Terme bancaire</td>
              <td class="py-2.5 px-3 text-center"><span class="badge-red">15 %</span></td>
              <td class="py-2.5 pl-3 text-gray-400 text-xs">Retenu à la source par la banque sur les intérêts</td>
            </tr>
            <tr>
              <td class="py-2.5 pr-4 text-white">Compte d'épargne</td>
              <td class="py-2.5 px-3 text-center"><span class="badge-red">15 %</span></td>
              <td class="py-2.5 pl-3 text-gray-400 text-xs">Idem DAT — retenu à la source</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="bg-green-900/20 border border-green-800/50 rounded-xl p-4 text-sm space-y-1">
        <p class="text-green-300 font-semibold">💡 Avantage clé des titres d'État</p>
        <p class="text-gray-400">
          Un BAT à 5,00 % net (exonéré) vaut mieux qu'un DAT à 5,25 % brut après 15 % d'IRVM
          (→ 4,46 % net). Pour un investissement de 10 000 000 FCFA sur 12 mois,
          la différence est de <strong class="text-green-400">+53 750 FCFA</strong> en faveur du BAT.
        </p>
      </div>
    </section>

    <!-- Simulation réelle mai 2026 -->
    <section class="card space-y-6">
      <div class="flex items-center gap-3">
        <span class="text-2xl">📊</span>
        <div>
          <h2 class="text-xl font-bold text-white">Simulation réelle — mai 2026</h2>
          <p class="text-gray-400 text-sm">10 000 000 FCFA investis sur 12 mois. Taux BCEAO : 3,00 %.</p>
        </div>
      </div>

      <!-- Comparaison 3 produits -->
      <div class="grid sm:grid-cols-3 gap-4 text-sm">

        <!-- BAT 364j -->
        <div class="border border-green-700/50 rounded-xl p-4 space-y-3 bg-green-950/20">
          <div class="flex items-center gap-2">
            <span class="badge-green">Titres d'État</span>
          </div>
          <p class="font-semibold text-white">BAT 364 jours — 5,00 %</p>
          <div class="space-y-1.5 text-xs">
            <div class="flex justify-between text-gray-400"><span>Gain brut</span><span class="text-white">500 000 FCFA</span></div>
            <div class="flex justify-between text-gray-400"><span>IRVM (0 %)</span><span class="text-green-400 font-semibold">0 FCFA</span></div>
            <div class="flex justify-between text-gray-400 border-t border-gray-700 pt-1.5 mt-1"><span>Gain net</span><span class="text-green-400 font-bold">500 000 FCFA</span></div>
            <div class="flex justify-between text-gray-400"><span>Montant final</span><span class="text-white font-bold">10 500 000 FCFA</span></div>
          </div>
          <p class="text-green-400 font-bold text-sm">Taux net : 5,00 %</p>
        </div>

        <!-- DAT 12 mois -->
        <div class="border border-yellow-700/50 rounded-xl p-4 space-y-3 bg-yellow-950/20">
          <div class="flex items-center gap-2">
            <span class="badge-yellow">Bancaire</span>
          </div>
          <p class="font-semibold text-white">DAT NSIA 12 mois — 5,25 %</p>
          <div class="space-y-1.5 text-xs">
            <div class="flex justify-between text-gray-400"><span>Gain brut</span><span class="text-white">525 000 FCFA</span></div>
            <div class="flex justify-between text-gray-400"><span>IRVM (15 %)</span><span class="text-red-400 font-semibold">−78 750 FCFA</span></div>
            <div class="flex justify-between text-gray-400 border-t border-gray-700 pt-1.5 mt-1"><span>Gain net</span><span class="text-yellow-400 font-bold">446 250 FCFA</span></div>
            <div class="flex justify-between text-gray-400"><span>Montant final</span><span class="text-white font-bold">10 446 250 FCFA</span></div>
          </div>
          <p class="text-yellow-400 font-bold text-sm">Taux net réel : 4,46 %</p>
        </div>

        <!-- OAT 3 ans -->
        <div class="border border-green-700/50 rounded-xl p-4 space-y-3 bg-green-950/20">
          <div class="flex items-center gap-2">
            <span class="badge-green">Titres d'État</span>
          </div>
          <p class="font-semibold text-white">OAT 3 ans — 6,44 % / an</p>
          <div class="space-y-1.5 text-xs">
            <div class="flex justify-between text-gray-400"><span>Coupon annuel brut</span><span class="text-white">644 000 FCFA</span></div>
            <div class="flex justify-between text-gray-400"><span>IRVM (0 %)</span><span class="text-green-400 font-semibold">0 FCFA</span></div>
            <div class="flex justify-between text-gray-400 border-t border-gray-700 pt-1.5 mt-1"><span>Coupon annuel net</span><span class="text-green-400 font-bold">644 000 FCFA</span></div>
            <div class="flex justify-between text-gray-400"><span>Montant final (3 ans)</span><span class="text-white font-bold">11 932 000 FCFA</span></div>
          </div>
          <p class="text-green-400 font-bold text-sm">Taux net : 6,44 % / an</p>
        </div>

      </div>

      <div class="bg-orange-950/30 border border-orange-800/40 rounded-xl p-4 text-xs text-gray-400">
        <p><strong class="text-orange-300">Conclusion :</strong> Taux nominal ≠ taux net.
        Le DAT à 5,25 % rapporte <em>moins</em> que le BAT à 5,00 % à cause de l'IRVM 15 %.
        Pour l'OAT 3 ans, le gain sur 3 ans est de <strong class="text-green-400">1 932 000 FCFA nets</strong>
        sans aucun impôt — vs 1 338 750 FCFA nets pour un DAT hypothétique au même taux avec 15 % d'IRVM.
        Différence : <strong class="text-green-400">+593 250 FCFA</strong> en faveur de l'OAT.</p>
      </div>
    </section>

    <!-- FGDR-UMOA -->
    <section class="card space-y-4">
      <h2 class="text-xl font-bold text-white">FGDR-UMOA — La garantie des dépôts</h2>
      <p class="text-gray-400 text-sm">
        Le Fonds de Garantie des Dépôts et de Résolution de l'UMOA (FGDR-UMOA) est l'équivalent du FGC brésilien.
        Créé en 2014, il couvre les 8 pays membres de l'UEMOA dont la Côte d'Ivoire.
      </p>
      <div class="grid sm:grid-cols-3 gap-3 text-sm">
        <div class="bg-blue-950/40 border border-blue-800/50 rounded-xl p-4 text-center space-y-1">
          <p class="text-blue-300 font-bold text-2xl">5 000 000</p>
          <p class="text-gray-400 text-xs">FCFA par déposant par institution</p>
        </div>
        <div class="bg-blue-950/40 border border-blue-800/50 rounded-xl p-4 text-center space-y-1">
          <p class="text-blue-300 font-bold text-2xl">247</p>
          <p class="text-gray-400 text-xs">institutions membres (banques + microfinance)</p>
        </div>
        <div class="bg-blue-950/40 border border-blue-800/50 rounded-xl p-4 text-center space-y-1">
          <p class="text-blue-300 font-bold text-2xl">101 Mrd</p>
          <p class="text-gray-400 text-xs">FCFA de réserves techniques (2023)</p>
        </div>
      </div>
      <div class="bg-yellow-900/20 border border-yellow-800/40 rounded-xl p-4 text-xs space-y-1.5">
        <p class="text-yellow-300 font-semibold">Points importants</p>
        <ul class="text-gray-400 space-y-1">
          <li class="flex gap-2"><span class="text-yellow-400 shrink-0">▸</span><span>Les <strong class="text-white">titres d'État (BAT/OAT)</strong> ne sont PAS couverts par le FGDR — ils sont une créance directe sur l'État, sans garantie de dépôt.</span></li>
          <li class="flex gap-2"><span class="text-yellow-400 shrink-0">▸</span><span>Les <strong class="text-white">DAT et comptes d'épargne bancaires</strong> sont couverts jusqu'à 5 000 000 FCFA par banque.</span></li>
          <li class="flex gap-2"><span class="text-yellow-400 shrink-0">▸</span><span>Le plafond de 5 M FCFA est <strong class="text-white">bien inférieur</strong> au FGC brésilien (250 000 R$ ≈ 165 M FCFA) — diversifiez sur plusieurs banques si votre encours dépasse ce seuil.</span></li>
        </ul>
      </div>
    </section>

    <!-- BCEAO — le rôle de la banque centrale -->
    <section class="card space-y-4">
      <h2 class="text-xl font-bold text-white">Le BCEAO et son taux directeur</h2>
      <p class="text-gray-400 text-sm">
        La Banque Centrale des États de l'Afrique de l'Ouest (BCEAO) fixe le taux directeur commun aux 8 pays de l'UEMOA.
        Ce taux influence directement les rendements des placements bancaires et sert de référence pour les adjudications de titres du Trésor.
      </p>
      <div class="grid sm:grid-cols-2 gap-4 text-sm">
        <div class="bg-gray-800/50 rounded-xl p-4 space-y-2">
          <p class="text-gray-400 text-xs uppercase tracking-wider font-semibold">Historique récent</p>
          <div class="space-y-1.5 text-xs">
            <div class="flex justify-between text-gray-400"><span>2023 (pic)</span><span class="text-white">3,50 %</span></div>
            <div class="flex justify-between text-gray-400"><span>Juin 2025</span><span class="text-white">3,25 % (−25 bps)</span></div>
            <div class="flex justify-between text-gray-400 font-semibold"><span class="text-green-400">Mars 2026 (actuel)</span><span class="text-green-400">3,00 % (−25 bps)</span></div>
          </div>
          <p class="text-xs text-gray-600 pt-1">Cycle d'assouplissement sur fond d'inflation à 0 % et croissance UEMOA à 6,7 % en 2025.</p>
        </div>
        <div class="bg-gray-800/50 rounded-xl p-4 space-y-2">
          <p class="text-gray-400 text-xs uppercase tracking-wider font-semibold">Impact sur vos placements</p>
          <ul class="text-xs text-gray-400 space-y-1.5">
            <li class="flex gap-2"><span class="text-blue-400 shrink-0">▸</span><span>Baisse du taux directeur → baisse des rendements des nouvelles émissions de BAT/OAT</span></li>
            <li class="flex gap-2"><span class="text-blue-400 shrink-0">▸</span><span>Les OAT déjà émises à taux élevé (ex. 7,16 %) conservent leur coupon — avantage aux détenteurs actuels</span></li>
            <li class="flex gap-2"><span class="text-blue-400 shrink-0">▸</span><span>Les DAT renégociés en 2026 sont moins rémunérateurs qu'en 2024-2025</span></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 6 termes critiques (version française) -->
    <section class="card space-y-5">
      <h2 class="text-xl font-bold text-white">Réseau des investissements de renda fixa</h2>

      <!-- Alerte 6 termes -->
      <div class="rounded-2xl border border-orange-700 bg-orange-950/40 p-5 space-y-4">
        <div class="flex items-start gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-orange-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
          <div>
            <p class="text-orange-300 font-bold text-base">Attention à ces 6 termes — la confusion coûte de l'argent</p>
            <p class="text-orange-400/80 text-sm mt-0.5">
              Ces mots sont utilisés par les banques avec des significations précises et distinctes.
              Les confondre est l'erreur la plus fréquente des investisseurs en renda fixa.
            </p>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">

          <!-- 1. Blocage / Indisponibilité -->
          <div class="bg-gray-900/70 border border-orange-800/50 rounded-xl p-4 space-y-1.5">
            <p class="text-orange-300 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
              <span class="w-4 h-4 rounded-full bg-orange-700 text-orange-200 text-[10px] font-bold flex items-center justify-center">1</span>
              Période de blocage
            </p>
            <p class="text-gray-300 text-xs leading-relaxed">
              Durée minimale pendant laquelle <strong class="text-white">aucun retrait n'est possible</strong> — ni partiel, ni total.
              Pour un DAT de 12 mois, les fonds sont bloqués jusqu'à l'échéance.
            </p>
            <p class="text-orange-400 text-xs font-semibold">DAT : durée contractuelle obligatoire.</p>
          </div>

          <!-- 2. Liquidité -->
          <div class="bg-gray-900/70 border border-orange-800/50 rounded-xl p-4 space-y-1.5">
            <p class="text-orange-300 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
              <span class="w-4 h-4 rounded-full bg-orange-700 text-orange-200 text-[10px] font-bold flex items-center justify-center">2</span>
              Liquidité
            </p>
            <p class="text-gray-300 text-xs leading-relaxed">
              Facilité à convertir l'investissement en espèces. Un compte d'épargne est liquide (retrait quotidien).
              Un DAT est <strong class="text-white">illiquide</strong> pendant sa durée. Une OAT peut être vendue en marché secondaire (BRVM) mais avec risque de prix.
            </p>
            <p class="text-orange-400 text-xs font-semibold">BAT/OAT : rachat possible à l'échéance ou en marché secondaire.</p>
          </div>

          <!-- 3. Échéance / Maturité -->
          <div class="bg-gray-900/70 border border-orange-800/50 rounded-xl p-4 space-y-2">
            <p class="text-orange-300 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
              <span class="w-4 h-4 rounded-full bg-orange-700 text-orange-200 text-[10px] font-bold flex items-center justify-center">3</span>
              Échéance / Maturité
            </p>
            <p class="text-gray-300 text-xs leading-relaxed">
              Date à laquelle le capital et les intérêts vous sont remboursés. Elle <strong class="text-white">détermine l'IRVM applicable</strong>
              (taux différent selon le type de produit, pas selon la durée en CI).
            </p>
            <div class="border-t border-orange-800/40 pt-2 space-y-1.5">
              <p class="text-orange-200 text-xs font-semibold">Sortie avant l'échéance → deux situations :</p>
              <div class="flex items-start gap-2 text-xs">
                <span class="mt-0.5 w-2 h-2 rounded-full bg-green-500 shrink-0"></span>
                <p class="text-gray-400"><strong class="text-green-400">Remboursement anticipé (→ point 4) :</strong> si prévu au contrat, la banque rachète au prorata.</p>
              </div>
              <div class="flex items-start gap-2 text-xs">
                <span class="mt-0.5 w-2 h-2 rounded-full bg-red-500 shrink-0"></span>
                <p class="text-gray-400"><strong class="text-red-400">Marché secondaire BRVM (→ point 5) :</strong> vente à un acheteur, prix de marché — risque de décote.</p>
              </div>
            </div>
          </div>

          <!-- 4. Remboursement anticipé -->
          <div class="bg-gray-900/70 border border-green-800/50 rounded-xl p-4 space-y-1.5">
            <p class="text-green-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
              <span class="w-4 h-4 rounded-full bg-green-800 text-green-200 text-[10px] font-bold flex items-center justify-center">4</span>
              Remboursement anticipé
            </p>
            <p class="text-gray-300 text-xs leading-relaxed">
              Lorsqu'une clause contractuelle autorise la banque ou l'État à racheter le titre avant l'échéance.
              Généralement au prorata temporis du taux contractuel. <strong class="text-white">Meilleur scénario</strong> pour une sortie anticipée.
            </p>
            <p class="text-green-500 text-xs font-semibold">Pas de décote — taux garanti pro-rata.</p>
          </div>

          <!-- 5. Marché secondaire BRVM -->
          <div class="bg-gray-900/70 border border-red-800/50 rounded-xl p-4 space-y-1.5">
            <p class="text-red-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
              <span class="w-4 h-4 rounded-full bg-red-800 text-red-200 text-[10px] font-bold flex items-center justify-center">5</span>
              Marché secondaire (BRVM)
            </p>
            <p class="text-gray-300 text-xs leading-relaxed">
              Si la banque ne rachète pas, vous devez trouver un acheteur sur la BRVM.
              Le prix dépend des taux du marché au moment de la vente (<strong class="text-white">mark-to-market</strong>).
              Risque de <strong class="text-red-400">perte en capital</strong> si les taux ont monté.
            </p>
            <p class="text-red-400 text-xs font-semibold">Pire scénario — vérifiez la clause de rachat avant d'investir.</p>
          </div>

          <!-- 6. Retrait partiel vs total -->
          <div class="bg-gray-900/70 border border-yellow-700/50 rounded-xl p-4 space-y-2">
            <p class="text-yellow-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
              <span class="w-4 h-4 rounded-full bg-yellow-800 text-yellow-200 text-[10px] font-bold flex items-center justify-center">6</span>
              Retrait partiel vs. total
            </p>
            <p class="text-gray-300 text-xs leading-relaxed">
              Pour un DAT sans liquidité, si la banque rachète le titre, elle rachète <strong class="text-white">la totalité</strong> —
              il n'existe pas de retrait de 500 000 FCFA sur un DAT de 10 000 000 FCFA.
            </p>
            <div class="space-y-1 pt-1 border-t border-yellow-800/40 text-xs">
              <p class="text-gray-400"><span class="text-green-400 font-semibold">Compte épargne :</span> retrait partiel ou total, n'importe quand.</p>
              <p class="text-gray-400"><span class="text-yellow-400 font-semibold">DAT avec rachat :</span> remboursement total uniquement.</p>
              <p class="text-gray-400"><span class="text-blue-400 font-semibold">BAT/OAT :</span> vente d'un nombre de titres (unités de 10 000 FCFA) — le retrait partiel est possible en vendant seulement une partie.</p>
            </div>
            <p class="text-yellow-500 text-[10px] font-semibold pt-0.5">Stratégie : pour la flexibilité, privilégiez les BAT (divisibles en unités de 10 000 FCFA).</p>
          </div>

          <!-- Résumé -->
          <div class="sm:col-span-2 lg:col-span-3 bg-orange-950/60 border border-orange-700/70 rounded-xl p-4 space-y-2">
            <p class="text-orange-300 font-bold text-xs uppercase tracking-wider">L'ordre qui compte</p>
            <div class="grid sm:grid-cols-4 gap-2 text-xs">
              <div class="flex items-center gap-2">
                <span class="w-5 h-5 rounded-full bg-orange-800 text-orange-200 text-[10px] font-bold flex items-center justify-center shrink-0">1°</span>
                <span class="text-gray-300">Blocage empêche tout retrait</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="w-5 h-5 rounded-full bg-orange-800 text-orange-200 text-[10px] font-bold flex items-center justify-center shrink-0">2°</span>
                <span class="text-gray-300">Échéance définit l'IRVM applicable</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="w-5 h-5 rounded-full bg-orange-800 text-orange-200 text-[10px] font-bold flex items-center justify-center shrink-0">3°</span>
                <span class="text-gray-300">Sortie anticipée → rachat ou marché secondaire</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="w-5 h-5 rounded-full bg-orange-800 text-orange-200 text-[10px] font-bold flex items-center justify-center shrink-0">4°</span>
                <span class="text-gray-300">DAT sans liquidité → retrait total uniquement</span>
              </div>
            </div>
            <p class="text-orange-500 text-[10px] mt-1">Vérifiez ces six points avant de signer tout produit.</p>
          </div>

        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="text-center space-y-4 pb-4">
      <h2 class="text-2xl font-bold text-white">Prêt à calculer sans surprise ?</h2>
      <p class="text-gray-400">Comparez vos produits avec le rendement net réel, IRVM déjà déduit.</p>
      <RouterLink to="/calculadora" class="btn-primary text-base px-8 py-3 inline-block">
        Ouvrir la calculatrice
      </RouterLink>
    </section>

  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
