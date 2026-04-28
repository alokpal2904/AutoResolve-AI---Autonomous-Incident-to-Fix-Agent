# AutoResolve AI

[![Version](https://img.shields.io/visual-studio-marketplace/v/your-publisher.autoresolve-ai)](https://marketplace.visualstudio.com/items?itemName=your-publisher.autoresolve-ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**AutoResolve AI** is an autonomous incident-to-fix framework implemented as a VS Code Extension. It seamlessly bridges the gap between production incidents and code resolution by orchestrating a suite of powerful AI agents. 

Whether you are running **Google Antigravity**, **Gemini CLI**, **GitHub Copilot**, or cloud models like **OpenRouter (GPT-4o-mini)**, AutoResolve AI delegates tasks to the best agent for the job. It reads incident reports, investigates your codebase, finds the root cause, applies fixes, runs validation tests, and opens a GitHub Pull Request—all without leaving your editor.

---

## 🚀 Features

- **Multi-Agent Orchestration**: Connects with your local and cloud AI coding assistants.
  - **Google Antigravity**: For advanced, multi-step agentic codebase refactoring.
  - **Gemini CLI**: For fast, local terminal-driven command execution and scripting.
  - **GitHub Copilot**: For inline code generation and autocomplete during the fix phase.
  - **OpenRouter (GPT-4o-mini)**: For robust LLM reasoning and root cause analysis.
- **Incident Dashboard**: View and manage production incidents directly in a VS Code webview panel.
- **Autonomous Agent Workflow**:
  1. **Parse**: Understands the incident details from JSON logs.
  2. **Locate**: Uses workspace tools to find the relevant code files.
  3. **Root Cause Analysis (RCA)**: Diagnoses the underlying issue.
  4. **Fix**: Autonomously applies the necessary code changes.
  5. **Validate**: Runs your project's tests to ensure the fix is correct.
  6. **PR Creation**: Commits the changes and opens a GitHub Pull Request.
- **Local SQLite Tracking**: Keeps track of incident statuses (e.g., pending, fixing, resolved).
- **Customizable Execution**: Run the framework in various modes (`parse`, `rca`, `fix`, `validate`, `pr`, or `full`).

## 🛠 Prerequisites

- **VS Code**: Version 1.85.0 or higher.
- **Node.js**: Installed in your environment (for running tests/compilation).
- **Agent Dependencies**:
  - *OpenRouter*: API Key for cloud-based reasoning.
  - *Gemini CLI*: Installed globally and authenticated locally.
  - *Antigravity*: Active workspace configuration.
  - *GitHub Copilot*: Official extension installed and active in VS Code.
- **GitHub Personal Access Token (PAT)**: To allow the extension to create branches and PRs automatically.

## 📦 Installation

*(If you are developing or sideloading the extension)*
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/autoresolve-platform.git
   cd autoresolve-platform
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Compile the extension:
   ```bash
   npm run compile
   ```
4. Press `F5` in VS Code to open a new window with the extension loaded.

## ⚙️ Configuration

Configure the extension by going to VS Code **Settings** (`Cmd/Ctrl + ,`) and searching for `AutoResolve AI`:

- **`autoresolve.githubToken`**: Your GitHub Personal Access Token (PAT) with `repo` permissions to create branches and PRs.
- **`autoresolve.githubRepo`**: The target GitHub repository in `owner/repo` format (e.g., `alokpal2904/shopstack-platform`).
- **`autoresolve.incidentsPath`**: The folder containing incident JSON files, relative to your workspace root (default: `incidents`).
- **`autoresolve.preferredAgent`**: Choose your primary orchestrator (e.g., `antigravity`, `openrouter`, `gemini`).

### Setting the API Key

For cloud fallbacks, you must set your OpenRouter API key securely in VS Code's secret storage:
1. Open the Command Palette (`Cmd/Ctrl + Shift + P`).
2. Type and select **AutoResolve: Set OpenRouter API Key**.
3. Paste your OpenRouter API key.

## 🎯 Usage

1. **Load Incidents**: Ensure your workspace has an `incidents/` directory containing incident JSON files.
2. **Open the Panel**: Open the Command Palette (`Cmd/Ctrl + Shift + P`) and select **AutoResolve: Open Incident Panel**.
3. **Select an Incident**: The webview panel will display a list of loaded incidents.
4. **Run the Agent**: Choose your desired mode (e.g., Full Workflow, RCA only) and let the orchestrator delegate to Antigravity, Gemini CLI, or Copilot to investigate and fix the code.
5. **Review**: Watch the agent's thought process and tool executions in real-time. Once finished, review the generated GitHub PR!

## 🏗 Architecture

- **Extension Core (`src/extension.ts`)**: Manages the VS Code lifecycle, secret storage, and panel initialization.
- **Agent Orchestrator (`src/agent.ts`)**: The brain of the operation. Routes tasks to connected local agents (Antigravity/Gemini CLI) or cloud APIs (OpenRouter) based on the workflow stage.
- **Tools (`src/tools.ts`)**: Defines the unified capabilities interface for the agents (`read_file`, `write_file`, `list_files`, `run_command`, `create_github_pr`).
- **Webview Panel (`src/panel.ts`)**: The interactive UI for users to monitor incidents and agent progress.
- **Database (`src/db.ts`)**: Uses `sqlite3` to persist incident state locally.

## 📄 License

This project is licensed under the MIT License.
