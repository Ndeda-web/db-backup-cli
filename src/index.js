#!/usr/bin/env node

console.log("db-backup CLI is running 🚀");

const { Command } = require("commander");

const program = new Command();

program
  .name("db-backup")
  .description("Universal Database Backup CLI")
  .version("1.0.0");

program
  .command("backup")
  .description("Create a database backup")
  .action(() => {
    console.log("Backup command triggered");
  });

program.parse();
