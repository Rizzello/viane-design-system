---
theme: '@rizzello/slidev-theme-viane'
title: Viane — Design for clarity
favicon: '${BASE_URL}favicon.svg'
author: Paolo Rizzello
layout: cover
colorSchema: auto
routerMode: hash
canvasWidth: 960
aspectRatio: 16/9
fonts:
  provider: none
transition: none
defaults:
  brand: rizzello.dev
---

<div class="eyebrow">VIANE / PERSONAL DESIGN SYSTEM</div>

# Design for clarity.

Typography, modular geometry and technical communication.

<div class="speaker">Paolo Rizzello · rizzello.dev</div>

---
layout: section
---

<div class="chapter">01</div>

# Software engineering

Understanding problems, evaluating solutions.

---
layout: default
---

# What problem are we solving?

- Object creation is becoming complex.
- Concrete implementations are tightly coupled.
- Creation logic is scattered across the codebase.
- We need to manage variation explicitly.

---
layout: two-cols
---

# Two approaches to object creation

::left::

## Factory Method

- Creates a product.
- Delegates creation to a method.
- Lets subclasses vary the product.

::right::

## Abstract Factory

- Creates families of related products.
- Uses a factory object.
- Keeps product variants compatible.

---
layout: code
---

# Encapsulating behavior

```java
public interface PricingStrategy {
    BigDecimal calculate(Order order);
}
```

A stable contract lets the caller select behavior without knowing the implementation.

---
layout: diagram
---

# Strategy pattern

```mermaid {scale: 1.1}
flowchart LR
    Service[Pricing service] -->|uses| Strategy[Pricing strategy]
    Strategy -.-> Standard[Standard pricing]
    Strategy -.-> Discount[Discount pricing]
```

<p class="viane-meta">PricingService depends on the interface; both concrete strategies implement it.</p>

---
layout: default
---

# Security considerations

<Callout type="warning" title="Trust boundaries">

Validate untrusted inputs at the appropriate boundary. Do not rely on presentation-layer validation alone.

</Callout>

---
layout: quote
---

> A pattern is a decision, not a requirement.

Consider the cost of the abstraction.

---
layout: end
---

# Thank you.

<a href="https://rizzello.dev"><strong>rizzello.dev</strong></a>

Paolo Rizzello · Software Engineer
