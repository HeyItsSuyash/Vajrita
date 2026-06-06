````md id="vajrita-master-brand-spec"
# Vajrita — Master Brand, UI/UX & Content Specification

---

# Vajrita

## Brand Positioning

Vajrita is a modern emergency safety platform designed for moments when every second matters.

It combines:
- instant SOS alerts
- live location tracking
- trusted emergency contacts
- fake call escape systems
- real-time emergency communication

into a single minimal, fast, and emotionally reassuring experience.

The app should feel like:
> “A premium intelligent emergency-response operating system.”

---

# Core Brand Emotion

The app must emotionally communicate:

- protection
- confidence
- calm during chaos
- speed
- trust
- preparedness
- intelligence
- reassurance

Vajrita should NEVER feel:
- childish
- over-gamified
- cluttered
- flashy
- generic
- hospital-themed
- cartoonish

---

# Primary Taglines

## Main Tagline

# “Help. Instantly.”

---

## Secondary Taglines

- “Your safety network in one tap.”
- “Because every second matters.”
- “Protection powered by connection.”
- “Emergency response, reimagined.”
- “Never face danger alone.”
- “Stay protected everywhere.”
- “Built for moments that matter.”

---

# Design Philosophy

The UI should combine:
- fintech-grade visual clarity
- modern cyber-security aesthetics
- emergency-first UX
- premium dark UI styling
- futuristic but realistic interfaces

Visual inspiration should come from:
- Revolut
- CRED
- Tesla UI
- Apple emergency interfaces
- Nothing UI
- premium banking apps

---

# Overall Visual Identity

The app should visually feel like:
- a premium safety-tech startup
- a futuristic emergency system
- a modern tactical companion
- emotionally reassuring technology

The interface should heavily use:
- floating cards
- layered surfaces
- rounded layouts
- large breathing spaces
- bottom-heavy interaction zones
- modular UI blocks
- smooth microinteractions

---

# Color System

## Primary Brand Red

Used for:
- SOS
- active buttons
- alerts
- highlights

HEX:
```css
#E50914
````

---

## Deep Alert Red

Used for:

* gradients
* pressed states
* emergency overlays

HEX:

```css
#B20610
```

---

## Primary Background Black

HEX:

```css
#0D0D0D
```

Used for:

* app background
* immersive screens
* emergency mode

---

## Card Surface

HEX:

```css
#1A1A1A
```

Used for:

* cards
* bottom sheets
* navigation surfaces

---

## Elevated Surface

HEX:

```css
#232323
```

Used for:

* floating containers
* active cards
* overlays

---

## Primary White

HEX:

```css
#FFFFFF
```

Used for:

* headings
* icons
* action text

---

## Secondary Gray

HEX:

```css
#A1A1A1
```

Used for:

* metadata
* inactive states
* descriptions

---

## Success Green

HEX:

```css
#00C853
```

Used for:

* verified badges
* tracking active
* successful SOS

---

# Typography System

Typography should feel:

* modern
* premium
* clean
* readable under stress

DO NOT use:

* generic Android typography
* playful fonts
* thin unreadable fonts

---

# Primary Font

## Satoshi

Usage:

* headings
* branding
* buttons
* navigation labels

Weights:

* Medium
* Bold
* Black

Reason:

* startup-grade premium aesthetic
* modern UI appearance
* highly fashionable

---

# Secondary Font

## Inter

Usage:

* body text
* metadata
* descriptions
* tracking information

Reason:

* excellent readability
* accessibility
* clean spacing

---

# Typography Scale

## Hero Heading

Font:

```txt
Satoshi Black
```

Size:

```txt
38–42
```

Line Height:

```txt
110%
```

Letter Spacing:

```txt
-1%
```

---

## Section Heading

Font:

```txt
Satoshi Bold
```

Size:

```txt
24–28
```

---

## Card Heading

Font:

```txt
Satoshi Medium
```

Size:

```txt
18–20
```

---

## Body Text

Font:

```txt
Inter Regular
```

Size:

```txt
15–16
```

---

## Metadata

Font:

```txt
Inter Medium
```

Size:

```txt
13–14
```

Color:

```css
#A1A1A1
```

---

# Layout System

The app should use:

* layered vertical layouts
* modular content sections
* floating navigation
* card-based grouping
* large spacing hierarchy

---

# Spacing Rules

## Screen Padding

```txt
20px–24px
```

---

## Card Gap

```txt
16px
```

---

## Section Gap

```txt
24px–32px
```

---

# Card Design System

Cards are the PRIMARY UI pattern.

The app must heavily use:

* floating cards
* elevated surfaces
* rounded containers
* layered shadows

---

# Card Shape

Border Radius:

```txt
24px
```

---

# Card Background

Default:

```css
#1A1A1A
```

Elevated:

```css
#232323
```

---

# Card Borders

Use extremely subtle borders only.

```css
rgba(255,255,255,0.04)
```

---

# Card Shadows

Use:

* soft ambient shadows
* diffused depth

DO NOT use:

* harsh Android shadows
* heavy neumorphism
* glowing outlines everywhere

Shadow:

```css
shadow-opacity: 0.12
shadow-radius: 20
shadow-offset-y: 8
```

---

# UI Trend Direction

The app should follow modern trends such as:

* floating bottom navigation
* rounded action pills
* glassmorphism overlays
* minimal dashboards
* layered surfaces
* bottom sheets
* swipeable cards
* smooth transitions

---

# Home Screen Structure

The home screen should contain:

1. Greeting Header
2. Large SOS CTA
3. Quick Action Cards
4. Trusted Contacts
5. Safety Status Section
6. Floating Bottom Navigation

---

# Header Design

Top Left:

* profile avatar
* greeting
* user name

Top Right:

* settings
* notifications

The header should feel:

* spacious
* calm
* premium

---

# SOS Button Design

The SOS button is the visual centerpiece of the app.

---

# SOS Structure

Shape:

```txt
Perfect Circle
```

Size:

```txt
180px–220px
```

Placement:

```txt
Centered
```

---

# SOS Visual Style

Background:

```css
Linear gradient:
#E50914 → #B20610
```

Glow:

```css
rgba(229,9,20,0.25)
```

---

# SOS Typography

Text:

```txt
SOS
```

Font:

```txt
Satoshi Black
```

Size:

```txt
34–38
```

Color:

```css
#FFFFFF
```

---

# SOS Animations

Idle State:

* subtle breathing pulse
* glowing ambient shadow

Pressed State:

* slight scale-down
* ripple expansion
* haptic vibration

Emergency Activation:

* expanding radial wave
* red flash overlay
* loading ring animation

Animation Duration:

```txt
200ms–400ms
```

---

# Quick Action Cards

Actions:

* Live Tracking
* Fake Call
* Emergency Call
* Nearby Help

---

# Quick Action Card Design

Style:

* horizontal floating cards
* icon on left
* title + description
* soft red accent line

Height:

```txt
88px–100px
```

Radius:

```txt
22px
```

---

# Trusted Contact Cards

Each contact card should contain:

* avatar
* name
* relationship
* verified badge
* quick call action

Interaction:

* swipe to delete
* hold for actions
* tap for details

---

# Verification Badge

Style:

* rounded green pill
* minimal appearance

Text:

```txt
Verified
```

---

# Live Tracking Screen

The live tracking experience should feel:

* tactical
* secure
* calm
* intelligent

---

# Live Tracking Layout

Top:

* tracking status
* timer
* active recipients

Middle:

* full-width map

Bottom:

* floating controls panel

---

# Map Styling

Use:

* dark theme map
* red tracking markers
* glowing pulse indicators

Marker Animation:

* soft ping effect

---

# Floating Bottom Navigation

Navigation should FLOAT above the interface.

---

# Navigation Container

Style:

* pill-shaped
* glassmorphism-inspired
* elevated surface
* floating appearance

Height:

```txt
72px
```

Radius:

```txt
999px
```

---

# Navigation Icons

Use:

* Lucide Icons
  OR
* Phosphor Icons

Style:

* outline
* rounded strokes
* minimal

Stroke Width:

```txt
1.8–2
```

---

# Navigation States

Active:

* red filled background
* white icon

Inactive:

* gray icon

---

# Fake Call Screen Design

The fake call interface must imitate:

* modern Android incoming calls
* realistic call UI behavior

---

# Incoming Call Screen

Background:

* blurred dark overlay

Center:

* caller avatar
* contact name
* “Incoming Call”

Bottom:

* accept/reject actions

---

# Fake Call Animations

Incoming:

* avatar pulse
* ringtone glow
* vibration sync

Accept:

* smooth fade
* slide-up controls
* call timer transition

---

# Active Call Interface

Features:

* timer
* mute
* speaker
* keypad
* end call

Visual feel:

* cinematic
* believable
* premium

---

# Modal Design

All modals should use:

* bottom sheet layouts
* rounded top corners
* blurred backdrop

Radius:

```txt
28px
```

Backdrop:

```css
rgba(0,0,0,0.6)
```

---

# Button Design

Buttons should feel:

* tactile
* chunky
* premium
* highly touchable

---

# Primary Buttons

Height:

```txt
56px
```

Radius:

```txt
18px
```

Background:

```css
#E50914
```

Pressed:

```css
#B20610
```

---

# Secondary Buttons

Background:

```css
#232323
```

Border:

```css
rgba(255,255,255,0.05)
```

---

# Animation System

Use:

* React Native Reanimated
* Moti

Animations should feel:

* smooth
* fluid
* subtle
* emotionally reassuring

DO NOT:

* overanimate
* bounce excessively
* use flashy transitions

---

# Motion Principles

Every interaction must provide:

* visual feedback
* tactile feel
* emotional reassurance

---

# Required Animations

## SOS Pulse

Continuous breathing glow.

---

## Card Press

Scale:

```txt
0.97
```

Duration:

```txt
120ms
```

---

## Screen Transitions

Style:

* fade
* slight upward motion

Duration:

```txt
250ms
```

---

## Bottom Sheets

Style:

* smooth spring rise
* backdrop fade

---

# Accessibility Rules

MANDATORY:

* high contrast
* large touch targets
* readable typography
* emergency-first usability

Minimum Touch Target:

```txt
48x48
```

Preferred:

```txt
56x56
```

---

# App Narrative

Vajrita exists for moments when safety matters most.

The app is designed to help users:

* instantly alert trusted people
* share live location
* escape uncomfortable situations
* stay connected during emergencies

without panic or complexity.

---

# App Store Description

Vajrita is an intelligent emergency safety platform that helps users instantly alert trusted contacts, share live location, and access emergency tools during critical moments.

Built with speed, simplicity, and reliability at its core, Vajrita transforms your phone into a real-time emergency response companion.

Features include:

* SOS alerts
* trusted emergency contacts
* live location tracking
* fake incoming calls
* emergency communication tools

---

# Home Screen Content

Greeting Examples:

* “Stay Safe.”
* “You are protected.”
* “Emergency assistance is one tap away.”
* “Your safety network is active.”

---

# SOS Content

Heading:

```txt
Emergency SOS
```

Subheading:

```txt
Instantly alert trusted contacts with your live location.
```

---

# Emergency Alert Message

```txt
EMERGENCY ALERT

{Name} may be in danger and needs immediate attention.

Live Location:
{location_link}

Tracking has started.

Please contact them immediately.

— Sent via Vajrita
```

---

# Trusted Contacts Content

Heading:

```txt
Trusted Contacts
```

Description:

```txt
Add people you trust for emergency alerts and live tracking.
```

Empty State:

```txt
You haven’t added any trusted contacts yet.
```

---

# Live Tracking Content

Heading:

```txt
Live Tracking
```

Description:

```txt
Share your real-time location securely with trusted contacts.
```

Tracking States:

* “Tracking Active”
* “Connected Securely”
* “Live session running”

---

# Fake Call Content

Heading:

```txt
Fake Incoming Call
```

Description:

```txt
Simulate an incoming call to escape uncomfortable situations.
```

Incoming Screen Text:

* “Incoming Call”
* “Swipe to Answer”
* “Decline”
* “Accept”

---

# OTP Authentication Content

Heading:

```txt
Verify Your Number
```

Description:

```txt
We use OTP verification to keep your emergency network secure.
```

Buttons:

* “Send OTP”
* “Verify”
* “Resend Code”

---

# Vision Narrative

Vajrita aims to evolve into a complete intelligent safety ecosystem combining:

* emergency response
* AI risk awareness
* evidence protection
* intelligent assistance
* real-time safety intelligence

while remaining simple enough for anyone to use instantly.

---

# Final Brand Statement

# “Vajrita exists for the moments when safety matters most.”

```
```
