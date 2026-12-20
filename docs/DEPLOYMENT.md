# Deployment report

Target: existing Vercel project `mahi` (`prj_nXckX1ze96WEstDRh74Y6Yc1UVqU`), team `team_XEvLqU3kloqiTS3SEQgSVKnM`.

Previous deployment failed with `sh: line 1: vite: command not found` / `Command "vite build" exited with 127`. Cause: stale Vite framework preset for a Node/Hardhat repository.

The new configuration deploys a PDF fingerprint page and the hashing API. No blockchain network or database is connected. Production requires no application secrets. Public-chain deployment remains separate and requires Sepolia RPC configuration and a funded signer.

Live deployment and smoke verification are pending; do not treat the historical repository homepage as a verified endpoint until this report is updated.
