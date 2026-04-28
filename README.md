# Newsletter Builder – Setup

## Voraussetzungen

- Claude Code installiert
- Figma Personal Access Token (unter figma.com → Settings → Personal Access Tokens)

## Einrichtung

### 1. Figma Token setzen

```bash
export FIGMA_TOKEN=dein_figma_token_hier
```

Dauerhaft (optional, in ~/.bashrc oder ~/.zshrc):

```bash
echo 'export FIGMA_TOKEN=dein_figma_token_hier' >> ~/.zshrc
source ~/.zshrc
```

### 2. Claude Code starten

```bash
cd newsletter-builder
claude
```

Claude liest automatisch die `CLAUDE.md` und startet im Newsletter-Builder-Modus.

## Sicherheitshinweis

- Den Token **niemals** direkt in `CLAUDE.md` oder `settings.json` eintragen
- Token **nicht** in Git committen (`.gitignore` prüfen)
- Token hat nur Read-Zugriff auf Figma — reicht für diesen Workflow

## Projektstruktur

```
newsletter-builder/
├── CLAUDE.md          ← Instruktionen für Claude Code
├── README.md          ← Diese Datei
└── output/            ← Generierte HTML-Newsletter landen hier
```
