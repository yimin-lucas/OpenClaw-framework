@echo off
setlocal
set "NODE_HOME=%~dp0tools\node\node-v24.14.1-win-x64"
if not exist "%NODE_HOME%\npm.cmd" (
  echo Local Node.js runtime not found at "%NODE_HOME%".
  echo Please keep the tools\node directory intact.
  exit /b 1
)
set "PATH=%NODE_HOME%;%PATH%"
call "%NODE_HOME%\npm.cmd" %*
