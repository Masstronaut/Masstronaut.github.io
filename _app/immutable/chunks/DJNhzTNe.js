const e=`---
title: Recipes
description: How I write recipes as tables, plus every recipe in the vault.
slug: notes/recipes
publish: true
lastmod: 2026-12-09
date: 2026-12-09
aliases:
- Recipes
- Recipe
tags:
- status/evergreen
- topic/food
---

I write recipes as tables instead of ingredient lists plus numbered steps. Ingredients go down the left as rows, steps run across as columns, and a step's cell spans exactly the ingredient rows it acts on. The table is the dependency graph: you can see what goes into what, and what can run in parallel, without holding state in your head.

The format is Michael Chu's **Tabular Recipe Notation**, introduced on [Cooking for Engineers](https://www.cookingforengineers.com/) in 2004.

## The format

Every table starts with two fixed columns, \`Ingredient\` and \`Amount\`, and everything after them is one column per step.

* Steps run left to right. That axis is time.
* A step's cell spans the rows it consumes. Geometry disambiguates "the mixture" — it is whatever rows the cell covers.
* Parallel work shares a column and stacks vertically, like a Gantt chart.
* The last cell spans every row and is the finished dish.
* Blank step headers mark a table as a recipe. A table with real column headers stays an ordinary table.

## Writing one

* Order ingredients by first use, reordering until each step's inputs sit in adjacent rows.
* Repeat the step text on every row it covers. Adjacent identical cells merge into one \`rowspan\`; adjacent empty cells merge into one blank block.
* Only step columns merge. \`Ingredient\` and \`Amount\` never do, so two identical rows stay two rows.
* An ingredient split across the process gets two rows with their own amounts — honey for the base and honey for the topping are separate rows.
* Keep step labels short. The cell is an instruction, not a sentence.

## Recipes

Dishes:

* [Overnight oats tiramisu](Overnight%20oats%20tiramisu.md)
* [Miso white beans](Miso%20white%20beans.md)
* [Smash burger](Smash%20burger.md)
* *Hojicha braised chicken thigh*
* *Marsala braised chicken thigh*
* [Steamed tofu and shrimp](Steamed%20tofu%20and%20shrimp.md)
* [Pasta Arabica](Pasta%20Arabica.md)
* [Gold Mac n Cheese](Gold%20Mac%20n%20Cheese.md)
* *Cajun Gumbo*
* [Avocado toast](avocado-toast.md)
* *BBQ skewer*

Drinks:

* [Hot chocolate](Hot%20chocolate.md)

Methods and components:

* *Braised meat*
* *Broccoli*
* *Meringue*
* *Brown butter*
`;export{e as default};
