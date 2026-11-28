# Claude Dusk Theme

![The dusk theme in the Claude desktop app: a rose-to-plum sky with faint stars behind the conversation](docs/screenshot.png)

A look for the Claude desktop app, based on the dusk phase of [circadian-ui](https://circadian.shiftbloom.studio): plum surfaces, warm cream text and an orange accent, over a dusk sky that fades from rose to deep plum, with faint, slowly twinkling stars.

- Dark mode palette taken from circadian-ui's dusk tokens
- A still sky behind the conversation, with frosted glass panels over it
- Bold, tight headings and sans text
- Stars rest when the system asks for reduced motion

The look draws in the Claude desktop app. The terminal and editors keep their own colors.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install dusk-bloom --marketplace shiftbloom-studio/claude-dusk-theme
```

Answer `y` to add the marketplace, then pick a scope.

From a shell:

```
claude plugin install dusk-bloom --marketplace shiftbloom-studio/claude-dusk-theme
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `shiftbloom-studio/claude-dusk-theme`, then Add plugin.

The look applies when a session starts.

> **Where you see it:** the sky appears once a session runs, so send a first message in a new local session. The new-session screen, older chats you have not reopened and cloud sessions keep the app's own look; an older local chat gets the sky again as soon as you send something in it.

## Customize

Everything lives in [`hooks/register.tsx`](hooks/register.tsx): the palette passed to `makeColors`, the sky gradient and stars in `SKY`, and the panel glass in `LOOK`.
