<div align="center">

# 🚗 RentalDesk: Design Patterns in Java

**A vehicle rental system that puts the _Strategy_, _State_, _Observer_ and _Singleton_ patterns to work, with an interactive web simulator so you can watch them in action.**

[![CI](https://github.com/may5296007/vehicleRentalJavaDesignPatterns/actions/workflows/ci.yml/badge.svg)](https://github.com/may5296007/vehicleRentalJavaDesignPatterns/actions/workflows/ci.yml)
![Java 21](https://img.shields.io/badge/Java-21-orange?logo=openjdk)
![JUnit 5](https://img.shields.io/badge/tests-24%20passing-brightgreen?logo=junit5)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react)
![Firebase Hosting](https://img.shields.io/badge/hosted%20on-Firebase-ffca28?logo=firebase)

### [▶ Try the live demo](https://rentaldesk-patterns.web.app)

<img src="docs/hero.png" alt="RentalDesk landing page" width="860" />

</div>

---

## Table of contents

1. [What is this?](#what-is-this)
2. [The live simulator](#the-live-simulator)
3. [The business requirements](#the-business-requirements)
4. [Design patterns: what, where and why](#design-patterns-what-where-and-why)
5. [Architecture](#architecture)
6. [SOLID in practice](#solid-in-practice)
7. [Project structure](#project-structure)
8. [Running it locally](#running-it-locally)
9. [Deploying to Firebase](#deploying-to-firebase)
10. [From exam to portfolio: what changed](#from-exam-to-portfolio-what-changed)

---

## What is this?

A car rental agency receives rental requests. Each one must be **validated** against business rules, then **approved or rejected**, and the result must be **communicated** to the customer and to a central **blacklist** of refused drivers.

This started as my final exam for an object-oriented design course (fall 2024), where the task was to refactor a rigid rental system using design patterns. I later rebuilt it into a full project:

| Part | Tech | Purpose |
|---|---|---|
| [`core/`](core) | Java 21, Maven, JUnit 5 | The domain model: the four patterns, fully tested |
| [`web/`](web) | React 19, TypeScript, Vite | An interactive simulator that runs a 1:1 TypeScript port of the domain |
| [`legacy-exam-version/`](legacy-exam-version) | Java (Eclipse) | The original exam submission, kept for comparison |

## The live simulator

<img src="docs/simulator.png" alt="Simulator showing a rejected request" width="860" />

The page lets you:

- **Build a rental request**, or pick a scenario (happy path, too young, retry after refusal, flagged record).
- **Watch the Strategy pipeline** run every validation rule one by one, and **toggle rules on/off at runtime**. That is the Open/Closed principle you can click.
- **See the State machine** move from `PENDING` to `APPROVED` or `REJECTED`, then **try to force an illegal transition** and get an `IllegalStateTransitionException`.
- **See the Observers react**: the customer receives an SMS-style message, and the **Singleton blacklist** records refused drivers. Submit the same driver again and the `BlacklistRule` rejects them.
- **Follow the execution trace**, which lists every method call in order.
- **Browse the real Java source** in a code explorer bundled into the page at build time.

<img src="docs/code-explorer.png" alt="Java code explorer" width="860" />

## The business requirements

The exam specification (translated from French) asked for:

1. **Dynamic validation strategies**: the owner must be able to add new validation rules (e.g. a criminal record check) at any time without modifying the core of the system.
2. **Request states**: a request is _Pending_, _Approved_ or _Rejected_. Transitions are strict: Pending → Approved, Pending → Rejected, and nothing else.
3. **Notifications & logging**: when a decision is made, notify the customer **and** a shared log containing a blacklist of refused drivers. That log must be **centralised, unique and secure**.
4. **SOLID**: the architecture must respect the SOLID principles.

## Design patterns: what, where and why

### 1. Strategy: validation rules (requirement #1)

Every rule implements one interface:

```java
public interface ValidationRule {
    String name();
    ValidationResult validate(RentalRequest request);
}
```

`RentalValidator` keeps a list of rules and runs **all** of them (no short-circuit), so a refused customer gets every reason at once. Adding a policy is one new class plus one call:

```java
validator.addRule(new CriminalRecordRule(Set.of("Jordan Blake")));
```

Implementations: `MinimumAgeRule`, `LicenseClassRule`, `RentalDurationRule`, `BlacklistRule`, `CriminalRecordRule`.

### 2. State: request lifecycle (requirement #2)

`RentalRequest` holds a `RentalState` and delegates to it. It has **no `if/else` on its own status**:

```java
public void approve() { state.approve(this); }
public void reject()  { state.reject(this); }
```

Each state decides what is legal. `PendingState` moves the request forward. `ApprovedState` and `RejectedState` are terminal and throw:

```java
// ApprovedState
public void reject(RentalRequest request) {
    throw new IllegalStateTransitionException(status(), RentalStatus.REJECTED);
}
```

States carry no data, so each one is a single shared instance (`PendingState.INSTANCE`).

```mermaid
stateDiagram-v2
    [*] --> PENDING
    PENDING --> APPROVED : approve()
    PENDING --> REJECTED : reject()
    APPROVED --> [*]
    REJECTED --> [*]
    note right of APPROVED : terminal, throws on any transition
    note right of REJECTED : terminal, throws on any transition
```

### 3. Observer: notifications (requirement #3)

`RentalDesk` publishes every decision to its subscribers:

```java
@FunctionalInterface
public interface RentalObserver {
    void onDecision(RentalRequest request, ValidationReport report);
}
```

`ClientNotifier` messages the customer through an injected channel (console, email, SMS, ...), and `BlacklistLog` records refusals. Because the interface is functional, an audit log can be a one-line lambda.

### 4. Singleton: the blacklist (requirement #3)

The spec asks for a log that is _centralised, unique and secure_. `BlacklistLog` is an **enum singleton**, the approach recommended in _Effective Java_:

```java
public enum BlacklistLog implements RentalObserver {
    INSTANCE;
    private final List<Entry> entries = new CopyOnWriteArrayList<>();
    public List<Entry> entries() { return List.copyOf(entries); }   // read-only view
}
```

- **Unique**: the JVM guarantees one instance, even against reflection and serialization.
- **Thread-safe**: no double-checked locking needed; writes use a `CopyOnWriteArrayList`.
- **Tamper-resistant**: append-only, with no public `remove`/`clear`. Readers get an immutable copy.

The same instance is both an **observer** (it writes) and a dependency of `BlacklistRule` (it reads), which closes the loop: a refused driver is automatically refused next time.

## Architecture

```mermaid
classDiagram
    direction LR
    class RentalDesk {
      +subscribe(RentalObserver)
      +submit(RentalRequest) ValidationReport
    }
    class RentalRequest {
      -RentalState state
      +approve()
      +reject()
      +status() RentalStatus
    }
    class RentalValidator {
      +addRule(ValidationRule)
      +removeRule(ValidationRule)
      +validate(RentalRequest) ValidationReport
    }
    class ValidationRule {
      <<interface>>
      +validate(RentalRequest) ValidationResult
    }
    class RentalState {
      <<interface>>
      +approve(RentalRequest)
      +reject(RentalRequest)
    }
    class RentalObserver {
      <<interface>>
      +onDecision(RentalRequest, ValidationReport)
    }
    class BlacklistLog {
      <<enum singleton>>
      INSTANCE
      +isBlacklisted(String) boolean
    }

    RentalDesk --> RentalValidator
    RentalDesk --> "*" RentalObserver
    RentalDesk ..> RentalRequest
    RentalValidator --> "*" ValidationRule
    RentalRequest --> RentalState
    ValidationRule <|.. MinimumAgeRule
    ValidationRule <|.. LicenseClassRule
    ValidationRule <|.. RentalDurationRule
    ValidationRule <|.. BlacklistRule
    ValidationRule <|.. CriminalRecordRule
    RentalState <|.. PendingState
    RentalState <|.. ApprovedState
    RentalState <|.. RejectedState
    RentalObserver <|.. ClientNotifier
    RentalObserver <|.. BlacklistLog
    BlacklistRule --> BlacklistLog
```

**Flow of one request:** `RentalDesk.submit()` → `RentalValidator` runs every `ValidationRule` → the request's `RentalState` moves to `APPROVED` or `REJECTED` → every `RentalObserver` is notified.

## SOLID in practice

| Principle | Where |
|---|---|
| **S**ingle responsibility | Validation (`RentalValidator`), lifecycle (`RentalState`), orchestration (`RentalDesk`) and notification (`RentalObserver`) are separate classes. |
| **O**pen/closed | New rules and new observers are new classes. No existing code changes (see `CriminalRecordRule`). |
| **L**iskov substitution | Any `ValidationRule`, `RentalState` or `RentalObserver` can replace another; the tests swap in anonymous implementations. |
| **I**nterface segregation | Three small interfaces with one or two methods each. |
| **D**ependency inversion | `RentalDesk` depends only on interfaces, and its validator and observers are injected. |

## Project structure

```
.
├── core/                              # Java 21 domain (Maven)
│   ├── src/main/java/com/vehiclerental/
│   │   ├── RentalDesk.java            # facade: validate → transition → notify
│   │   ├── Main.java                  # console walkthrough of every pattern
│   │   ├── model/                     # RentalRequest, VehicleType, LicenseClass
│   │   ├── state/                     # State pattern
│   │   ├── validation/                # Strategy pattern
│   │   └── notification/              # Observer + Singleton
│   └── src/test/java/...              # 24 JUnit 5 tests
├── web/                               # React + TypeScript simulator (Vite)
│   └── src/
│       ├── domain/                    # 1:1 TypeScript port of the Java classes
│       ├── components/                # UI: simulator, patterns, code explorer...
│       └── data/                      # rules, scenarios, Java sources (raw import)
├── legacy-exam-version/               # original exam code, for comparison
├── docs/                              # screenshots
├── firebase.json                      # Firebase Hosting config
└── .github/workflows/ci.yml           # builds + tests both projects on every push
```

## Running it locally

### Java core

Requires **JDK 21**. No Maven install needed thanks to the wrapper.

```bash
cd core
./mvnw test                 # run the 24 unit tests
./mvnw -q compile exec:java # run the console demo
```

<details>
<summary>Console demo output</summary>

```
== 2. Several rules fail =======================================
  FAIL Minimum age      Driver is 19, must be at least 21
  FAIL Licence class    Moving truck requires CLASS_3, driver holds CLASS_5
  FAIL Rental duration  45 day(s) is outside the allowed 1-30
  PASS Blacklist        Not on the blacklist
  => REJECTED
  [client]    Hi Sam Roy, your Moving truck rental was refused: ...

== 3. Refused driver tries again -> blacklisted ================
  PASS Minimum age      Driver is 25 (minimum 21)
  PASS Licence class    CLASS_3 allows a Moving truck
  PASS Rental duration  3 day(s) is within 1-30
  FAIL Blacklist        Sam Roy was refused previously
  => REJECTED

== 5. Illegal state transition =================================
  [state]     Cannot move a rental request from APPROVED to REJECTED
```
</details>

### Web simulator

Requires **Node 20+**.

```bash
cd web
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into web/dist
```

## Deploying to Firebase

```bash
npm install -g firebase-tools
firebase login
firebase use --add            # pick your Firebase project
firebase deploy --only hosting
```

`firebase.json` runs the web build automatically before each deploy (`predeploy`) and serves `web/dist` with long-term caching for hashed assets.

## From exam to portfolio: what changed

| Concern | Original exam version | Refactored version |
|---|---|---|
| Illegal transitions | Silently ignored (empty methods) | `IllegalStateTransitionException` with from/to states |
| Blacklist log (spec #3) | Not implemented | Enum Singleton: thread-safe, append-only, read-only view |
| Who owns the rules | The request itself (mixed responsibilities) | `RentalValidator` (SRP), injected into `RentalDesk` (DIP) |
| Refusal feedback | A bare `boolean` | `ValidationReport` with the reason from every rule |
| Licences & vehicles | `Map<String, String>` with magic strings | Type-safe enums; Class 3 includes Class 5 |
| State objects | A new instance on every transition | Stateless shared instances |
| Language | French identifiers, auto-generated `TODO` stubs | English, documented with Javadoc |
| Tests & build | None; Eclipse-only; `.class` files committed | 24 JUnit 5 tests, Maven wrapper, GitHub Actions CI |
| Visibility | Console output only | Interactive web simulator on Firebase Hosting |

---

<div align="center">

Built by **Meriem** · [GitHub](https://github.com/may5296007)

</div>
