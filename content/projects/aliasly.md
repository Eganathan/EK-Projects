---
title: "Aliasly - Command Aliases with Parameters"
date: 2026-01-28
description: "A small Go CLI for command aliases with parameters and defaults, profiles, sync through your own git repository, shell integration and a local web page. macOS and Linux."
tags: ["cli", "go", "shell", "developer-tools", "productivity", "open-source"]
status: "completed"
ptype: "Command-line tool"
period: "2026"
github: "https://github.com/Eganathan/aliasly"
website: "https://aliasly.eknath.dev"
download: "https://github.com/Eganathan/aliasly/releases/latest"
actions:
  - label: "Cheatsheet"
    url: "https://qref.eknath.dev/tools/aliasly/"
    external: true
source:
  visibility: "public"
  url: "https://github.com/Eganathan/aliasly"
  note: "Apache 2.0 licensed."
stack:
  - group: "CLI"
    items: ["Go", "Cobra", "Viper", "promptui"]
  - group: "Web page"
    items: ["Go net/http", "Embedded HTML, CSS and JavaScript"]
  - group: "Storage"
    items: ["YAML files on your machine", "Your own git repository (optional)"]
  - group: "Distribution"
    items: ["GitHub Releases (macOS and Linux, amd64 and arm64)", "Shell install script"]
languages:
  - { name: "Go", bytes: 69725 }
  - { name: "JavaScript", bytes: 21683 }
  - { name: "HTML", bytes: 19144 }
  - { name: "CSS", bytes: 19053 }
  - { name: "Shell", bytes: 7433 }
flow:
  - "Install with the script, which adds al init to your shell config"
  - "Add an alias with al add, or in the browser with al config"
  - "Mark the parts that change with {{name}} and give them defaults if you like"
  - "Type the alias on its own; open terminals pick up changes"
  - "Group aliases into profiles and share them with al push and al sync"
---

Shell aliases are great until the command needs an argument in the middle. Then you are writing shell functions by hand in `.zshrc`, and forgetting what half of them do. Aliasly keeps them in readable files, with a description and named parameters for each.

```yaml
- name: gp
  command: git push origin {{branch}}
  description: Push to remote branch
  params:
    - name: branch
      default: main
```

`gp` pushes `main`. `gp feature-x` pushes `feature-x`.

For why you might want it and how to install it, see the [Aliasly site](https://aliasly.eknath.dev/). For every command, see the [cheatsheet](https://qref.eknath.dev/tools/aliasly/).

## High-level design

This describes version 0.3.0.

### Goal and limits

When you type a short name, run the long command you saved, for one person on their own machine.

It is **not** a shell, a task runner or a secrets store, and there is no Aliasly server or account.

### Requirements

- Work in Zsh, Bash and Fish, from one list.
- Install as one binary, with nothing else to set up.
- A change shows up in open terminals without restarting them.
- Text typed as a value is never run as code.
- A shared file cannot change anything until you have seen it.
- An AI agent can read the list and check a command without running it.

### Where data lives

Everything is under `~/.config/aliasly/` (`ALIASLY_CONFIG_DIR` or `XDG_CONFIG_HOME` can move it).

| Data | File | Who writes it |
| --- | --- | --- |
| Default aliases and settings | `config.yaml` | `al add`, the web page, you |
| One profile each | `profiles/<name>.aliasly.yaml` | `al add -p`, the web page, `al sync` |
| Which profile is in use | `active` | `al use`, the web page |
| Local copy of your repository | `source/` | `al sync`, `al push` |
| Last commit you synced | `synced` | `al sync`, `al push` |

### The parts

The diagram shows what talks to what. Everything except the git repository is on your machine.

{{< tool name="diagram" title="How Aliasly fits together" caption="One binary. Your shell and the web page both go through it to the files; git is only used when you ask to sync or push." >}}
group Your machine: Shell, al binary, Web page, Files, Your command
Shell -> al binary: alias name and arguments
Web page -> al binary: add, edit, switch profile
al binary -> Files: reads and writes
al binary -> Your command: fills it in and runs it
al binary -> Your git repository: sync and push
{{< /tool >}}

### Running an alias

This is what happens between typing a name and seeing the result.

1. At startup, `al init` prints one shell function for each alias in effect: the default set plus the active profile.
2. The function calls a hidden `al` command with the alias name and your arguments. An edited command applies at once, and a name such as `sync` still runs your alias.
3. `al` fills each `{{name}}`, quoting the value for the place it lands in. Extra arguments go to the end.
4. The command runs in your shell, and its exit code is passed back.

`al show` goes through the same filling-in and prints the result instead of running it. AI agents use it, with `al list --brief` or `--json`, to see what a name will do.

Before a prompt, the shell compares a checksum of the files. If it changed, `al init` runs again, so added and removed names appear. Zsh also checks just before running a command.

### Sync and push

Profiles move between computers through your repository, with a review on each side.

{{< tool name="diagram" title="Moving profiles through git" caption="Both directions show the changes and wait for a yes. Push refuses while the repository has commits you have not synced." >}}
Computer A -> Repository: al push, after you review
Repository -> Review: al sync fetches and compares
Review -> Computer B: applied only if you say yes
{{< /tool >}}

The contract between computers is the file format, [version 1](https://github.com/Eganathan/aliasly/blob/master/docs/profile-spec.md). Sync rejects the whole update if any file is a symlink, repeats a name, has an invalid name or empty command, or declares a newer version.

### When things go wrong

The failures that were designed for:

| What happens | What Aliasly does |
| --- | --- |
| A profile file is broken | Reports it and loads the default aliases only |
| An alias name could break the shell | Leaves it out of `al init` and says so |
| The repository moved on since your last sync | `al push` refuses until you sync |
| A profile was removed on the other side | Sync asks before removing it here |
| You edited a profile the repository did not change | Sync leaves your edit alone |
| You say no to a sync | Nothing changes |

### Security

A saved command runs with your permissions, so these rules matter.

- Values are quoted before they reach the shell. This covers one level: `eval`, `sh -c` and `ssh` parse again.
- Defaults and `raw` parameters are shell code on purpose, and sync review shows them.
- The web page listens on `127.0.0.1` only and refuses requests from other sites. It has no password, so other users on a shared machine could reach it while it runs.
- Your own `git` handles sign-in, and Aliasly stores no tokens.
- Importing shell aliases reads your config files and runs nothing.
- An alias can run any command, so approving `al *` for an AI agent approves everything.
- The installer checks each download against the release's checksums. If it cannot get them, it warns and installs unverified.

### Decisions

Each main choice has a price.

| Choice | Why | What it costs |
| --- | --- | --- |
| Go, one binary | No runtime to install | Rebuild for each platform |
| Shell functions that call `al` | Parameters work the same in every shell | A process starts for every alias |
| YAML files, no database | You can read, edit and version them | Two writers at once are not guarded |
| Git for sync, no server | Your data stays yours, private repositories work | You need a repository |
| Review before apply, no auto sync | A shared command cannot arrive unseen | One more step |

### Known gaps

What version 0.3.0 does not do yet:

- Releases are not signed. Checksums catch a damaged download, not a tampered release.
- Fish quoting is tested; automatic reload in Fish is not.
- There are no per-project aliases yet.
