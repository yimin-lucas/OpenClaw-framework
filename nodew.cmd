@echo off
setlocal
set "NODE_HOME=%~dp0tools\node\node-v24.14.1-win-x64"
if not exist "%NODE_HOME%\node.exe" (
  echo Local Node.js runtime not found at "%NODE_HOME%".
  echo Please keep the tools\node directory intact.
  exit /b 1
)
set "PATH=%NODE_HOME%;%PATH%"
"%NODE_HOME%\node.exe" %*
