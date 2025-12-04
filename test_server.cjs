#!/usr/bin/env node

// 简化的测试服务器，只用于验证list_tools功能
const GitHubMCPServer = require("./src/index.cjs");

async function main() {
  try {
    const { Server } = await import("@modelcontextprotocol/sdk/server/index.js");
    const { StdioServerTransport } = await import("@modelcontextprotocol/sdk/server/stdio.js");
    const { CallToolRequestSchema, ListToolsRequestSchema } = await import("@modelcontextprotocol/sdk/types.js");

    const sdkModules = { Server, StdioServerTransport, CallToolRequestSchema, ListToolsRequestSchema };

    // 创建一个修改版的服务器类，跳过认证
    class TestGitHubMCPServer extends GitHubMCPServer {
      constructor(config = {}, sdkModules = {}) {
        // 设置一个假的token以避免构造函数中的错误
        process.env.GH_TOKEN = 'fake_token_for_testing';
        super(config, sdkModules);
      }

      async run() {
        // 跳过认证步骤，直接启动服务器
        const transport = new this.StdioServerTransport();
        await this.server.connect(transport);
        console.error("🚀 Test GitHub Repos Manager MCP Server is running...");
        console.error("⚠️  Running in test mode - authentication bypassed");
      }
    }

    const server = new TestGitHubMCPServer({}, sdkModules);
    await server.run();
  } catch (error) {
    console.error("Server error:", error);
    process.exit(1);
  }
}

main();