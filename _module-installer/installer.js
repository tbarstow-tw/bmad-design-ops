/**
 * Design Ops Module Installer
 *
 * Custom installation logic for the design-ops module.
 * Runs during `bmad install design-ops` to verify dependencies
 * and set up the environment.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execSync } = require('child_process');

/**
 * Main installer function
 * @param {Object} context - Installation context from BMAD
 * @param {Object} context.config - User-provided configuration values
 * @param {string} context.projectRoot - Project root directory
 * @param {Function} context.log - Logging function
 * @param {Function} context.prompt - Prompt function for user input
 */
async function install(context) {
  const { config, projectRoot, log, prompt } = context;

  log('info', '🎨 Installing Design Ops module...\n');

  // Step 1: Check MCP dependencies
  const mcpStatus = await checkMCPDependencies(log);

  if (!mcpStatus.allReady) {
    log('warn', '\n⚠️  Some MCP dependencies need setup:\n');

    if (!mcpStatus.figmaMCP) {
      log('warn', '  • Figma MCP not detected');
      log('info', '    Run: claude mcp add --transport http figma https://mcp.figma.com/mcp --scope user');
      log('info', '    Then authenticate when prompted\n');
    }

    if (!mcpStatus.figmaSvcBridge) {
      log('warn', '  • figma-svc-bridge MCP not detected');
      log('info', '    Ensure figma-svc-bridge is configured in your MCP settings');
      log('info', '    Location: /Users/tyler/dev/mcp/figma-svc-bridge/\n');
    }

    const proceed = await prompt({
      type: 'confirm',
      message: 'Continue installation anyway? (You can set up MCPs later)',
      default: true
    });

    if (!proceed) {
      log('info', 'Installation cancelled. Set up MCPs and try again.');
      return { success: false, reason: 'MCP dependencies not ready' };
    }
  } else {
    log('success', '✅ MCP dependencies verified\n');
  }

  // Step 2: Create prototype output directory
  const outputPath = expandPath(config.prototype_output_path || '~/prototypes');

  log('info', `📁 Setting up prototype directory: ${outputPath}`);

  try {
    if (!fs.existsSync(outputPath)) {
      fs.mkdirSync(outputPath, { recursive: true });
      log('success', `   Created: ${outputPath}\n`);
    } else {
      log('info', `   Already exists: ${outputPath}\n`);
    }
  } catch (error) {
    log('warn', `   Could not create directory: ${error.message}`);
    log('info', '   You can create it manually later.\n');
  }

  // Step 3: Check for Vercel CLI (optional)
  const vercelInstalled = checkVercelCLI();

  if (vercelInstalled) {
    log('success', '✅ Vercel CLI detected - deployment ready\n');
  } else {
    log('info', 'ℹ️  Vercel CLI not found (optional)');
    log('info', '   Install with: npm i -g vercel');
    log('info', '   Needed for: Automatic prototype deployment\n');
  }

  // Step 4: Installation complete
  log('success', '🎉 Design Ops module installed!\n');

  log('info', '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  log('info', '                     QUICK START                            ');
  log('info', '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  log('info', '  Start with Sage (your design ops guide):');
  log('info', '  /bmad:design-ops:agents:design-ops-orchestrator\n');

  log('info', '  Or jump straight to prototyping with Kit:');
  log('info', '  /bmad:design-ops:agents:prototype-builder\n');

  log('info', '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  return {
    success: true,
    summary: {
      mcpStatus,
      prototypeDir: outputPath,
      vercelReady: vercelInstalled
    }
  };
}

/**
 * Check if required MCP servers are available
 */
async function checkMCPDependencies(log) {
  log('info', '🔍 Checking MCP dependencies...\n');

  // These checks are best-effort - we look for evidence in config files
  // Real verification happens when tools are actually called

  let figmaMCP = false;
  let figmaSvcBridge = false;

  // Check common MCP config locations
  const configPaths = [
    path.join(os.homedir(), '.claude.json'),
    path.join(os.homedir(), '.claude', 'settings.json'),
    path.join(os.homedir(), '.claude', 'plugins', 'marketplaces', 'claude-plugins-official', 'external_plugins', 'figma', '.mcp.json')
  ];

  for (const configPath of configPaths) {
    try {
      if (fs.existsSync(configPath)) {
        const content = fs.readFileSync(configPath, 'utf8');

        // Check for Figma MCP
        if (content.includes('figma') && content.includes('mcp.figma.com')) {
          figmaMCP = true;
        }

        // Check for figma-svc-bridge
        if (content.includes('figma-svc-bridge')) {
          figmaSvcBridge = true;
        }
      }
    } catch (error) {
      // Ignore read errors
    }
  }

  return {
    figmaMCP,
    figmaSvcBridge,
    allReady: figmaMCP && figmaSvcBridge
  };
}

/**
 * Check if Vercel CLI is installed
 */
function checkVercelCLI() {
  try {
    execSync('vercel --version', { stdio: 'pipe' });
    return true;
  } catch {
    return false;
  }
}

/**
 * Expand ~ to home directory
 */
function expandPath(inputPath) {
  if (inputPath.startsWith('~')) {
    return path.join(os.homedir(), inputPath.slice(1));
  }
  return inputPath;
}

/**
 * Uninstall function (optional)
 */
async function uninstall(context) {
  const { log } = context;

  log('info', '🗑️  Uninstalling Design Ops module...');
  log('info', '   Note: Prototype projects in your output directory are preserved.');
  log('info', '   Note: MCP configurations are preserved.\n');

  return { success: true };
}

module.exports = {
  install,
  uninstall
};
