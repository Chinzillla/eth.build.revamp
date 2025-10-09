# Eth.Build.Revamp

[<img width="142" height="21" alt="Discord-Logo-Blurple" src="https://github.com/user-attachments/assets/7208e5de-3d7b-4f61-a8f7-bd3f2fe0bf6b" />](https://discord.gg/ZFsBBJMwc5)

A modern rebuild of the Ethereum eth.build. This project aims to create an updated canvas where users can build and test Ethereum smart contract logic visually similar to MIT Scratch.

## Project Goal

Revamp eth.build with a clean, performant architecture using modern web technologies. The platform enables users to create isolated canvas workspaces with nodes to build and learn how Ethereum works, allowing cross-user message passing without shared canvas state.

## Key Features

- Node-based visual programming interface built with React and Konva
- Real-time pub/sub messaging system via WebSocket
- Isolated canvas per user with local persistence
- Cross-user node communication through channels
- Export canvas logic to Solidity code
- No authentication required for immediate access

## Architecture Idea

- **Frontend**: React, Konva for canvas rendering
- **Backend**: Node.js WebSocket server with Redis pub/sub
- **Storage**: Browser localStorage for canvas state, Redis for message routing

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Contributing

Contributions are welcome!
Join our discord or contribute to an open issue

Please read the [contributing guidelines](CONTRIBUTING.md) before submitting a pull request.

## License

MIT
