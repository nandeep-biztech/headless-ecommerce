#!/usr/bin/env node

const { config } = require("dotenv-safe");
const { spawn } = require("child_process");

// Load environment variables
config({
  allowEmptyValues: true,
});

/**
 * Validate hostname format
 * Allows: localhost, IP addresses, and valid domain names
 */
function validateHost(host) {
  if (!host || typeof host !== "string") {
    return false;
  }
  
  // Allow localhost
  if (host === "localhost" || host === "127.0.0.1" || host === "::1") {
    return true;
  }
  
  // Validate IP address (IPv4 or IPv6)
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  const ipv6Regex = /^([0-9a-fA-F]{0,4}:){2,7}[0-9a-fA-F]{0,4}$/;
  
  if (ipv4Regex.test(host) || ipv6Regex.test(host)) {
    // Validate IPv4 ranges
    if (ipv4Regex.test(host)) {
      const parts = host.split(".").map(Number);
      return parts.every((part) => part >= 0 && part <= 255);
    }
    return true;
  }
  
  // Validate domain name format (basic check)
  // Allows: alphanumeric, dots, hyphens (but not starting/ending with hyphen)
  const domainRegex = /^([a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;
  return domainRegex.test(host);
}

/**
 * Validate port number
 */
function validatePort(port) {
  const portNum = Number.parseInt(port, 10);
  return (
    !Number.isNaN(portNum) &&
    portNum > 0 &&
    portNum <= 65535 &&
    portNum.toString() === port
  );
}

// Get host and port from environment variables with defaults
const host = process.env.DEV_HOST || "localhost";
const port = process.env.DEV_PORT || "3000";

// Validate inputs
if (!validateHost(host)) {
  console.error(
    `Error: Invalid host value "${host}". Must be a valid hostname, IP address, or localhost.`
  );
  process.exit(1);
}

if (!validatePort(port)) {
  console.error(
    `Error: Invalid port value "${port}". Must be a number between 1 and 65535.`
  );
  process.exit(1);
}

// Build the command
const args = ["dev", "-H", host, "-p", port];

// Spawn next dev with the environment variables
// Using array arguments without shell: true prevents command injection
const nextDev = spawn("npx", ["next", ...args], {
  stdio: "inherit",
  shell: false, // Security: prevent shell injection
});

nextDev.on("error", (error) => {
  console.error(`Error: ${error.message}`);
  process.exit(1);
});

nextDev.on("exit", (code) => {
  process.exit(code || 0);
});

