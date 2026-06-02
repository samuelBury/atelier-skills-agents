# Atelier — Créer un Skill et un Agent qui l'utilise (Copilot VS Code)

> Atelier préalable au module SDD. Objectif : comprendre, sur un **exemple banal**
> (écrire un message de commit), la mécanique **Skill** (savoir-faire réutilisable)
> et **Agent** (qui mobilise le skill). ~45 min.

## Ce que vous allez apprendre
- Créer un **Skill** : `.github/skills/<nom>/SKILL.md` (frontmatter `name` + `description`).
- Créer un **Agent** : `.github/agents/<nom>.agent.md` (frontmatter `name` + `description`).
- Voir l'agent **déléguer au skill** la partie « comment bien faire ».

## Rappel (la différence)
- **Skill** = un geste précis, toujours pareil. Ici : *mettre un message au format Conventional Commits*.
- **Agent** = un rôle qui orchestre. Ici : *l'assistant de commit* qui regarde le diff et **utilise le skill** pour rédiger.
- Un agent appelle des skills, jamais l'inverse.

---

## Mission (binôme, ~45 min)

### Étape 1 — Créer le Skill (15 min)
Créez `.github/skills/message-de-commit/SKILL.md`. Le dossier **doit** porter le même nom que `name`.
Frontmatter minimal :
```yaml
---
name: message-de-commit
description: Rédige un message de commit Conventional Commits à partir d'un diff ou d'une description.
---
```
Puis, dans le corps, décrivez **le format** (type(scope): résumé, corps = pourquoi), les **types autorisés**
et les **règles** (impératif, ≤ 50 car., un seul sujet…). *(Corrigé fourni dans ce dépôt.)*

### Étape 2 — Créer l'Agent (10 min)
Créez `.github/agents/commiteur.agent.md` :
```yaml
---
name: commiteur
description: Assistant de commit — propose un message propre à partir des changements en cours.
---
```
Dans le corps, dites-lui d'**appliquer le skill `message-de-commit`** et de proposer un découpage si le diff mélange plusieurs sujets.

### Étape 3 — Tester dans Copilot (15 min)
1. Ouvrez ce dossier dans **VS Code** (Copilot connecté).
2. Modifiez `exemple/panier.js` — par ex. faites que `totalPanier` applique la **TVA** (`* (1 + TAUX_TVA)`).
3. Dans Copilot Chat, choisissez l'agent **`commiteur`** (sélecteur de mode), puis :
   > « Propose-moi un message de commit pour mon changement. »
   → L'agent regarde le diff et **applique le skill** → message Conventional Commits.
4. Variante : invoquez le skill seul en tapant **`/message-de-commit`** dans le chat.

### Étape 4 — Itérer (5 min)
Changez une règle du skill (ex. imposez un footer `Refs:`) → relancez l'agent → constatez
que le comportement change **sans toucher à l'agent**. C'est tout l'intérêt : le skill est la brique réutilisable.

---

## Corrigé (réponse attendue)
- Skill complet : [`.github/skills/message-de-commit/SKILL.md`](.github/skills/message-de-commit/SKILL.md)
- Agent complet : [`.github/agents/commiteur.agent.md`](.github/agents/commiteur.agent.md)

**Sortie attendue** après avoir ajouté la TVA à `totalPanier` et demandé un message à l'agent :
```
feat(panier): applique la TVA au calcul du total

Le total retourné par totalPanier inclut désormais la TVA (TAUX_TVA).
```

## Pont vers le module SDD (S2.5)
Ici, l'agent utilise **un** skill banal. Dans l'atelier SDD, le **même principe** s'applique :
un agent lit une **spec** et mobilise des **skills** (conventions de code, tests, format de PR)
pour produire du bon code, puis ouvre la PR. Vous venez d'en voir le mécanisme de base.

## En cas de blocage
- L'agent n'apparaît pas dans le sélecteur ? Vérifiez le chemin `.github/agents/commiteur.agent.md`
  et le frontmatter (`name`, `description`).
- Le skill n'est pas pris en compte ? Le **dossier** doit porter exactement le nom `message-de-commit`,
  et le fichier doit s'appeler `SKILL.md`. Sa `description` doit décrire *quand* l'utiliser.
