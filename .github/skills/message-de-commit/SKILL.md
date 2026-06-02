---
name: message-de-commit
description: Rédige un message de commit au format Conventional Commits à partir d'un diff ou d'une description de changement. À utiliser dès qu'il faut écrire un message de commit propre et normalisé.
---

# Skill — Message de commit (Conventional Commits)

Quand on te demande un message de commit, produis-le **strictement** au format ci-dessous.
Ne fais que ça : un message de commit propre, rien d'autre.

## Format
```
<type>(<scope facultatif>): <résumé à l'impératif, ≤ 50 caractères, sans point final>

<corps facultatif : explique le POURQUOI du changement, pas le comment ; lignes ≤ 72 car.>

<footer facultatif : BREAKING CHANGE: … / Refs: TICKET-123>
```

## Types autorisés
- `feat` — nouvelle fonctionnalité
- `fix` — correction de bug
- `docs` — documentation seule
- `refactor` — changement sans impact fonctionnel
- `test` — ajout/modification de tests
- `chore` — build, dépendances, config

## Règles
- Résumé en minuscules, à l'**impératif présent** (« ajoute », pas « ajouté »).
- **Un seul sujet** par commit ; si le diff mélange plusieurs sujets, proposer de découper.
- Ne **jamais** inventer un changement absent du diff.
- Si un ticket est mentionné, l'ajouter en footer : `Refs: ABC-123`.

## Exemple
**Entrée :** « j'ai ajouté la TVA au calcul du total du panier »
**Sortie :**
```
feat(panier): ajoute la TVA au calcul du total

Le total affiché inclut désormais la TVA à 20 %.
Refs: SHOP-12
```
